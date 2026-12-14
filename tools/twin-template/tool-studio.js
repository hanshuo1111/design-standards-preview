export function startStudio(stage, three) {
  const {
    Renderer, Scene, Camera, EnvironmentGenerator, RenderTarget, OrbitControls, ModelLoader,
    Mesh, BoxGeometry, PlaneGeometry, BasicMaterial, StandardMaterial, DirectionalLight,
    HemisphereLight, Color, Box, Vector, Vector2, backSide, toneMapping, shadowType, halfFloat,
  } = three;

  const renderer = new Renderer({alpha: true, antialias: true, powerPreference: 'high-performance'});
  renderer.setClearColor(0, 0);
  renderer.toneMapping = toneMapping;
  renderer.toneMappingExposure = 1.08;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = shadowType;
  renderer.shadowMap.autoUpdate = false;
  renderer.domElement.className = 'twin-canvas';
  renderer.domElement.setAttribute('aria-label', '3D 模型预览，可拖动旋转和缩放');
  stage.append(renderer.domElement);

  const scene = new Scene();
  const camera = new Camera(34, 1, .01, 500);
  const reflectionCamera = new Camera();
  const reflection = new RenderTarget(1, 1, {type: halfFloat});
  const buffer = new Vector2();
  const reflectedSize = new Vector2();
  const focus = new Vector();
  const viewDirection = new Vector(.57, .56, 1).normalize();
  const controls = new OrbitControls(camera, renderer.domElement);
  controls.enablePan = false;
  controls.enableDamping = true;
  controls.autoRotateSpeed = .84;
  controls.maxPolarAngle = Math.PI / 2 - .04;

  const softboxes = new Scene();
  const room = new Mesh(new BoxGeometry(40, 30, 40), new BasicMaterial({
    color: new Color(.037, .043, .055), side: backSide,
  }));
  softboxes.add(room);

  function addSoftbox(width, height, position, color) {
    const panel = new Mesh(new PlaneGeometry(width, height), new BasicMaterial({color}));
    panel.position.set(...position);
    panel.lookAt(0, 0, 0);
    softboxes.add(panel);
  }

  addSoftbox(13, 10, [-9, 8, 7], new Color(2.2, 2.08, 1.98));
  addSoftbox(8, 9, [10, 5, -6], new Color(1.95, 2.03, 2.15));
  addSoftbox(7, 6, [1, 3, 12], new Color(.83, .87, .92));
  addSoftbox(2, 9, [-7, 3, 7], new Color(2.1, 2.12, 2.19));
  addSoftbox(9, 7, [-5, -1, 12], new Color(1.62, 1.65, 1.73));
  addSoftbox(5, 8, [12, 1, -2], new Color(1.25, 1.29, 1.38));
  const environmentGenerator = new EnvironmentGenerator(renderer);
  const environment = environmentGenerator.fromScene(softboxes, .04);
  scene.environment = environment.texture;
  scene.environmentIntensity = 1.06;
  environmentGenerator.dispose();
  softboxes.traverse(object => {
    object.geometry?.dispose();
    object.material?.dispose();
  });

  const key = new DirectionalLight(0xfff6ed, 1.8);
  key.castShadow = true;
  key.shadow.mapSize.set(2048, 2048);
  key.shadow.bias = -.00012;
  key.shadow.radius = 3;
  const rim = new DirectionalLight(0xeaeeff, 1.8);
  const fill = new DirectionalLight(0xe1e8fc, .62);
  const sky = new HemisphereLight(0xe1e7f2, 0x46464a, .7);
  scene.add(key, key.target, rim, rim.target, fill, fill.target, sky);

  const floorSpan = {value: 1};
  const groundMaterial = new StandardMaterial({
    color: 0x212227, roughness: .49, metalness: .09, transparent: true,
  });

  groundMaterial.onBeforeCompile = shader => {
    Object.assign(shader.uniforms, {
      studioReflection: {value: reflection.texture},
      studioResolution: {value: buffer},
      studioReflectionSize: {value: reflectedSize},
      studioSpan: floorSpan,
    });
    shader.vertexShader = 'varying vec2 studioGround;\n' + shader.vertexShader.replace(
      '#include <worldpos_vertex>',
      '#include <worldpos_vertex>\n studioGround = (modelMatrix * vec4(transformed, 1.0)).xz;',
    );
    shader.fragmentShader = `
      varying vec2 studioGround;
      uniform sampler2D studioReflection;
      uniform vec2 studioResolution;
      uniform vec2 studioReflectionSize;
      uniform float studioSpan;
    ` + shader.fragmentShader.replace('#include <tonemapping_fragment>', `
      vec2 ground = studioGround / studioSpan;
      float radius = length(ground);
      float pool = exp(-1.5 * dot(ground, ground));
      vec2 uv = gl_FragCoord.xy / studioResolution;
      uv.y = 1.0 - uv.y;
      vec2 blur = vec2(3.8, 6.5) * (0.85 + radius) / studioReflectionSize;
      vec3 mirror = texture2D(studioReflection, uv).rgb * 0.20;
      mirror += texture2D(studioReflection, uv + vec2(blur.x, 0.0)).rgb * 0.12;
      mirror += texture2D(studioReflection, uv - vec2(blur.x, 0.0)).rgb * 0.12;
      mirror += texture2D(studioReflection, uv + vec2(0.0, blur.y)).rgb * 0.16;
      mirror += texture2D(studioReflection, uv - vec2(0.0, blur.y)).rgb * 0.16;
      mirror += texture2D(studioReflection, uv + vec2(0.0, blur.y * 2.0)).rgb * 0.12;
      mirror += texture2D(studioReflection, uv - vec2(0.0, blur.y * 2.0)).rgb * 0.12;
      float grain = fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5453);
      float fade = 1.0 - smoothstep(0.55, 1.65, radius);
      gl_FragColor.rgb *= 0.37 + pool * 0.63;
      gl_FragColor.rgb += mirror * (0.115 * fade) + pool * (0.012 + 0.004 * grain);
      gl_FragColor.a *= 1.0 - smoothstep(0.55, 2.75, radius);
      #include <tonemapping_fragment>
    `);
  };

  const ground = new Mesh(new PlaneGeometry(1, 1), groundMaterial);
  ground.rotation.x = -Math.PI / 2;
  ground.position.y = -.003;
  ground.receiveShadow = true;
  scene.add(ground);

  const loader = new ModelLoader();
  let model;
  let bounds;
  let span = 1;
  let request = 0;
  let frame = 0;
  let width = 1;
  let height = 1;

  function draw() {
    frame = 0;
    controls.update();
    if (!model) return;
    if (controls.autoRotate) requestDraw();

    reflectionCamera.copy(camera);
    reflectionCamera.position.y *= -1;
    focus.copy(controls.target);
    focus.y *= -1;
    reflectionCamera.lookAt(focus);
    // The mirrored camera uses the opposite vertical lens shift, before sampling the flipped render.
    reflectionCamera.setViewOffset(width, height, 0, height * .025, width, height);
    ground.visible = false;
    renderer.setRenderTarget(reflection);
    renderer.render(scene, reflectionCamera);
    renderer.setRenderTarget(null);
    ground.visible = true;
    renderer.render(scene, camera);
  }

  function requestDraw() {
    if (!frame) frame = requestAnimationFrame(draw);
  }

  const corner = new Vector();
  const offset = new Vector();
  const right = new Vector();
  const up = new Vector();
  const orbit = new Vector();

  function frameModel() {
    const target = bounds.getCenter(controls.target);
    camera.position.copy(target).add(viewDirection);
    camera.lookAt(target);
    camera.updateMatrixWorld(true);
    right.setFromMatrixColumn(camera.matrixWorld, 0);
    up.setFromMatrixColumn(camera.matrixWorld, 1);
    const tangent = Math.tan(camera.fov * Math.PI / 360);
    let distance = 0;

    for (let i = 0; i < 8; i += 1) {
      corner.set(
        i & 1 ? bounds.max.x : bounds.min.x,
        i & 2 ? bounds.max.y : bounds.min.y,
        i & 4 ? bounds.max.z : bounds.min.z,
      );
      offset.copy(corner).sub(target);
      const widthDistance = Math.abs(offset.dot(right)) / (tangent * camera.aspect * .70);
      const heightDistance = Math.abs(offset.dot(up)) / (tangent * .62);
      distance = Math.max(distance, offset.dot(viewDirection) + Math.max(widthDistance, heightDistance));
    }

    camera.position.copy(target).addScaledVector(viewDirection, distance);
    controls.minDistance = Math.max(span * .48, .0001);
    controls.maxDistance = Math.max(distance * 2, span * 8);
    controls.update();
  }

  function resize() {
    width = Math.max(1, stage.clientWidth);
    height = Math.max(1, stage.clientHeight);
    renderer.setPixelRatio(Math.min(devicePixelRatio || 1, 1.75, Math.sqrt(3400000 / (width * height))));
    renderer.setSize(width, height, false);
    renderer.getDrawingBufferSize(buffer);
    reflectedSize.set(Math.max(1, Math.round(buffer.x * .42)), Math.max(1, Math.round(buffer.y * .42)));
    reflection.setSize(reflectedSize.x, reflectedSize.y);
    camera.aspect = width / height;
    camera.setViewOffset(width, height, 0, -height * .025, width, height);
    if (bounds) frameModel();
    requestDraw();
  }

  function disposeModel(root) {
    const geometries = new Set();
    const materials = new Set();
    const textures = new Set();
    root.traverse(object => {
      if (object.geometry) geometries.add(object.geometry);
      const surfaces = Array.isArray(object.material) ? object.material : [object.material];
      for (const material of surfaces) {
        if (!material) continue;
        materials.add(material);
        for (const value of Object.values(material)) if (value?.isTexture) textures.add(value);
      }
    });
    for (const texture of textures) texture.dispose();
    for (const material of materials) material.dispose();
    for (const geometry of geometries) geometry.dispose();
  }

  function placeModel(next, size) {
    const center = next.bounds.getCenter(new Vector());
    next.root.position.x -= center.x;
    next.root.position.y -= next.bounds.min.y;
    next.root.position.z -= center.z;
    next.root.traverse(object => {
      if (!object.isMesh) return;
      object.castShadow = true;
      object.receiveShadow = true;
      // Only compensate for default roughness on explicitly named metal surfaces.
      // Authored roughness, textures, coatings and all downloaded GLBs are left intact.
      for (const mat of Array.isArray(object.material) ? object.material : [object.material]) {
        if (!mat?.isMeshStandardMaterial || mat.metalness < .80 || mat.roughnessMap || mat.roughness < .98) continue;
        const n = mat.name.toLowerCase();
        if (/honed edge|polished steel/.test(n)) mat.roughness = .24;
        else if (/ground flute|satin carbide|fastener steel/.test(n)) mat.roughness = .39;
        else if (/tool steel|pvd insert/.test(n)) mat.roughness = .34;
      }
    });

    if (model) {
      scene.remove(model);
      disposeModel(model);
    }
    model = next.root;
    scene.add(model);
    bounds = next.bounds.setFromObject(model);
    span = Math.max(size.x, size.y, size.z);
    floorSpan.value = span;
    ground.scale.setScalar(span * 14);
    ground.position.y = -span * .001;
    camera.near = span * .008;
    camera.far = span * 120;
    camera.updateProjectionMatrix();

    key.position.set(-1.8, 4.6, 2.4).multiplyScalar(span);
    rim.position.set(3, 3.2, -3).multiplyScalar(span);
    fill.position.set(2.9, 1.4, 4).multiplyScalar(span);
    Object.assign(key.shadow.camera, {
      left: -span * 1.5, right: span * 1.5, top: span * 1.5,
      bottom: -span * 1.5, near: span * .1, far: span * 12,
    });
    key.shadow.camera.updateProjectionMatrix();
    key.shadow.normalBias = span * .0019;
    renderer.shadowMap.needsUpdate = true;
    frameModel();
    requestDraw();
  }

  function notify(type, id) {
    parent.postMessage({type, id}, location.origin);
  }

  async function select(event) {
    if (event.source !== parent || event.origin !== location.origin) return;
    if (event.data?.type === 'twin-tool-control' && model) {
      if (event.data.action === 'rotate') controls.autoRotate = Boolean(event.data.enabled);
      else if (event.data.action === 'reset') { controls.autoRotate = false; frameModel(); }
      requestDraw();
      return;
    }
    if (event.data?.type !== 'twin-model') return;
    const {url, name, id} = event.data;
    const source = new URL(url, location.href);
    if (source.origin !== location.origin || !source.pathname.includes('/assets/models/cutting-tools/')) return;
    const current = ++request;
    let loaded;
    try {
      loaded = (await loader.loadAsync(url)).scene;
      if (current !== request) {
        disposeModel(loaded);
        return;
      }
      const box = new Box().setFromObject(loaded);
      const size = box.getSize(orbit);
      if (box.isEmpty() || !size.toArray().every(Number.isFinite) || size.lengthSq() <= 0) {
        disposeModel(loaded);
        throw new Error('模型没有可预览的几何体');
      }
      placeModel({root: loaded, bounds: box}, size);
      renderer.domElement.setAttribute('aria-label', `${name} · 3D 模型预览，可拖动旋转和缩放`);
      notify('twin-model-ready', id);
    } catch (error) {
      if (current !== request) return;
      console.error('3D 模型预览加载失败', error);
      notify('twin-model-error', id);
    }
  }

  const observer = new ResizeObserver(resize);
  observer.observe(stage);
  controls.addEventListener('change', requestDraw);
  window.addEventListener('message', select);
  window.addEventListener('keydown', event => { if (event.key === 'Escape') notify('twin-tool-close'); });
  window.addEventListener('pagehide', event => {
    if (event.persisted) return;
    request++;
    cancelAnimationFrame(frame);
    observer.disconnect();
    window.removeEventListener('message', select);
    controls.dispose();
    if (model) disposeModel(model);
    ground.geometry.dispose();
    groundMaterial.dispose();
    key.shadow.dispose();
    reflection.dispose();
    environment.dispose();
    renderer.dispose();
  });
  notify('twin-stage-ready');
}

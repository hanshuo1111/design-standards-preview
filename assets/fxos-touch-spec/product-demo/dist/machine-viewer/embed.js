(() => {
  if (!new URLSearchParams(location.search).has('embed')) return;
  document.body.classList.add('fx-embedded');
  const viewer = document.querySelector('#viewer');
  const orbit = '25deg 77deg ' + (document.documentElement.dataset.surface === 'dashboard' ? '110%' : '96%');
  viewer.cameraOrbit = orbit;
  viewer.exposure = .84;
  viewer.autoRotate = false;
  viewer.removeAttribute('auto-rotate');
  const rotationToggle=document.querySelector('#autorotate');if(rotationToggle)rotationToggle.checked=false;
  viewer.setAttribute('rotation-per-second', '12deg');
  viewer.setAttribute('auto-rotate-delay', '1500');
  const back = document.querySelector('#return-whole');
  back.setAttribute('aria-label', '返回整机');
  back.title = '返回整机';
  back.innerHTML = '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M19 12H5m7-7-7 7 7 7" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>';

  window.addEventListener('message', event => {
    if (event.origin !== location.origin || event.source !== parent || event.data?.type !== 'fx-machine-control') return;
    const command = event.data.command;
    if (command === 'fit') {
      viewer.autoRotate = false;
      if (viewer.dataset.component) {
        const camera = viewer.getCameraOrbit();
        viewer.cameraOrbit = `25deg 77deg ${camera.radius}m`;
      } else {
        viewer.cameraOrbit = orbit;
        viewer.cameraTarget = '-0.15m 1.4m 0m';
      }
      viewer.jumpCameraToGoal();
    }
    if (command === 'zoom-in' || command === 'zoom-out') {
      const camera = viewer.getCameraOrbit();
      const radius = Math.max(2.3, Math.min(12, camera.radius * (command === 'zoom-in' ? .85 : 1.18)));
      viewer.cameraOrbit = `${camera.theta}rad ${camera.phi}rad ${radius}m`;
    }
    if (command === 'rotate') viewer.autoRotate = false;
  });
})();

// Soft translucent LED shells share the lamp geometry and follow its transform.
(() => {
 const viewer = document.querySelector('#viewer');
 viewer.addEventListener('load', () => {
  const key = Object.getOwnPropertySymbols(viewer).find(s => s.description === 'scene');
  const scene = viewer[key];
  if (!scene?.model) return;
  const lamps = [];
  scene.model.traverse(mesh => {
   if (mesh.isMesh && !Array.isArray(mesh.material) && /LED\./.test(mesh.material.name)) lamps.push(mesh);
  });
  for (const lamp of lamps) {
   lamp.geometry.computeBoundingBox();
   const center = lamp.geometry.boundingBox.getCenter(lamp.position.clone());
   for (const [scale, opacity] of [[1.3,.16],[1.65,.07],[2,.025]]) {
    const glow = lamp.clone(false);
    glow.name = 'StatusLampGlow';
    glow.material = lamp.material.clone();
    glow.material.transparent = true;
    glow.material.opacity = opacity;
    glow.material.depthWrite = false;
    glow.material.blending = 2;
    glow.material.toneMapped = false;
    glow.material.emissive?.setRGB(.08,1,.2);
    glow.scale.multiplyScalar(scale);
    const offset = center.clone().multiplyScalar(1-scale).multiply(lamp.scale).applyQuaternion(lamp.quaternion);
    glow.position.add(offset);
    glow.castShadow = false;
    lamp.parent.add(glow);
   }
  }
  scene.queueRender();
 });
})();

window.addEventListener('message',event=>{if(event.origin===location.origin&&event.source===parent&&event.data?.type==='fx-theme')document.documentElement.dataset.theme=event.data.theme==='light'?'light':'dark';});

// Adapt painted enclosure materials to the light workspace; restore originals in dark mode.
(() => {
 const viewer = document.querySelector('#viewer');
 const originals = new Map();
 function applyMachineTheme() {
  if (!viewer.model) return;
  const light = document.documentElement.dataset.theme === 'light';
  viewer.exposure = light ? .88 : .84;
  for (const material of viewer.model.materials) {
   if (!/Ceramic white|Recessed.*white|Lower light gray/i.test(material.name)) continue;
   const pbr = material.pbrMetallicRoughness;
   if (!originals.has(material)) originals.set(material, {
    color: [...pbr.baseColorFactor], roughness: pbr.roughnessFactor,
    metallic: pbr.metallicFactor
   });
   const original = originals.get(material);
   const enclosure = /Ceramic white|Recessed.*white/i.test(material.name);
   pbr.setBaseColorFactor(light ? (enclosure ? [.76,.76,.76,original.color[3]] : [.46,.46,.46,original.color[3]]) : (enclosure ? [.56,.56,.56,original.color[3]] : original.color));
   pbr.setRoughnessFactor(enclosure ? .42 : (light ? .46 : original.roughness));
   pbr.setMetallicFactor(light && enclosure ? .03 : original.metallic);
  }
 }
 viewer.addEventListener('load', applyMachineTheme);
 new MutationObserver(applyMachineTheme).observe(document.documentElement, {attributes:true,attributeFilter:['data-theme']});
 applyMachineTheme();
})();

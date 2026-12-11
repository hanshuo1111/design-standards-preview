/* Soft planar reflection for the pinned model-viewer 4.0.0 build.
 * Mirrors the loaded hierarchy in scene space; geometry stays shared.
 * This adapter is isolated because scene access is not a public viewer API.
 */
(()=>{
 const viewer=document.querySelector('#viewer'),toggle=document.querySelector('#reflection'),slider=document.querySelector('#reflection-strength');
 // The small preview uses model-viewer's contact shadow instead of drawing
 // several copies of the animated machine. Detailed views still have reflections.
 if(document.documentElement.dataset.surface==='dashboard'){
  toggle.checked=false;
  slider.disabled=true;
  viewer.dataset.reflectionLayers='0';
  return;
 }
 let dispose=()=>{},refresh=()=>{},isolated=false;
 window.addEventListener('machine-isolation',e=>{isolated=e.detail.active;refresh();});
 function install(){
  dispose();
  const key=Object.getOwnPropertySymbols(viewer).find(s=>s.description==='scene');
  const scene=viewer[key],model=scene?.model;
  if(!model||!scene.target||typeof scene.queueRender!=='function'){toggle.disabled=true;return;}
  const wrapper=new scene.target.constructor();wrapper.name='SoftGroundReflection';
  const floor=scene.boundingBox.min.y;wrapper.position.y=2*floor;wrapper.scale.y=-1;
  const strength={value:Number(slider.value)/100},ground={value:0};
  const pairs=[],materials=[],shadowDepth=[];
  scene.shadow?.traverse(o=>{if(o.isMesh&&o.material.transparent){shadowDepth.push([o.material,o.material.depthWrite]);o.material.depthWrite=false;}});
  const compact=matchMedia('(any-pointer:coarse), (max-width:600px)').matches;
  const layers=compact?[[0,0,1,true],[0,0,1,false]]:[[0,0,1,true],[0,0,.5,false],[.025,.012,.25,false],[-.025,-.012,.25,false]];
  for(const[jx,jz,weight,isDepth]of layers){
   const copy=model.clone(true);wrapper.add(copy);
   function prepare(source,mirror,excluded=false){
    excluded=excluded||source.name.startsWith('FX_');mirror.name='REFLECTION_'+source.name;
    pairs.push({source,mirror,excluded});
    if(mirror.isMesh){
     mirror.castShadow=false;mirror.receiveShadow=false;mirror.renderOrder=isDepth?-6:-5;
     const duplicate=m=>{
      const c=m.clone();materials.push(c);c.transparent=!isDepth;c.depthWrite=isDepth;c.colorWrite=!isDepth;c.opacity=m.opacity*weight;
      if('transmission'in c)c.transmission=0;
      if('roughness'in c)c.roughness=Math.max(.5,c.roughness);
      c.onBeforeCompile=shader=>{
       shader.uniforms.reflectionStrength=strength;shader.uniforms.reflectionGround=ground;shader.uniforms.reflectionJitter={value:{x:jx,y:jz}};
       shader.vertexShader='varying float vGroundReflectionDepth;\nuniform float reflectionGround;\nuniform vec2 reflectionJitter;\n'+shader.vertexShader;
       shader.vertexShader=shader.vertexShader.replace('#include <project_vertex>',`vec4 reflectionWorld = modelMatrix * vec4(transformed,1.0);
         vGroundReflectionDepth = max(0.0, reflectionGround-reflectionWorld.y);
         transformed.xz += reflectionJitter * vGroundReflectionDepth;
         #include <project_vertex>`);
       shader.fragmentShader='varying float vGroundReflectionDepth;\nuniform float reflectionStrength;\n'+shader.fragmentShader;
       shader.fragmentShader=shader.fragmentShader.replace('#include <opaque_fragment>',`float reflectionFade=exp(-2.3*vGroundReflectionDepth)*(1.0-smoothstep(0.45,1.25,vGroundReflectionDepth));
         diffuseColor.a *= reflectionStrength*reflectionFade;
         if(diffuseColor.a < 0.001) discard;
         #include <opaque_fragment>`);
      };
      c.customProgramCacheKey=()=>`soft-ground-v2-${jx}-${jz}-${isDepth}`;return c;
     };
     mirror.material=Array.isArray(source.material)?source.material.map(duplicate):duplicate(source.material);
    }
    source.children.forEach((s,i)=>prepare(s,mirror.children[i],excluded));
   }
   prepare(model,copy);
  }
  scene.target.add(wrapper);
  const previous=scene.onBeforeRender;
  let syncedTime;
  function sync(...args){
   previous?.apply(scene,args);
   if(!wrapper.visible)return;
   if(syncedTime!==viewer.currentTime){
    syncedTime=viewer.currentTime;
    for(const{source,mirror,excluded}of pairs){mirror.position.copy(source.position);mirror.quaternion.copy(source.quaternion);mirror.scale.copy(source.scale);mirror.visible=source.visible&&!excluded;mirror.updateMatrix();}
    wrapper.updateMatrixWorld(true);
   }
   // Camera targeting/panning translates the entire model in scene space.
   ground.value=scene.target.matrixWorld.elements[13]+floor;
  }
  scene.onBeforeRender=sync;
  refresh=()=>{syncedTime=undefined;wrapper.visible=toggle.checked&&!isolated;strength.value=Number(slider.value)/100;slider.disabled=!toggle.checked;document.querySelector('#reflection-value').value=slider.value+'%';scene.queueRender();};
  dispose=()=>{if(scene.onBeforeRender===sync)scene.onBeforeRender=previous;wrapper.removeFromParent();materials.forEach(m=>m.dispose());shadowDepth.forEach(([m,value])=>m.depthWrite=value);viewer.dataset.reflectionReady='false';};
  toggle.disabled=false;viewer.dataset.reflectionReady='true';viewer.dataset.reflectionLayers=String(layers.length);refresh();
 }
 toggle.addEventListener('change',()=>refresh());slider.addEventListener('input',()=>refresh());
 customElements.whenDefined('model-viewer').then(()=>{viewer.addEventListener('load',install);if(viewer.loaded)install();});
})();

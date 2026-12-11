/* Isolated inspection adapter for pinned model-viewer 4.0.0. */
(()=>{
 const v=document.querySelector('#viewer'),select=document.querySelector('#animation'),detail=document.querySelector('#component-detail'),back=document.querySelector('#component-back');
 const configs={
  z:{name:'主轴系统 · Z 轴',clip:'Explore_Z',controller:'WEB_V3_Z_Head_motion001',root:'WEB_V3_05_Z_Spindle_ASSEMBLY001',axis:1,base:-.04,anchor:[.24,1.12,.10],min:0,max:.20,target:[.03,1.65,-.06],orbit:[22,80,3.6],note:'主轴头沿竖直方向升降，示意范围 200 mm。'},
  x:{name:'工作台 · X 轴',clip:'Explore_X',controller:'WEB_V3_X_Table_motion001',root:'WEB_V3_X_Table_motion001',axis:0,base:0,anchor:[.03,.88,.76],min:-.22,max:.22,target:[.03,.86,.40],orbit:[22,65,3.3],note:'工作台与夹具横向移动，示意范围 440 mm。'},
  y:{name:'鞍座 · Y 轴',clip:'Explore_Y',controller:'WEB_V3_Y_Saddle_motion001',root:'WEB_V3_Y_Saddle_motion001',axis:2,base:0,anchor:[-1.10,.70,.30],min:-.14,max:.14,target:[.17,.67,.145],orbit:[35,65,4.8],note:'鞍座前后移动，承载上层工作台；这里单独展示鞍座。示意范围 280 mm。'}
 };
 let scene,active=null,saved=null,originalVisibility=new Map(),guide,marker,trackMaterial,geometries=[],frame=0,previousHook,updateHook,ghostGroup,ghostPairs=[],ghostMaterials=[];
 const deg=Math.PI/180;
 function cancelCamera(){cancelAnimationFrame(frame);frame=0;}
 function fly(target,orbit,done){
  cancelCamera();const startTarget=v.getCameraTarget(),startOrbit=v.getCameraOrbit();const start=[startTarget.x,startTarget.y,startTarget.z],endOrbit=[orbit[0]*deg,orbit[1]*deg,orbit[2]],from=[startOrbit.theta,startOrbit.phi,startOrbit.radius],begin=performance.now();
  const duration=matchMedia('(prefers-reduced-motion:reduce)').matches?0:1100;
  function step(now){const t=duration?Math.min(1,(now-begin)/duration):1,e=t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2,p=start.map((a,i)=>a+(target[i]-a)*e),o=from.map((a,i)=>a+(endOrbit[i]-a)*e);v.cameraTarget=p.map(x=>x+'m').join(' ');v.cameraOrbit=`${o[0]}rad ${o[1]}rad ${o[2]}m`;v.jumpCameraToGoal();if(t<1)frame=requestAnimationFrame(step);else{frame=0;done?.();}}
  frame=requestAnimationFrame(step);
 }
 function below(object,ancestor){for(let o=object;o;o=o.parent)if(o===ancestor)return true;return false;}
 function createMesh(vertices,name){
  let template;scene.model.traverse(o=>{if(!template&&o.isMesh)template=o;});
  const geometry=new template.geometry.constructor();const attr=template.geometry.attributes.position;geometry.setAttribute('position',new attr.constructor(new Float32Array(vertices),3));geometry.computeVertexNormals();geometries.push(geometry);
  const m=new template.constructor(geometry,trackMaterial);m.name=name;m.castShadow=false;return m;
 }
 function tube(a,b,r,name){
  const d=b.map((x,i)=>x-a[i]),l=Math.hypot(...d),n=d.map(x=>x/l),temp=Math.abs(n[1])>.8?[1,0,0]:[0,1,0];let u=[n[1]*temp[2]-n[2]*temp[1],n[2]*temp[0]-n[0]*temp[2],n[0]*temp[1]-n[1]*temp[0]],ul=Math.hypot(...u);u=u.map(x=>x/ul);const w=[n[1]*u[2]-n[2]*u[1],n[2]*u[0]-n[0]*u[2],n[0]*u[1]-n[1]*u[0]],rings=[a,b].map(c=>Array.from({length:10},(_,j)=>c.map((x,i)=>x+r*(u[i]*Math.cos(j*Math.PI/5)+w[i]*Math.sin(j*Math.PI/5))))),verts=[];
  for(let j=0;j<10;j++){const k=(j+1)%10;for(const q of [rings[0][j],rings[1][j],rings[1][k],rings[0][j],rings[1][k],rings[0][k],a,rings[0][k],rings[0][j],b,rings[1][j],rings[1][k]])verts.push(...q);}
  return createMesh(verts,name);
 }
 function drawPath(c){
  guide.clear();geometries.forEach(g=>g.dispose());geometries=[];
  const a=[...c.anchor],b=[...c.anchor];a[c.axis]+=c.min;b[c.axis]+=c.max;guide.add(tube(a,b,.004,'AxisTrajectory'));
  const verts=[],points=[[.013,0,0],[-.013,0,0],[0,.013,0],[0,-.013,0],[0,0,.013],[0,0,-.013]];for(const face of [[0,2,4],[2,1,4],[1,3,4],[3,0,4],[2,0,5],[1,2,5],[3,1,5],[0,3,5]])for(const i of face)verts.push(...points[i]);
  marker=createMesh(verts,'AxisPositionMarker');guide.add(marker);guide.visible=true;
 }

 function makeGhostContext(){
  ghostGroup?.removeFromParent();ghostMaterials.forEach(m=>m.dispose());ghostPairs=[];ghostMaterials=[];
  ghostGroup=new scene.target.constructor();ghostGroup.name='ComponentGhostContext';ghostGroup.visible=false;scene.target.add(ghostGroup);
  for(const [source,visible]of originalVisibility){
   let effect=false;for(let n=source;n;n=n.parent)if(n.name.startsWith('FX_'))effect=true;
   if(effect||!visible)continue;
   const sourceMaterials=Array.isArray(source.material)?source.material:[source.material];
   const materials=sourceMaterials.map(m=>{const wire=m.clone();wire.name='ContextWire_'+m.name;wire.color.setRGB(.35,.35,.35);wire.emissive?.setRGB(.04,.04,.04);wire.wireframe=true;wire.transparent=true;wire.opacity=.018;wire.depthWrite=false;wire.depthTest=true;wire.side=2;wire.metalness=0;wire.roughness=1;if('transmission'in wire)wire.transmission=0;for(const key of ['map','normalMap','roughnessMap','metalnessMap','aoMap','alphaMap','emissiveMap','bumpMap'])if(key in wire)wire[key]=null;wire.needsUpdate=true;ghostMaterials.push(wire);return wire;});
   const ghost=new source.constructor(source.geometry,Array.isArray(source.material)?materials:materials[0]);ghost.name='CONTEXT_'+source.name;ghost.matrixAutoUpdate=false;ghost.castShadow=false;ghost.receiveShadow=false;ghost.renderOrder=-2;ghost.visible=false;ghostGroup.add(ghost);ghostPairs.push({source,ghost});
  }
 }
 function syncGhostContext(){
  const control=document.querySelector('#context-wire');
  if(!active||!control.checked){if(ghostGroup)ghostGroup.visible=false;return;}
  if(!ghostGroup)makeGhostContext();
  ghostGroup.visible=true;
  const inverse=scene.target.matrixWorld.clone().invert();
  for(const {source,ghost}of ghostPairs){ghost.visible=originalVisibility.get(source)&&!source.visible;if(ghost.visible){source.updateWorldMatrix(true,false);ghost.matrix.multiplyMatrices(inverse,source.matrixWorld);ghost.updateMatrixWorld(true);}}
 }

 function restore(setClip=true){
  if(!active){v.cameraTarget='-0.15m 1.4m 0m';v.cameraOrbit='25deg 77deg 105%';v.fieldOfView='30deg';if(v.paused)document.querySelector('#play').click();return;}cancelCamera();v.pause();active=null;delete v.dataset.component;
  originalVisibility.forEach((visible,o)=>o.visible=visible);guide.visible=false;if(ghostGroup)ghostGroup.visible=false;document.querySelector('#context-wire').disabled=false;scene.shadow&&(scene.shadow.visible=saved.shadow);
  window.dispatchEvent(new CustomEvent('machine-isolation',{detail:{active:false}}));
  document.querySelectorAll('[data-component]').forEach(b=>{b.classList.remove('selected');b.setAttribute('aria-pressed','false')});
  document.querySelectorAll('.component-hotspot').forEach(b=>b.hidden=false);detail.hidden=true;back.hidden=false;back.classList.add('selected');back.setAttribute('aria-pressed','true');
  const old=saved;if(setClip){select.value=old.clip;select.dispatchEvent(new Event('change'));}v.fieldOfView=old.fov+'deg';v.autoRotate=old.rotate;document.querySelector('#autorotate').checked=old.rotate;fly(old.target,old.orbit,()=>{if(!active&&v.paused)document.querySelector('#play').click();});saved=null;scene.queueRender();
 }
 function focus(key,setClip=true){
  if(!scene||!configs[key])return;const c=configs[key];cancelCamera();v.pause();
  if(!active){const t=v.getCameraTarget(),o=v.getCameraOrbit();saved={clip:select.value.startsWith('Explore_')?'Open_Inspection_24s':select.value,fov:parseFloat(v.fieldOfView)||30,target:[t.x,t.y,t.z],orbit:[o.theta/deg,o.phi/deg,o.radius],rotate:v.autoRotate,shadow:scene.shadow?.visible};}
  active=key;v.dataset.component=key;document.querySelector('#context-wire').disabled=false;if(innerWidth<=900)document.querySelector('.stage').scrollIntoView({behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth',block:'start'});v.autoRotate=false;document.querySelector('#autorotate').checked=false;
  if(setClip){select.value=c.clip;select.dispatchEvent(new Event('change'));}
  const root=scene.model.getObjectByName(c.root),x=scene.model.getObjectByName(configs.x.root);
  originalVisibility.forEach((visible,o)=>{o.visible=visible&&below(o,root)&&(key!=='y'||!below(o,x));});
  if(scene.shadow)scene.shadow.visible=false;
  window.dispatchEvent(new CustomEvent('machine-isolation',{detail:{active:true}}));
  document.querySelectorAll('[data-component]').forEach(b=>{b.classList.toggle('selected',b.dataset.component===key);b.setAttribute('aria-pressed',String(b.dataset.component===key))});document.querySelectorAll('.component-hotspot').forEach(b=>b.hidden=true);
  detail.hidden=false;back.hidden=false;back.classList.remove('selected');back.setAttribute('aria-pressed','false');document.querySelector('#component-name').textContent=c.name;document.querySelector('#component-note').textContent=c.note;
  drawPath(c);v.fieldOfView='30deg';const fitted=[...c.orbit];fitted[2]*=Math.max(1,(key==='z'?.65:1.1)/(v.clientWidth/v.clientHeight));fly(c.target,fitted,()=>{if(active===key&&v.paused)document.querySelector('#play').click();});scene.queueRender();
 }
 function init(){
  cancelCamera();const sym=Object.getOwnPropertySymbols(v).find(s=>s.description==='scene');scene=v[sym];if(!scene?.model)return;
  if(updateHook&&scene.onBeforeRender===updateHook)scene.onBeforeRender=previousHook;
  originalVisibility=new Map();scene.model.traverse(o=>{if(o.isMesh)originalVisibility.set(o,o.visible);});
  let material;scene.model.traverse(o=>{if(!material&&o.isMesh)material=Array.isArray(o.material)?o.material[0]:o.material;});trackMaterial=material.clone();trackMaterial.color.setRGB(1,.835,0);trackMaterial.emissive?.setRGB(.12,.10,0);trackMaterial.metalness=0;trackMaterial.roughness=.35;trackMaterial.transparent=false;trackMaterial.opacity=1;
  guide=new scene.target.constructor();guide.name='ComponentTrajectory';guide.visible=false;scene.target.add(guide);ghostGroup?.removeFromParent();ghostMaterials.forEach(m=>m.dispose());ghostGroup=null;ghostPairs=[];ghostMaterials=[];
  previousHook=scene.onBeforeRender;updateHook=function(...args){previousHook?.apply(scene,args);syncGhostContext();if(active&&marker){const c=configs[active],control=scene.model.getObjectByName(c.controller),offset=control.position.getComponent(c.axis)-c.base;marker.position.fromArray(c.anchor);marker.position.setComponent(c.axis,c.anchor[c.axis]+offset);marker.updateMatrixWorld(true);document.querySelector('#axis-position').value=(offset*1000).toFixed(0)+' mm';}};scene.onBeforeRender=updateHook;
  document.querySelectorAll('[data-component]').forEach(b=>b.disabled=false);document.querySelector('#context-wire').disabled=false;v.dataset.componentsReady='true';
 }
 document.querySelectorAll('[data-component]').forEach(b=>b.addEventListener('click',()=>focus(b.dataset.component)));
 document.querySelector('#context-wire').addEventListener('change',()=>{syncGhostContext();scene?.queueRender();});
 back.addEventListener('click',()=>restore(true));select.addEventListener('change',()=>{const key=Object.keys(configs).find(k=>configs[k].clip===select.value);if(key){if(active!==key)focus(key,false);}else restore(false);});
 v.addEventListener('pointerdown',()=>{cancelCamera();if(active&&v.paused)document.querySelector('#play').click();});for(const id of ['play','reset','timeline'])document.querySelector('#'+id).addEventListener('pointerdown',cancelCamera);document.querySelectorAll('[data-view]').forEach(b=>b.addEventListener('click',cancelCamera));
 customElements.whenDefined('model-viewer').then(()=>{v.addEventListener('load',init);if(v.loaded)init();});
})();

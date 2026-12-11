const viewer=document.querySelector('#viewer'),select=document.querySelector('#animation'),play=document.querySelector('#play'),reset=document.querySelector('#reset'),timeline=document.querySelector('#timeline'),status=document.querySelector('#loadstate'),error=document.querySelector('#error'),speed=document.querySelector('#speed');
const names=[['explore_z','主轴系统 · 独立升降'],['explore_x','工作台 · 独立横移'],['explore_y','鞍座 · 独立前后运动'],['open_inspection','先开门，再观察内部运动'],['production','完整生产循环 · 24 秒'],['door','滑门往返开关'],['x_table','X 轴 · 工作台横移'],['y_saddle','Y 轴 · 鞍座运动'],['z_head','Z 轴 · 主轴升降']];
const phases=[[0,3,'关门','滑门关闭，准备进入加工区'],[3,5,'工件定位','工作台将环形工件移至刀轴下方'],[5,7,'主轴接近','刀尖下降至环形加工表面'],[7,17,'环面加工','X / Y 轴沿工件顶面作圆周进给'],[17,19,'安全退刀','工作台保持定位，主轴抬升'],[19,20,'工作台回位','刀具离开工件后，工作台返回'],[20,23,'开门','主轴退回后，滑门开启'],[23,24,'循环完成','等待下一轮生产']];
let resumePlayback=false, resumeOrbit=false;
window.addEventListener('fx-machine-visibility', ({detail:active}) => {
 if(!active){
  resumePlayback=viewer.loaded&&!viewer.paused;
  resumeOrbit=viewer.autoRotate;
  if(resumePlayback)viewer.pause();
  if(resumeOrbit)viewer.autoRotate=false;
 }else{
  if(resumePlayback&&viewer.loaded&&viewer.paused)play.click();
  if(resumeOrbit)viewer.autoRotate=true;
  resumePlayback=resumeOrbit=false;
 }
});
const isInspection=()=>select.value.toLowerCase().includes('open_inspection');
const isCycle=()=>isInspection()||select.value.toLowerCase().includes('production');
function setPlaying(value){document.querySelector('#playicon').textContent=value?'\u2161':'\u25b6';document.querySelector('#playtext').textContent=value?'\u6682\u505c':'\u7ee7\u7eed\u64ad\u653e'}
function updatePhase(){let text,note;if(isCycle()){const p=phases.find(([a,b])=>viewer.currentTime>=a&&viewer.currentTime<b)||phases.at(-1);text=p[2];note=p[3];if(isInspection()){if(viewer.currentTime<3){text='滑门打开';note='门正在向左滑开，随后开始内部运动'}if(viewer.currentTime>=20&&viewer.currentTime<21){text='内部演示完成';note='工作台已回位，准备关门'}if(viewer.currentTime>=21){text='关门复位';note='内部运动停止，滑门关闭'}if(viewer.currentTime>=24){text='演示完成';note='门已关闭，可再次播放'}}if(viewer.currentTime===0&&viewer.paused){text='准备就绪';note=isInspection()?'点击开始演示，滑门将先打开':'门已开启，主轴处于安全高度'}}else{text='单部件演示';note=select.selectedOptions[0]?.textContent||''}document.querySelector('#mode-note').textContent=isInspection()?'开门观察为模型演示模式；真实加工需关闭防护门。':'24 秒流程示意；不含真实材料切除与加工参数。';document.querySelector('#phase').textContent=text;document.querySelector('#phase-note').textContent=note;}
function seek(t){viewer.pause();viewer.currentTime=t;setPlaying(false);updatePhase()}
viewer.addEventListener('progress',e=>document.querySelector('#percent').textContent=Math.round(e.detail.totalProgress*100)+'%');
viewer.addEventListener('load',()=>{error.hidden=true;status.textContent='模型已就绪';const animations=[...viewer.availableAnimations].filter(n=>/open_inspection|production|^Explore_/i.test(n)).sort((a,b)=>(b.toLowerCase().includes('open_inspection')?2:b.toLowerCase().includes('production')?1:0)-(a.toLowerCase().includes('open_inspection')?2:a.toLowerCase().includes('production')?1:0));select.replaceChildren(...animations.map(name=>{const o=document.createElement('option');o.value=name;o.hidden=name.startsWith('Explore_');o.textContent=names.find(([key])=>name.toLowerCase().includes(key))?.[1]||name;return o}));if(select.options.length){viewer.animationName=select.value;[select,play,reset,timeline].forEach(o=>o.disabled=false);seek(0)}applyEffects();document.querySelectorAll('.effects input').forEach(e=>e.disabled=false);window.modelReady=true;document.querySelector('#component-back').disabled=false;if(fxMachineIsActive())play.click();else resumePlayback=true});
viewer.addEventListener('error',()=>{error.hidden=false;status.textContent='加载异常'});
select.onchange=()=>{viewer.pause();viewer.animationName=select.value;seek(0)};
play.onclick=()=>{if(viewer.paused){if(viewer.currentTime>=viewer.duration-.05)viewer.currentTime=0;viewer.timeScale=Number(speed.value);viewer.play({repetitions:Infinity,pingpong:select.value.toLowerCase().includes('door_slide')});setPlaying(true)}else{viewer.pause();setPlaying(false)}};

reset.onclick=()=>seek(0);
timeline.oninput=()=>seek(viewer.duration*Number(timeline.value)/1000);
speed.onchange=()=>viewer.timeScale=Number(speed.value);

let lastTick;
fxMachineWork(100, () => {
 if (!viewer.loaded || !viewer.duration || lastTick===viewer.currentTime) return;
 lastTick=viewer.currentTime;
 timeline.value=Math.round(lastTick/viewer.duration*1000);
 document.querySelector('#time').value=`${lastTick.toFixed(1)} / ${viewer.duration.toFixed(0)} s`;
 updatePhase();
});
document.querySelectorAll('[data-view]').forEach(button=>button.onclick=()=>{viewer.cameraOrbit=button.dataset.view;viewer.cameraTarget=button.dataset.target||'-0.15m 1.4m 0m';document.querySelectorAll('[data-view]').forEach(b=>b.classList.toggle('active',b===button))});
document.querySelector('#autorotate').onchange=e=>viewer.autoRotate=e.target.checked;
document.querySelector('#dark').onchange=e=>document.querySelector('.stage').classList.toggle('dark',e.target.checked);
document.querySelector('#retry').onclick=()=>{viewer.src='./assets/cmx1100v-v16.glb?retry='+Date.now();error.hidden=true};

const effectSettings=[['fx-coolant','FX_Coolant',[.68,.86,.95,.65]],['fx-chips','FX_Chips',[.62,.67,.72,1]],['fx-sparks','FX_Sparks',[1,.35,.025,.9]]];
function applyEffects(){if(!viewer.model)return;for(const[id,name,color]of effectSettings){const m=viewer.model.materials.find(m=>m.name===name);if(!m)continue;const enabled=document.querySelector('#'+id).checked;m.setAlphaMode('BLEND');m.pbrMetallicRoughness.setBaseColorFactor([...color.slice(0,3),enabled?color[3]:0]);if(name==='FX_Sparks')m.setEmissiveFactor(enabled?[1,.15,.005]:[0,0,0]);}}
for(const[id]of effectSettings)document.querySelector('#'+id).addEventListener('change',applyEffects);

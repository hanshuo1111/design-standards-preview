/* Component-bound annotations. Positions follow the actual animated node hierarchy. */
(()=>{
 const v=document.querySelector('#viewer'),select=document.querySelector('#animation'),toggle=document.querySelector('#show-data'),stage=document.querySelector('.stage');
 const definitions={
  z:{name:'主轴系统',axis:'Z',node:'WEB_V3_Z_Head_motion001',component:1,base:-.04,point:[.32,1.64,-.10],offset:[65,-150]},
  x:{name:'工作台',axis:'X',node:'WEB_V3_X_Table_motion001',component:0,base:0,point:[.43,.90,.48],offset:[70,30]},
  y:{name:'鞍座',axis:'Y',node:'WEB_V3_Y_Saddle_motion001',component:2,base:0,point:[-.68,.66,.45],offset:[-240,15]}
 };
 const cards={};let scene,ready=false,previousTime=null,previousPositions={},lastUpdate=0;
 for(const[key,c]of Object.entries(definitions)){
  const el=document.createElement('div');el.slot='hotspot-data-'+key;el.className='part-data-anchor';el.hidden=true;el.dataset.position='0m 0m 0m';el.dataset.normal='0m 0m 1m';el.setAttribute('role','group');el.setAttribute('aria-label',c.name+'演示数据');
  el.innerHTML=`<svg class="part-data-leader" width="1" height="1" aria-hidden="true"><polyline points="0,0 30,0 60,0"/></svg><span class="part-data-dot" aria-hidden="true"></span><div class="part-data-card"><div class="part-data-heading"><strong>${c.name}</strong><span>${c.axis} 轴</span></div><div class="part-data-state">准备就绪</div><div class="part-data-row"><span>相对位移</span><b class="part-data-position">—</b></div><div class="part-data-row"><span>演示速度</span><b class="part-data-speed">—</b></div><small>动画计算值</small></div>`;
  v.appendChild(el);cards[key]={el,c,box:el.querySelector('.part-data-card'),line:el.querySelector('polyline'),state:el.querySelector('.part-data-state'),position:el.querySelector('.part-data-position'),speed:el.querySelector('.part-data-speed'),lastPoint:''};
 }
 function init(){scene=v[Object.getOwnPropertySymbols(v).find(k=>k.description==='scene')];for(const card of Object.values(cards))card.node=scene?.model.getObjectByName(card.c.node);ready=Object.values(cards).every(c=>!!c.node);previousTime=null;previousPositions={};v.dataset.partCardsReady=String(ready);}
 function status(key,t,isCycle,velocity){
  if(v.paused)return t===0?'准备就绪':'已暂停';
  if(v.dataset.component)return Math.abs(velocity)<.8?'换向 / 保持':'运动中';
  if(!isCycle)return Math.abs(velocity)<.8?'保持':'运动中';
  if(key==='z'){if(t>=5&&t<7)return'主轴接近';if(t>=7&&t<17)return'保持切削高度';if(t>=17&&t<19)return'抬升退刀';return'安全高度';}
  if(t>=3&&t<5)return'定位中';if(t>=7&&t<17)return'圆周进给';if(t>=19&&t<20)return'返回初始位置';return'保持定位';
 }
 function frame(now){
  if(ready&&v.loaded){
   const t=v.currentTime||0,active=v.dataset.component,cycle=/production|open_inspection/i.test(select.value),single=/x_table/i.test(select.value)?'x':/y_saddle/i.test(select.value)?'y':/z_head/i.test(select.value)?'z':null,dt=previousTime===null?0:t-previousTime,refresh=now-lastUpdate>100;const occupied=[];
   const shown=toggle.checked&&(active||single);
   for(const[key,card]of Object.entries(cards)){
    const show=key===shown;
    if(card.el.hidden===show)card.el.hidden=!show;
    if(!show){delete previousPositions[key];continue;}
    const pos=(card.node.position.getComponent(card.c.component)-card.c.base)*1000;
    if(refresh){const velocity=!v.paused&&dt>.0001&&dt<.35&&previousPositions[key]!==undefined?(pos-previousPositions[key])/dt*Number(document.querySelector('#speed').value):0;card.position.textContent=Math.round(Math.abs(pos)<.5?0:pos)+' mm';card.speed.textContent=Math.abs(velocity).toFixed(0)+' mm/s';card.state.textContent=status(key,t,cycle,velocity);previousPositions[key]=pos;}
    const point=scene.size.clone().fromArray(card.c.point);card.node.localToWorld(point);scene.target.worldToLocal(point);const str=point.toArray().map(x=>x.toFixed(5)+'m').join(' ');
    if(card.lastPoint!==str){v.updateHotspot({name:card.el.slot,position:str});card.lastPoint=str;}
    const projected=v.queryHotspot(card.el.slot)?.canvasPosition;if(!projected)continue;
    const w=card.box.offsetWidth||190,h=card.box.offsetHeight||146,margin=16,maxY=v.clientHeight-104;let[dx,dy]=card.c.offset;
    // Follow the animated anchor; keep the card outside the immediate part center.
    dx=key==='y' ? -w-56 : 56;
    dy=-h-40;
    if(projected.x+dx+w>v.clientWidth-margin)dx=-w-45;
    dx=Math.max(margin-projected.x,Math.min(v.clientWidth-margin-w-projected.x,dx));
    dy=Math.max(102-projected.y,Math.min(maxY-h-projected.y,dy));
    let rect={x:projected.x+dx,y:projected.y+dy,w,h};
    for(const r of occupied){if(rect.x<r.x+r.w+8&&rect.x+w+8>r.x&&rect.y<r.y+r.h+8&&rect.y+h+8>r.y){const below=r.y+r.h+10;rect.y=below+h<=maxY?below:Math.max(102,r.y-h-10);dy=rect.y-projected.y;}}
    occupied.push(rect);card.box.style.left=dx+'px';card.box.style.top=dy+'px';const ex=dx>=0?dx:dx+w,ey=dy+28;card.line.setAttribute('points',`0,0 ${ex*.45},${ey} ${ex},${ey}`);
   }
   if(refresh){previousTime=t;lastUpdate=now;}
  }
 }
 customElements.whenDefined('model-viewer').then(()=>{v.addEventListener('load',init);v.addEventListener('error',()=>{ready=false;Object.values(cards).forEach(c=>c.el.hidden=true)});if(v.loaded)init();fxMachineWork(33, frame);});
})();

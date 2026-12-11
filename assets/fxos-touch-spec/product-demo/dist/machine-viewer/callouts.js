/* External part labels. The projected machine bounds reserve a clear silhouette. */
(()=>{
 const v=document.querySelector('#viewer');let scene,ready=false;
 const defs={z:{node:'WEB_V3_Z_Head_motion001',point:[.03,1.65,.33]},x:{node:'WEB_V3_X_Table_motion001',point:[.18,.85,.65]},y:{node:'WEB_V3_Y_Saddle_motion001',point:[-.65,.65,.45]}};
 const items=Object.entries(defs).map(([key,c])=>{const root=document.querySelector('[data-callout='+key+']');return{key,c,root,button:root.querySelector('button'),line:root.querySelector('polyline'),last:''};});
 function init(){scene=v[Object.getOwnPropertySymbols(v).find(k=>k.description==='scene')];for(const it of items)it.node=scene?.model.getObjectByName(it.c.node);ready=items.every(i=>!!i.node);v.dataset.calloutsReady=String(ready);}
 function frame(){
  if(ready&&v.loaded){
   const hide=!!v.dataset.component,w=v.clientWidth,h=v.clientHeight,dock=document.querySelector('.scene-dock').offsetHeight;let minX=Infinity,maxX=-Infinity,minY=Infinity;
   if(!hide){const b=scene.boundingBox;for(const x of [b.min.x,b.max.x])for(const y of [b.min.y,b.max.y])for(const z of [b.min.z,b.max.z]){const p=scene.size.clone().set(x,y,z);scene.target.localToWorld(p);p.project(scene.camera);minX=Math.min(minX,(p.x+1)*w/2);maxX=Math.max(maxX,(p.x+1)*w/2);minY=Math.min(minY,(1-p.y)*h/2);}}
   const compact = w < 540;
   const gap = compact ? 8 : 16;
   const margin = compact ? 8 : 22;
   const width = compact ? Math.min(112, Math.floor((w - 2 * margin - 2 * gap) / 3)) : 160;
   const height = compact ? 44 : 64;
   const right = maxX + 28;
   const left = minX - width - 28;
   const canRight = right + width <= w - margin;
   const canLeft = left >= margin;
   const topMode = !canRight && !canLeft && width >= 72 && minY >= 200;
   let lastRightY=124,lastLeftY=124;
   for(const it of items){
    it.root.hidden=hide||(!canRight&&!canLeft&&!topMode);if(it.root.hidden)continue;
    const p=scene.size.clone().fromArray(it.c.point);it.node.localToWorld(p);scene.target.worldToLocal(p);const str=p.toArray().map(x=>x.toFixed(5)+'m').join(' ');if(it.last!==str){v.updateHotspot({name:it.root.slot,position:str});it.last=str;}
    const anchor=v.queryHotspot(it.root.slot)?.canvasPosition;if(!anchor)continue;
    let bx,by;if(topMode){const order={y:0,x:1,z:2}[it.key];bx=w/2+(order-1)*(width+gap)-width/2;by=minY-height-24;}else{const side=it.key==='y'&&canLeft?'left':canRight?'right':'left';bx=side==='right'?right:left;by=Math.max(132,Math.min(h-dock-height-24,anchor.y+(it.key==='z'?-28:12)));if(side==='right'){by=Math.max(by,lastRightY);lastRightY=by+height+gap;}else{by=Math.max(by,lastLeftY);lastLeftY=by+height+gap;}}
    it.button.style.width=width+'px';it.button.style.left=(bx-anchor.x)+'px';it.button.style.top=(by-anchor.y)+'px';
    const endpointX=topMode?bx+width/2:(bx>anchor.x?bx:bx+width),endpointY=topMode?by+height:by+height/2,ex=endpointX-anchor.x,ey=endpointY-anchor.y;
    if(topMode)it.line.setAttribute('points',`0,0 ${ex},${ey+18} ${ex},${ey}`);else it.line.setAttribute('points',`0,0 ${ex*.58},${ey} ${ex},${ey}`);
    it.root.dataset.external='true';
   }
  }
 }
 customElements.whenDefined('model-viewer').then(()=>{v.addEventListener('load',init);if(v.loaded)init();fxMachineWork(33, frame);});
})();

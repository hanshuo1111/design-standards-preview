(()=>{
 const v=document.querySelector('#viewer'),menu=document.querySelector('.display-settings'),inside=document.querySelector('#inside-view');
 document.addEventListener('pointerdown',e=>{if(menu.open&&!menu.contains(e.target))menu.open=false;});
 document.addEventListener('keydown',e=>{if(e.key==='Escape'&&menu.open){menu.open=false;menu.querySelector('summary').focus();}});
 document.querySelector('#animation').addEventListener('change',()=>{menu.open=false;if(!v.dataset.component&&!v.paused)return;if(!v.dataset.component&&v.paused)document.querySelector('#play').click();});
 v.addEventListener('load',()=>inside.disabled=!!v.dataset.component);
 const returnButton=document.querySelector('#return-whole'),stage=document.querySelector('.stage');
 function localMode(){const active=!!v.dataset.component;inside.disabled=active;stage.classList.toggle('local-view',active);returnButton.hidden=!active;if(active)menu.open=false;}
 returnButton.addEventListener('click',()=>document.querySelector('#component-back').click());
 new MutationObserver(localMode).observe(v,{attributes:true,attributeFilter:['data-component']});localMode();
})();
(()=>{const v=document.querySelector('#viewer'),timeline=document.querySelector('#timeline');let resume=false;timeline.addEventListener('pointerdown',()=>resume=!v.paused);timeline.addEventListener('change',()=>{if(resume&&v.paused)document.querySelector('#play').click();resume=false;});})();

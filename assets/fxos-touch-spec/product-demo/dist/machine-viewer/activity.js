// One scheduler for optional UI work; none of it runs on an inactive view.
(() => {
 const tasks = [];
 let hostActive = true, active = !document.hidden, frame = 0;
 function run(now) {
  frame = 0;
  if (!active) return;
  frame = requestAnimationFrame(run);
  for (const task of tasks) if (now - task.last >= task.interval - 1) {
   task.last = now;
   task.update(now);
  }
 }
 function sync() {
  const next = hostActive && !document.hidden;
  if (active === next) return;
  active = next;
  if (!active) { cancelAnimationFrame(frame); frame = 0; }
  else if (tasks.length && !frame) frame = requestAnimationFrame(run);
  window.dispatchEvent(new CustomEvent('fx-machine-visibility', {detail:active}));
 }
 window.fxMachineIsActive = () => active;
 window.fxMachineWork = (interval, update) => {
  tasks.push({interval, update, last:-Infinity});
  if (active && !frame) frame = requestAnimationFrame(run);
 };
 document.addEventListener('visibilitychange', sync);
 addEventListener('message', event => {
  if (event.origin !== location.origin || event.source !== parent || event.data?.type !== 'fx-machine-activity') return;
  hostActive = event.data.active === true;
  sync();
 });
})();

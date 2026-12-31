'use strict';
(() => {
  const $ = id => document.getElementById(id);
  const model = window.RabiModel;
  const omega = $('omega'), delta = $('delta'), time = $('time'), canvas = $('chart');
  const ctx = canvas.getContext('2d');
  const duration = Number(time.max);
  let animation = 0, last = 0, trace = [];
  const read = () => [Number(omega.value), Number(delta.value), Number(time.value)];
  const pct = x => (x * 100).toFixed(1) + '%';
  function regenerate() { const [o,d] = read(); trace = model.series(o,d,duration); }
  function plot() {
    const rect = canvas.getBoundingClientRect(), width = rect.width, height = rect.height;
    if (width < 1 || height < 1) return;
    const ratio = Math.min(2, window.devicePixelRatio || 1);
    canvas.width = Math.round(width * ratio); canvas.height = Math.round(height * ratio);
    ctx.setTransform(ratio,0,0,ratio,0,0);
    const left=42,right=15,top=16,bottom=44,w=width-left-right,h=height-top-bottom;
    const x = t => left + t/duration*w, y = p => top+(1-p)*h;
    ctx.clearRect(0,0,width,height);
    ctx.font='12px system-ui'; ctx.textBaseline='middle';
    ctx.strokeStyle='#35445b'; ctx.fillStyle='#b2c2d8'; ctx.lineWidth=1;
    for (let i=0;i<=4;i++) {
      const p=i/4; ctx.beginPath(); ctx.moveTo(left,y(p)); ctx.lineTo(left+w,y(p)); ctx.stroke(); ctx.textAlign='right'; ctx.fillText(p.toFixed(2),left-6,y(p));
    }
    for (let t=0;t<=duration;t+=3) {
      ctx.beginPath(); ctx.moveTo(x(t),top); ctx.lineTo(x(t),top+h); ctx.stroke(); ctx.textAlign='center'; ctx.fillText(String(t),x(t),top+h+14);
    }
    ctx.fillText('Time (µs)',left+w/2,height-9);
    const [o,d,t] = read(), state = model.state(o,d,t);
    ctx.strokeStyle='#bca9fd'; ctx.setLineDash([6,5]); ctx.beginPath();ctx.moveTo(left,y(state.ceiling));ctx.lineTo(left+w,y(state.ceiling));ctx.stroke();ctx.setLineDash([]);
    ctx.strokeStyle='#77dfea';ctx.lineWidth=2.6;ctx.beginPath();
    trace.forEach((point,i) => i ? ctx.lineTo(x(point.t),y(point.excited)) : ctx.moveTo(x(point.t),y(point.excited)));
    ctx.stroke();ctx.strokeStyle='#f3f6fc';ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(x(t),top);ctx.lineTo(x(t),top+h);ctx.stroke();
    ctx.fillStyle='#f3f6fc';ctx.beginPath();ctx.arc(x(t),y(state.excited),4.5,0,2*Math.PI);ctx.fill();
  }
  function render() {
    const [o,d,t] = read(), s=model.state(o,d,t);
    $('omega-value').value=o.toFixed(2); $('delta-value').value=d.toFixed(2); $('time-value').value=t.toFixed(2)+' µs';
    $('excited').value=pct(s.excited); $('ground').value=pct(s.ground); $('ceiling').value=pct(s.ceiling);
    $('fill').style.width=pct(s.excited);
    $('period').textContent = o===0 ? 'No population oscillation (drive off).' : 'Oscillation period: '+s.period.toFixed(2)+' µs';
    plot();
  }
  function stop() { if(animation) cancelAnimationFrame(animation); animation=0; last=0; $('play').textContent='Play'; }
  function step(now) {
    if(last) time.value=Math.min(duration,Number(time.value)+(now-last)/1000);
    last=now; render();
    if(Number(time.value)>=duration) { stop(); return; }
    animation=requestAnimationFrame(step);
  }
  [omega,delta].forEach(input=>input.addEventListener('input',()=>{regenerate();render();}));
  time.addEventListener('input',()=>{stop();render();});
  $('play').addEventListener('click',()=>{if(animation){stop();return;}if(Number(time.value)>=duration)time.value=0;last=0;$('play').textContent='Pause';animation=requestAnimationFrame(step);});
  $('reset').addEventListener('click',()=>{stop();time.value=0;render();});
  $('resonance').addEventListener('click',()=>{delta.value=0;regenerate();render();});
  $('csv').addEventListener('click',()=>{
    const [o,d]=read();
    const csv = 'time_us,omega_rad_per_us,delta_rad_per_us,excited_probability,ground_probability\n'+trace.map(p=>[p.t.toFixed(6),o,d,p.excited.toFixed(9),(1-p.excited).toFixed(9)].join(',')).join('\n')+'\n';
    const url=URL.createObjectURL(new Blob([csv],{type:'text/csv'}));
    const link=document.createElement('a');link.href=url;link.download='quanta-rabi.csv';link.click();setTimeout(()=>URL.revokeObjectURL(url),1000);
  });
  window.addEventListener('resize',plot); document.addEventListener('visibilitychange',()=>{if(document.hidden)stop();});
  regenerate(); render();
})();

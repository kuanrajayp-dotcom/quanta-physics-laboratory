const assert = require('node:assert/strict');
const test = require('node:test');
const { state, series } = require('../experiments/rabi/model.js');
const near = (x,y,tol=1e-11) => assert.ok(Math.abs(x-y)<=tol, `${x} != ${y}`);
test('initial ground state and resonant pi pulse',()=>{
  near(state(1,0,0).excited,0); near(state(1,0,Math.PI).excited,1); near(state(1,0,2*Math.PI).excited,0);
});
test('detuned transfer ceiling and period',()=>{
  const s=state(1,1,Math.PI/Math.SQRT2);
  near(s.excited,.5); near(s.ceiling,.5); near(s.period,2*Math.PI/Math.SQRT2);
});
test('detuning sign symmetry',()=>{for(let t=0;t<=12;t+=.2)near(state(1,2,t).excited,state(1,-2,t).excited);});
test('zero drive and degenerate limit',()=>{
  near(state(0,2,5).excited,0);near(state(0,0,5).excited,0);assert.equal(state(0,0,5).period,Infinity);
});
test('population normalization and transfer bounds',()=>{
  for(const o of [0,.1,1,4])for(const d of [-4,-1,0,1,4])for(let t=0;t<=12;t+=.2){
    const s=state(o,d,t);near(s.ground+s.excited,1);assert.ok(s.excited>=0&&s.excited<=s.ceiling+1e-12);
  }
});
test('sample endpoints and invalid inputs',()=>{
  const s=series(1,0,12,100);assert.equal(s.length,101);near(s[0].t,0);near(s.at(-1).t,12);assert.throws(()=>state(-1,0,0),RangeError);assert.throws(()=>state(1,NaN,0),RangeError);assert.throws(()=>series(1,0,0),RangeError);
});

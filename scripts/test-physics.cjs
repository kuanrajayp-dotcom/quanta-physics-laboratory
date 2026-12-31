const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const test = require('node:test');

const html = fs.readFileSync(path.join(__dirname, '../legacy/index.html'), 'utf8');
const script = html.match(/<script>([\s\S]*?)<\/script>/)[1];
// Evaluate the archived application's own models, without starting its DOM renderer.
const boot = /render\(\);requestAnimationFrame\(frame\);\s*$/;
assert.match(script, boot);
const sandbox = vm.createContext({});
vm.runInContext(script.replace(boot, ''), sandbox);
const evaluate = code => vm.runInContext(code, sandbox);
const near = (actual, expected, tolerance = 1e-10) =>
  assert.ok(Math.abs(actual - expected) <= tolerance, `${actual} != ${expected}`);

test('Born probability at zero, ninety and 180 degrees', () => {
  for (const [angle, expected] of [[0,1],[90,.5],[180,0]]) {
    near(evaluate(`v=[${angle}]; probability()`), expected);
  }
});
test('X basis probability responds to relative phase', () => {
  near(evaluate('v=[90,0,0]; t=0; basis=false; qprob()'), 1);
  near(evaluate('v=[90,180,0]; qprob()'), 0);
});
test('Bell CHSH reaches the ideal quantum value at 45 degrees', () => {
  near(evaluate('v=[45,30]; {const e=es(); Math.abs(e[0]+e[1]+e[2]-e[3])}'), 2*Math.SQRT2);
});
test('Path marking eliminates the interference term', () => {
  near(evaluate('i=9; v=[.35,3,1,20]; mark=true; visibility()'), 0);
  near(evaluate('intensity(0)'), .5);
  near(evaluate('mark=false; intensity(0)'), 1);
});
test('Rectangular barrier conserves flux below, above and at threshold', () => {
  for (const energy of [.1,1.5,3,4,6]) {
    const {T,R}=evaluate(`v=[3,1,${energy}]; scatter()`);
    assert.ok(T >= 0 && T <= 1+1e-12 && R >= 0 && R <= 1+1e-12);
    near(T+R, 1);
  }
});
test('Tunnelling transmission matches analytical formula', () => {
  const V=3, L=1, E=1.5;
  const expected=1/(1+V**2*Math.sinh(Math.sqrt(2*(V-E))*L)**2/(4*E*(V-E)));
  near(evaluate('v=[3,1,1.5]; scatter().T'), expected);
});
test('Hermite recurrence and entropy limiting values', () => {
  near(evaluate('herm(0, .7)'),1);
  near(evaluate('herm(1, .7)'),1.4);
  near(evaluate('herm(2, .7)'),4*.7**2-2);
  near(evaluate('H(0)'),0); near(evaluate('H(.5)'),1); near(evaluate('H(1)'),0);
});

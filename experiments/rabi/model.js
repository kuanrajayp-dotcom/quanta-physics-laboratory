/* QUANTA: ideal coherent driven two-level system, rotating-wave approximation. */
(function (root, factory) {
  const model = factory();
  if (typeof module === 'object' && module.exports) module.exports = model;
  else root.RabiModel = model;
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';
  function state(omega, delta, t) {
    if (![omega, delta, t].every(Number.isFinite) || omega < 0 || t < 0) {
      throw new RangeError('Expected finite Ω ≥ 0, finite Δ, and t ≥ 0.');
    }
    const effective = Math.hypot(omega, delta);
    if (!effective) return { excited: 0, ground: 1, ceiling: 0, effective, period: Infinity };
    const ratio = omega / effective;
    const ceiling = ratio * ratio;
    const excited = Math.min(1, Math.max(0, ceiling * Math.sin(effective * t / 2) ** 2));
    return { excited, ground: 1 - excited, ceiling, effective, period: 2 * Math.PI / effective };
  }
  function series(omega, delta, duration, count = 400) {
    if (!Number.isFinite(duration) || duration <= 0 || !Number.isInteger(count) || count < 2) throw new RangeError('Invalid sample range.');
    return Array.from({ length: count + 1 }, (_, i) => {
      const t = duration * i / count;
      return { t, excited: state(omega, delta, t).excited };
    });
  }
  return { state, series };
});

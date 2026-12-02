/* Piecewise developable paper: every segment preserves its physical length. */
(function (scope) {
  'use strict';
  const clamp = (value, min, max) => Math.max(min, Math.min(max, value));
  function paperCurve(progress, width, segments = 28) {
    const p = clamp(Number.isFinite(progress) ? progress : 0, 0, 1);
    const count = clamp(Math.floor(segments), 4, 64);
    const step = Math.max(1, width) / count;
    const bend = 1.2 * Math.sin(Math.PI * p);
    const result = [];
    let x = 0, z = 0, previous = 0;
    for (let i = 0; i < count; i += 1) {
      const s = (i + 0.5) / count;
      const angle = -Math.PI * p + bend * (0.5 - s);
      result.push({ x, z, angle, delta: angle - previous, width: step });
      x += Math.cos(angle) * step;
      z -= Math.sin(angle) * step;
      previous = angle;
    }
    return { progress: p, segments: result, tip: { x, z }, bend };
  }
  function fitBook(stageWidth, stageHeight, options = {}) {
    const aspect = 1.64, perspective = 1800;
    const paddingX = Math.max(0, options.paddingX || 0);
    const paddingY = Math.max(0, options.paddingY || 0);
    const availableWidth = Math.max(0, stageWidth - paddingX - 14);
    const availableHeight = Math.max(0, stageHeight - paddingY - 24);
    // Reserve enough room for a lifted sheet's perspective projection, plus
    // the 5-degree book tilt and cover thickness, not only the resting book.
    const tilt = Math.sin(5 * Math.PI / 180);
    const liftFactor = 0.5 + tilt / (2 * aspect);
    const spanFactor = 1 / aspect + tilt;
    const heightLimit = availableHeight * (perspective - 8) /
      (perspective * spanFactor + availableHeight * liftFactor);
    const width = Math.min(availableWidth, heightLimit, options.maxWidth || 990);
    const height = width / aspect;
    const projectedHeight = width * spanFactor * perspective / (perspective - liftFactor * width - 8);
    return { width, height, availableWidth, availableHeight, projectedHeight };
  }
  const api = Object.freeze({ paperCurve, fitBook, clamp });
  scope.BookGeometry = api;
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
}(typeof window !== 'undefined' ? window : globalThis));

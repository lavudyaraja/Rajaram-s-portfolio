type Point = { x: number; y: number };

const mix = (a: Point, b: Point, t: number): Point => ({ x: a.x + (b.x - a.x) * t, y: a.y + (b.y - a.y) * t });

// A rounded, closed four-point route. Arc-length sampling keeps icons moving
// at the same speed through the tips and sides, including on narrow screens.
export function createStarOrbit(width: number, height: number, clearance?: { width: number; height: number }) {
  const mobile = width < 768;
  const inner = mobile ? 18 : 16;
  const rounding = mobile ? 0.45 : 0.35;
  const vertices = [[50, 8], [50 + inner, 50 - inner], [92, 50], [50 + inner, 50 + inner], [50, 92], [50 - inner, 50 + inner], [8, 50], [50 - inner, 50 - inner]].map(([x, y]) => ({ x: x * width / 100, y: y * height / 100 }));
  const points: Point[] = [];
  vertices.forEach((vertex, index) => {
    const previous = vertices[(index + vertices.length - 1) % vertices.length];
    const next = vertices[(index + 1) % vertices.length];
    const entry = mix(vertex, previous, rounding);
    const exit = mix(vertex, next, rounding);
    const previousExit = mix(previous, vertex, rounding);
    for (let step = 0; step < 16; step++) points.push(mix(previousExit, entry, step / 16));
    for (let step = 0; step < 20; step++) {
      const t = step / 20;
      points.push(mix(mix(entry, vertex, t), mix(vertex, exit, t), t));
    }
  });
  points.push(points[0]);
  const lengths = [0];
  for (let index = 1; index < points.length; index++) lengths.push(lengths[index - 1] + Math.hypot(points[index].x - points[index - 1].x, points[index].y - points[index - 1].y));
  const total = lengths[lengths.length - 1];
  return (progress: number): Point => {
    const distance = ((progress % 1 + 1) % 1) * total;
    let low = 1;
    let high = lengths.length - 1;
    while (low < high) {
      const middle = Math.floor((low + high) / 2);
      if (lengths[middle] < distance) low = middle + 1;
      else high = middle;
    }
    const span = lengths[low] - lengths[low - 1];
    const point = mix(points[low - 1], points[low], span ? (distance - lengths[low - 1]) / span : 0);
    if (clearance) {
      const dx = point.x - width / 2;
      const dy = point.y - height / 2;
      const halfWidth = clearance.width / 2;
      const halfHeight = clearance.height / 2;
      if (Math.abs(dx) < halfWidth && Math.abs(dy) < halfHeight) {
        const scale = Math.min(halfWidth / (Math.abs(dx) || 0.001), halfHeight / (Math.abs(dy) || 0.001));
        return { x: width / 2 + dx * scale, y: height / 2 + dy * scale };
      }
    }
    return point;
  };
}

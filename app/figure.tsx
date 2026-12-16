"use client";
import { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
const tau = Math.PI * 2,
  { cos, sin } = Math;
const shapes = ["Trefoil knot", "Neural network", "Twisted torus"];
type Vec = [number, number, number];
function point(t: number, shape: number): Vec {
  if (shape === 0)
    return [
      (2 + 0.88 * cos(3 * t)) * cos(2 * t),
      (2 + 0.88 * cos(3 * t)) * sin(2 * t),
      1.25 * sin(3 * t),
    ];
  return [2.22 * cos(t), 2.22 * sin(t), 0.85 * sin(3 * t)];
}
function unit([x, y, z]: Vec): Vec {
  let n = Math.hypot(x, y, z);
  return [x / n, y / n, z / n];
}
function cross([a, b, c]: Vec, [x, y, z]: Vec): Vec {
  return [b * z - c * y, c * x - a * z, a * y - b * x];
}
// Sweep a ring along the centerline using its local normal and binormal.
function geometry(shape: number) {
  if (shape === 1) return { pts: [], rings: 0 };
  const count = shape === 0 ? 420 : 280,
    rings = shape === 0 ? 48 : 64;
  const pts = [];
  for (let i = 0; i < count; i++) {
    const t = (tau * i) / count,
      p = point(t, shape),
      q = point(t + 0.0001, shape);
    const d = unit([q[0] - p[0], q[1] - p[1], q[2] - p[2]]);
    const u = unit(cross(d, [0, 0, 1])),
      v = cross(d, u);
    for (let j = 0; j < rings; j++) {
      let a = (tau * j) / rings + t * 1.5,
        r = shape === 0 ? 0.79 : 1 + 0.25 * cos(5 * a + t * 1.5);
      let [x, y, z] = p.map((e, k) => e + r * (u[k] * cos(a) + v[k] * sin(a)));
      pts.push({
        x,
        y,
        z,
        w: 0,
        X: 0,
        Y: 0,
        light: 0.68 + 0.28 * cos(a * 3 - 2 * t) + 0.04 * sin(j * 546 + i * 49),
        accent: j === 0 || j === 1,
        glint: i % 57 === 0 && j % 13 === 0,
      });
    }
  }
  return { pts, rings };
}
export default function Figure() {
  const canvas = useRef<HTMLCanvasElement>(null),
    [index, select] = useState(0),
    [paused, setPaused] = useState(false);
  const rotation = useRef([-0.38, 0.38]),
    motion = useRef(true);
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) setPaused(true);
  }, []);
  useEffect(() => {
    motion.current = !paused;
  }, [paused]);
  useEffect(() => {
    const surface = canvas.current!,
      ctx = surface.getContext("2d")!;
    const { pts, rings } = geometry(index);
    let drag = false,
      lastX = 0,
      lastY = 0,
      frame = 0,
      last = 0,
      dirty = true,
      visible = true;
    const start = (e: PointerEvent) => {
      surface.setPointerCapture(e.pointerId);
      drag = true;
      lastX = e.clientX;
      lastY = e.clientY;
    };
    const end = () => {
      drag = false;
    };
    const move = (e: PointerEvent) => {
      if (!drag) return;
      rotation.current[0] += (e.clientX - lastX) * 0.009;
      rotation.current[1] += (e.clientY - lastY) * 0.009;
      lastX = e.clientX;
      lastY = e.clientY;
      dirty = true;
    };
    const resize = new ResizeObserver(() => {
      const ratio = Math.min(devicePixelRatio, 2);
      surface.width = surface.clientWidth * ratio;
      surface.height = surface.clientHeight * ratio;
      dirty = true;
    });
    const theme = new MutationObserver(() => {
      dirty = true;
    });
    theme.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-theme"],
    });
    resize.observe(surface);
    const view = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
    });
    view.observe(surface);
    surface.onpointerdown = start;
    surface.onpointermove = move;
    surface.onlostpointercapture = end;
    function draw(now: number) {
      frame = requestAnimationFrame(draw);
      if (!visible || (!dirty && (!motion.current || drag || now - last < 42)))
        return;
      if (motion.current && !drag)
        rotation.current[0] += Math.min(60, now - last) * 0.000135;
      last = now;
      dirty = false;
      let [a, b] = rotation.current;
      b += 0.12 * sin(a * 3);
      if (index === 1) b += 0.3;
      const w = surface.width,
        h = surface.height,
        scale = Math.min(w / 7.84, h / 7.86),
        ca = cos(a),
        sa = sin(a),
        cb = cos(b),
        sb = sin(b);
      const light = document.documentElement.dataset.theme === "light";
      ctx.clearRect(0, 0, w, h);
      if (index === 1) {
        const layers = [4, 8, 10, 8, 3];
        const nodes = layers.map((num, i) =>
          Array.from({ length: num }, (_, n) => {
            const x = (i - 2) * 1.42,
              y = (n - (num - 1) * 0.5) * 0.646,
              z = 0.65 * sin(n + i * 0.43);
            const depth = x * sa + z * ca;
            return [
              w / 2 + scale * (x * ca - z * sa),
              h / 2 + scale * (y * cb + depth * sb),
              depth,
            ];
          }),
        );
        for (let i = 0; i < nodes.length - 1; i++) {
          nodes[i].forEach(([x, y], j) =>
            nodes[i + 1].forEach(([x2, y2], k) => {
              ctx.beginPath();
              ctx.moveTo(x, y);
              ctx.lineTo(x2, y2);
              ctx.lineWidth = scale * 0.014;
              ctx.strokeStyle = light ? "#077167" : "#3bf8ce";
              ctx.globalAlpha =
                0.12 +
                0.36 * (0.5 + 0.5 * cos(19 * a + k * 3 + j * 2 - i)) ** 5;
              ctx.stroke();
            }),
          );
        }
        ctx.globalAlpha = 1;
        nodes.forEach((layer, i) =>
          layer.forEach(([x, y, depth]) => {
            ctx.fillStyle = light ? "#f9fbfb" : "#092228";
            ctx.strokeStyle =
              i === 4 ? "#e98b57" : light ? "#007862" : "#75f6db";
            ctx.lineWidth = scale * 0.032;
            ctx.beginPath();
            ctx.arc(x, y, scale * (0.134 + 0.011 * depth), 0, tau);
            ctx.fill();
            ctx.stroke();
            ctx.fillStyle = ctx.strokeStyle;
            ctx.beginPath();
            ctx.arc(x, y, scale * 0.058, 0, tau);
            ctx.fill();
          }),
        );
        return;
      }
      const bins = Array.from({ length: 48 }, () => [] as number[]);
      for (let i = 0; i < pts.length; i++) {
        const p = pts[i],
          x = p.x * ca - p.y * sa,
          y = p.y * ca + p.x * sa,
          z = y * sb + p.z * cb;
        p.X = w / 2 + scale * x;
        p.Y = h / 2 + scale * (y * cb - p.z * sb);
        p.w = (z + 3.9) / 7.8;
        const k = Math.max(0, Math.min(11, Math.floor(p.w * 12)));
        bins[k * 4 + (p.accent ? 3 : Math.floor(p.light * 3))].push(i);
      }
      for (let m = 0; m < 48; m++) {
        let k = (m >> 2) / 11,
          l = m % 4,
          hot = l === 3;
        const color = hot
          ? light
            ? "#bd5229"
            : "#ffb184"
          : light
            ? "#007965"
            : "rgb(" +
              Math.round(13 + 136 * k * k) +
              "," +
              Math.round(137 + 118 * k) +
              "," +
              Math.round(137 + 94 * k) +
              ")";
        ctx.fillStyle = ctx.strokeStyle = color;
        ctx.globalAlpha = 0.07 + 0.18 * k;
        ctx.lineWidth = scale * 0.008;
        ctx.beginPath();
        for (const i of bins[m]) {
          const p = pts[i],
            q = pts[(i + rings) % pts.length];
          if (i + rings < pts.length) {
            ctx.moveTo(p.X, p.Y);
            ctx.lineTo(q.X, q.Y);
          }
        }
        ctx.stroke();
        ctx.globalAlpha = hot ? 0.9 : (0.33 + 0.65 * k) * (0.64 + l * 0.18);
        const r = scale * (0.01 + 0.009 * k + 0.002 * l);
        ctx.beginPath();
        for (const i of bins[m]) {
          const p = pts[i],
            s = p.glint ? 2.2 * r : r;
          ctx.moveTo(p.X + s, p.Y);
          ctx.arc(p.X, p.Y, s, 0, tau);
        }
        ctx.fill();
      }
      ctx.globalAlpha = 1;
    }
    frame = requestAnimationFrame(draw);
    return () => {
      cancelAnimationFrame(frame);
      view.disconnect();
      resize.disconnect();
      theme.disconnect();
      surface.onpointerdown =
        surface.onpointermove =
        surface.onlostpointercapture =
          null;
    };
  }, [index]);
  return (
    <div className="art">
      <div className="field">
        <canvas
          ref={canvas}
          aria-label={
            "Rotating 3D point cloud of a " +
            shapes[index] +
            ". Drag to rotate."
          }
        />
        <i />
        <i />
        <i />
        <i />
      </div>
      <div className="controls">
        <button
          aria-label="Previous shape"
          onClick={() => select((index + 2) % 3)}
        >
          <ChevronLeft />
        </button>
        <span aria-live="polite">
          Fig. 0{index + 1} &nbsp;/&nbsp; {shapes[index]}
        </span>
        <button aria-label="Next shape" onClick={() => select((index + 1) % 3)}>
          <ChevronRight />
        </button>
        <button
          aria-label={paused ? "Play rotation" : "Pause rotation"}
          onClick={() => setPaused(!paused)}
        >
          {paused ? <Play /> : <Pause />}
        </button>
      </div>
    </div>
  );
}

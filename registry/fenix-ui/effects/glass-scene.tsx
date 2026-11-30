"use client";

import { useEffect, useRef, useState, type ComponentProps, type KeyboardEvent, type PointerEvent, type ReactNode } from "react";
import { cn } from "@/lib/utils";
import { useDarkTheme, useReducedTransparency } from "@/registry/fenix-ui/hooks/use-glass-filter";
import { defaultOptics, type GlassOptics } from "@/registry/fenix-ui/lib/glass-optics";

export type GlassShape = {
  id: string;
  x: number;
  y: number;
  width: number;
  height: number;
  radius?: number;
  label?: string;
};

export type GlassWallpaper = "aurora" | "lines" | "type" | "dusk";

export type SceneOptics = GlassOptics & { merge: number };

type GlassSceneProps = Omit<ComponentProps<"div">, "children"> & {
  shapes: ReadonlyArray<GlassShape>;
  onShapesChange?: (shapes: Array<GlassShape>) => void;
  optics?: Partial<SceneOptics>;
  wallpaper?: GlassWallpaper;
  image?: string;
  interactive?: boolean;
  debug?: boolean;
  label?: string;
  children?: ReactNode;
};

const MAX_SHAPES = 8;

const vertexSource = `#version 300 es
in vec2 a_position;
void main() { gl_Position = vec4(a_position, 0.0, 1.0); }`;

const fragmentSource = `#version 300 es
precision highp float;
uniform sampler2D u_bg;
uniform vec2 u_res;
uniform float u_dpr;
uniform vec4 u_cover;
uniform int u_count;
uniform vec4 u_shapes[${MAX_SHAPES}];
uniform float u_radius[${MAX_SHAPES}];
uniform float u_n;
uniform float u_thick;
uniform float u_bevel;
uniform float u_disp;
uniform float u_frost;
uniform float u_spec;
uniform float u_tint;
uniform float u_sat;
uniform float u_merge;
uniform float u_zoom;
uniform vec3 u_tintColor;
uniform int u_debug;
out vec4 outColor;

float box(vec2 p, vec2 b, float r) {
  vec2 q = abs(p) - b + r;
  return min(max(q.x, q.y), 0.0) + length(max(q, 0.0)) - r;
}

float smin(float a, float b, float k) {
  if (k <= 0.0) return min(a, b);
  float h = max(k - abs(a - b), 0.0) / k;
  return min(a, b) - h * h * k * 0.25;
}

float scene(vec2 p) {
  float d = 1e5;
  for (int i = 0; i < ${MAX_SHAPES}; i++) {
    if (i >= u_count) break;
    vec4 s = u_shapes[i];
    float r = min(u_radius[i], min(s.z, s.w));
    d = smin(d, box(p - s.xy, s.zw, r), u_merge);
  }
  return d;
}

vec2 nearestCenter(vec2 p) {
  float best = 1e5;
  vec2 center = p;
  for (int i = 0; i < ${MAX_SHAPES}; i++) {
    if (i >= u_count) break;
    vec4 s = u_shapes[i];
    float d = box(p - s.xy, s.zw, min(u_radius[i], min(s.z, s.w)));
    if (d < best) { best = d; center = s.xy; }
  }
  return center;
}

float surface(float inside) {
  float t = clamp(inside / max(u_bevel, 0.001), 0.0, 1.0);
  return u_thick * pow(1.0 - pow(1.0 - t, 4.0), 0.25);
}

float bend(float inside) {
  if (inside <= 0.0 || inside >= u_bevel || u_thick <= 0.0) return 0.0;
  float before = max(inside - 0.5, 0.0);
  float slope = (surface(inside + 0.5) - surface(before)) / (inside + 0.5 - before);
  float incidence = atan(slope);
  float refracted = asin(clamp(sin(incidence) / max(u_n, 1.0), -1.0, 1.0));
  return surface(inside) * tan(incidence - refracted);
}

vec3 backdrop(vec2 p, float lod) {
  vec2 size = u_res / u_dpr;
  vec2 uv = clamp(p / size, 0.0, 1.0) * u_cover.xy + u_cover.zw;
  return textureLod(u_bg, uv, lod).rgb;
}

void main() {
  vec2 p = vec2(gl_FragCoord.x, u_res.y - gl_FragCoord.y) / u_dpr;
  float d = scene(p);
  vec3 base = backdrop(p, 0.0);
  float lift = scene(p - vec2(0.0, 10.0));
  float shadow = (1.0 - smoothstep(-4.0, 30.0, lift)) * 0.22 * step(0.0, d);
  vec3 outside = base * (1.0 - shadow);
  if (d > 1.0) { outColor = vec4(outside, 1.0); return; }

  float inside = max(-d, 0.0);
  vec2 e = vec2(0.75, 0.0);
  vec2 g = vec2(scene(p + e.xy) - scene(p - e.xy), scene(p + e.yx) - scene(p - e.yx));
  vec2 n = length(g) > 1e-5 ? normalize(g) : vec2(0.0);
  vec2 offset = -n * bend(inside) - (p - nearestCenter(p)) * u_zoom * 0.5;
  float lod = log2(1.0 + u_frost * u_dpr * 0.5);
  float spread = u_disp * 0.16;
  vec3 color = vec3(
    backdrop(p + offset * (1.0 - spread), lod).r,
    backdrop(p + offset, lod).g,
    backdrop(p + offset * (1.0 + spread), lod).b
  );
  float luma = dot(color, vec3(0.2126, 0.7152, 0.0722));
  color = mix(vec3(luma), color, u_sat);
  color = mix(color, u_tintColor, u_tint);
  vec2 light = normalize(vec2(-0.6, -0.8));
  float rim = exp(-inside / (u_bevel * 0.3 + 0.5));
  float facing = dot(n, light);
  float glow = (pow(max(facing, 0.0), 2.0) + 0.45 * pow(max(-facing, 0.0), 2.0)) * rim * u_spec * 1.4;
  float line = (1.0 - smoothstep(0.0, 1.6, inside)) * (0.25 + 0.5 * max(facing, 0.0)) * u_spec;
  color = color * (1.0 - 0.05 * rim) + glow + line;
  if (u_debug == 1) color = vec3(0.5 + offset / max(u_thick, 1.0), glow);
  float coverage = clamp(0.5 - d, 0.0, 1.0);
  outColor = vec4(mix(outside, color, coverage), 1.0);
}`;

export function paintWallpaper(context: CanvasRenderingContext2D, width: number, height: number, kind: GlassWallpaper, dark: boolean): void {
  const min = Math.min(width, height);
  context.save();
  if (kind === "lines") {
    const colors = ["#2b6bff", "#f4f1ea", "#ff6b3d", "#f4f1ea", "#18b48a", "#f4f1ea", "#7c5cff", "#f4f1ea"];
    const band = Math.max(14, min / 18);
    context.fillStyle = "#f4f1ea";
    context.fillRect(0, 0, width, height);
    context.translate(width / 2, height / 2);
    context.rotate(-Math.PI / 7);
    const reach = Math.hypot(width, height);
    for (let index = -Math.ceil(reach / band); index < Math.ceil(reach / band); index += 1) {
      context.fillStyle = colors[((index % colors.length) + colors.length) % colors.length] ?? "#000";
      context.fillRect(-reach, index * band, reach * 2, band);
    }
    context.restore();
    return;
  }
  if (kind === "type") {
    context.fillStyle = dark ? "#0c0f17" : "#f6f4ef";
    context.fillRect(0, 0, width, height);
    const size = Math.max(28, min / 7);
    context.font = `800 ${size}px ui-sans-serif, system-ui, sans-serif`;
    context.textBaseline = "middle";
    const words = ["GLASS", "LIGHT", "FENIX", "WAVE"];
    const palette = dark ? ["#7aa2ff", "#ff8fb1", "#ffd166", "#5eead4"] : ["#1f4fd6", "#d6336c", "#e8590c", "#0c8599"];
    for (let row = 0; row * size * 1.05 < height + size; row += 1) {
      let x = -((row * size * 0.9) % (size * 3));
      let index = row;
      while (x < width) {
        const word = words[index % words.length] ?? "";
        context.fillStyle = palette[index % palette.length] ?? "#000";
        context.fillText(word, x, row * size * 1.05 + size / 2);
        x += context.measureText(word).width + size * 0.4;
        index += 1;
      }
    }
    context.restore();
    return;
  }
  const blobs =
    kind === "dusk"
      ? [
          { x: 0.15, y: 0.85, r: 0.75, color: "#ff7a45" },
          { x: 0.8, y: 0.2, r: 0.7, color: "#5b3cc4" },
          { x: 0.55, y: 0.7, r: 0.55, color: "#e64980" },
          { x: 0.25, y: 0.15, r: 0.5, color: "#1c3d8f" },
        ]
      : [
          { x: 0.18, y: 0.22, r: 0.6, color: "#2b6bff" },
          { x: 0.82, y: 0.28, r: 0.55, color: "#c2255c" },
          { x: 0.55, y: 0.85, r: 0.65, color: "#f59f00" },
          { x: 0.1, y: 0.9, r: 0.45, color: "#12b886" },
          { x: 0.9, y: 0.9, r: 0.4, color: "#7048e8" },
        ];
  context.fillStyle = kind === "dusk" ? "#120a24" : "#0b1020";
  context.fillRect(0, 0, width, height);
  context.globalCompositeOperation = "lighter";
  blobs.forEach((blob) => {
    const radius = blob.r * Math.max(width, height);
    const gradient = context.createRadialGradient(blob.x * width, blob.y * height, 0, blob.x * width, blob.y * height, radius);
    gradient.addColorStop(0, `${blob.color}e6`);
    gradient.addColorStop(1, `${blob.color}00`);
    context.fillStyle = gradient;
    context.fillRect(0, 0, width, height);
  });
  context.globalCompositeOperation = "source-over";
  const gap = Math.max(18, min / 22);
  context.fillStyle = "rgba(255,255,255,0.22)";
  for (let y = gap / 2; y < height; y += gap) {
    for (let x = gap / 2; x < width; x += gap) {
      context.beginPath();
      context.arc(x, y, Math.max(1, gap / 14), 0, Math.PI * 2);
      context.fill();
    }
  }
  context.restore();
}

type Renderer = {
  draw: (state: DrawState) => void;
  setBackground: (source: TexImageSource) => void;
  dispose: () => void;
};

type DrawState = {
  width: number;
  height: number;
  dpr: number;
  shapes: ReadonlyArray<GlassShape>;
  optics: SceneOptics;
  tint: [number, number, number];
  debug: boolean;
  cover: [number, number, number, number];
};

function createRenderer(canvas: HTMLCanvasElement): Renderer | null {
  const gl = canvas.getContext("webgl2", { antialias: false, alpha: false, premultipliedAlpha: false, preserveDrawingBuffer: false });
  if (!gl) return null;
  const compile = (type: number, source: string) => {
    const shader = gl.createShader(type);
    if (!shader) return null;
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
      gl.deleteShader(shader);
      return null;
    }
    return shader;
  };
  const vertex = compile(gl.VERTEX_SHADER, vertexSource);
  const fragment = compile(gl.FRAGMENT_SHADER, fragmentSource);
  const program = gl.createProgram();
  if (!vertex || !fragment || !program) return null;
  gl.attachShader(program, vertex);
  gl.attachShader(program, fragment);
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return null;
  gl.useProgram(program);

  const buffer = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  const position = gl.getAttribLocation(program, "a_position");
  gl.enableVertexAttribArray(position);
  gl.vertexAttribPointer(position, 2, gl.FLOAT, false, 0, 0);

  const texture = gl.createTexture();
  gl.bindTexture(gl.TEXTURE_2D, texture);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);

  const uniform = (name: string) => gl.getUniformLocation(program, name);
  const locations = {
    res: uniform("u_res"),
    dpr: uniform("u_dpr"),
    cover: uniform("u_cover"),
    count: uniform("u_count"),
    shapes: uniform("u_shapes"),
    radius: uniform("u_radius"),
    n: uniform("u_n"),
    thick: uniform("u_thick"),
    bevel: uniform("u_bevel"),
    disp: uniform("u_disp"),
    frost: uniform("u_frost"),
    spec: uniform("u_spec"),
    tint: uniform("u_tint"),
    sat: uniform("u_sat"),
    merge: uniform("u_merge"),
    zoom: uniform("u_zoom"),
    tintColor: uniform("u_tintColor"),
    debug: uniform("u_debug"),
    bg: uniform("u_bg"),
  };

  return {
    setBackground(source) {
      gl.bindTexture(gl.TEXTURE_2D, texture);
      gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, false);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, source);
      gl.generateMipmap(gl.TEXTURE_2D);
    },
    draw(state) {
      const pixelWidth = Math.max(1, Math.round(state.width * state.dpr));
      const pixelHeight = Math.max(1, Math.round(state.height * state.dpr));
      if (canvas.width !== pixelWidth || canvas.height !== pixelHeight) {
        canvas.width = pixelWidth;
        canvas.height = pixelHeight;
      }
      gl.viewport(0, 0, pixelWidth, pixelHeight);
      const shapes = new Float32Array(MAX_SHAPES * 4);
      const radii = new Float32Array(MAX_SHAPES);
      state.shapes.slice(0, MAX_SHAPES).forEach((shape, index) => {
        shapes.set([shape.x * state.width, shape.y * state.height, shape.width / 2, shape.height / 2], index * 4);
        radii[index] = shape.radius ?? Math.min(shape.width, shape.height) / 2;
      });
      const { optics } = state;
      gl.uniform2f(locations.res, pixelWidth, pixelHeight);
      gl.uniform1f(locations.dpr, state.dpr);
      gl.uniform4f(locations.cover, ...state.cover);
      gl.uniform1i(locations.count, Math.min(state.shapes.length, MAX_SHAPES));
      gl.uniform4fv(locations.shapes, shapes);
      gl.uniform1fv(locations.radius, radii);
      gl.uniform1f(locations.n, optics.refraction);
      gl.uniform1f(locations.thick, optics.thickness);
      gl.uniform1f(locations.bevel, optics.bevel);
      gl.uniform1f(locations.disp, optics.dispersion);
      gl.uniform1f(locations.frost, optics.frost);
      gl.uniform1f(locations.spec, optics.specular);
      gl.uniform1f(locations.tint, optics.tint);
      gl.uniform1f(locations.sat, optics.saturation);
      gl.uniform1f(locations.merge, optics.merge);
      gl.uniform1f(locations.zoom, optics.zoom);
      gl.uniform3f(locations.tintColor, ...state.tint);
      gl.uniform1i(locations.debug, state.debug ? 1 : 0);
      gl.uniform1i(locations.bg, 0);
      gl.activeTexture(gl.TEXTURE0);
      gl.bindTexture(gl.TEXTURE_2D, texture);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    },
    dispose() {
      gl.deleteTexture(texture);
      gl.deleteBuffer(buffer);
      gl.deleteProgram(program);
      gl.deleteShader(vertex);
      gl.deleteShader(fragment);
    },
  };
}

function hit(shapes: ReadonlyArray<GlassShape>, x: number, y: number, width: number, height: number): number {
  for (let index = shapes.length - 1; index >= 0; index -= 1) {
    const shape = shapes[index];
    if (!shape) continue;
    if (Math.abs(x - shape.x * width) <= shape.width / 2 && Math.abs(y - shape.y * height) <= shape.height / 2) return index;
  }
  return -1;
}

function GlassScene({ shapes, onShapesChange, optics, wallpaper = "aurora", image, interactive = false, debug = false, label = "Glass scene", className, children, ...props }: GlassSceneProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const rendererRef = useRef<Renderer | null>(null);
  const frameRef = useRef(0);
  const stateRef = useRef<Omit<DrawState, "width" | "height" | "dpr" | "cover"> | null>(null);
  const sizeRef = useRef({ width: 0, height: 0, dpr: 1, cover: [1, 1, 0, 0] as [number, number, number, number] });
  const dragRef = useRef<{ index: number; dx: number; dy: number } | null>(null);
  const [inner, setInner] = useState<ReadonlyArray<GlassShape>>(shapes);
  const [failed, setFailed] = useState(false);
  const dark = useDarkTheme();
  const reduced = useReducedTransparency();
  const current = onShapesChange ? shapes : inner;
  const merged: SceneOptics = { ...defaultOptics, merge: 0, ...optics };
  const fallback = failed || reduced;

  const commit = (next: Array<GlassShape>) => {
    if (onShapesChange) onShapesChange(next);
    else setInner(next);
  };

  const schedule = () => {
    if (frameRef.current) return;
    frameRef.current = window.requestAnimationFrame(() => {
      frameRef.current = 0;
      const renderer = rendererRef.current;
      const state = stateRef.current;
      const size = sizeRef.current;
      if (!renderer || !state || !size.width) return;
      renderer.draw({ ...state, ...size });
    });
  };

  useEffect(() => {
    stateRef.current = { shapes: current, optics: merged, tint: dark ? [0.07, 0.08, 0.1] : [1, 1, 1], debug };
    schedule();
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container || fallback) return;
    const renderer = createRenderer(canvas);
    if (!renderer) {
      window.requestAnimationFrame(() => setFailed(true));
      return;
    }
    rendererRef.current = renderer;
    let photo: HTMLImageElement | null = null;
    const paint = () => {
      const { width, height } = sizeRef.current;
      if (!width) return;
      if (photo && photo.complete && photo.naturalWidth) {
        const scale = Math.max(width / photo.naturalWidth, height / photo.naturalHeight);
        const sx = width / (photo.naturalWidth * scale);
        const sy = height / (photo.naturalHeight * scale);
        sizeRef.current.cover = [sx, sy, (1 - sx) / 2, (1 - sy) / 2];
        renderer.setBackground(photo);
      } else {
        const dpr = sizeRef.current.dpr;
        const source = document.createElement("canvas");
        source.width = Math.min(2048, Math.round(width * dpr));
        source.height = Math.min(2048, Math.round(height * dpr));
        const context = source.getContext("2d");
        if (!context) return;
        context.scale(source.width / width, source.height / height);
        paintWallpaper(context, width, height, wallpaper, dark);
        sizeRef.current.cover = [1, 1, 0, 0];
        renderer.setBackground(source);
      }
      schedule();
    };
    if (image) {
      photo = new Image();
      photo.crossOrigin = "anonymous";
      photo.onload = paint;
      photo.src = image;
    }
    const observer = new ResizeObserver(([entry]) => {
      if (!entry) return;
      sizeRef.current.width = entry.contentRect.width;
      sizeRef.current.height = entry.contentRect.height;
      sizeRef.current.dpr = Math.min(window.devicePixelRatio || 1, 2);
      paint();
    });
    observer.observe(container);
    const lost = (event: Event) => {
      event.preventDefault();
      setFailed(true);
    };
    canvas.addEventListener("webglcontextlost", lost);
    return () => {
      observer.disconnect();
      canvas.removeEventListener("webglcontextlost", lost);
      window.cancelAnimationFrame(frameRef.current);
      frameRef.current = 0;
      renderer.dispose();
      rendererRef.current = null;
    };
  }, [wallpaper, image, dark, fallback]);

  const fallbackRef = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = fallbackRef.current;
    const container = containerRef.current;
    if (!fallback || !canvas || !container) return;
    const observer = new ResizeObserver(([entry]) => {
      if (!entry) return;
      const { width, height } = entry.contentRect;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      const context = canvas.getContext("2d");
      if (!context) return;
      context.scale(dpr, dpr);
      paintWallpaper(context, width, height, wallpaper, dark);
    });
    observer.observe(container);
    return () => observer.disconnect();
  }, [fallback, wallpaper, dark]);

  const toLocal = (event: PointerEvent<HTMLDivElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    return { x: event.clientX - rect.left, y: event.clientY - rect.top, width: rect.width, height: rect.height };
  };

  const onPointerDown = (event: PointerEvent<HTMLDivElement>) => {
    if (!interactive) return;
    const point = toLocal(event);
    const index = hit(current, point.x, point.y, point.width, point.height);
    const shape = current[index];
    if (!shape) return;
    event.currentTarget.setPointerCapture(event.pointerId);
    dragRef.current = { index, dx: point.x - shape.x * point.width, dy: point.y - shape.y * point.height };
  };

  const onPointerMove = (event: PointerEvent<HTMLDivElement>) => {
    const drag = dragRef.current;
    if (!drag) return;
    const point = toLocal(event);
    commit(
      current.map((shape, index) =>
        index === drag.index
          ? {
              ...shape,
              x: Math.min(1, Math.max(0, (point.x - drag.dx) / point.width)),
              y: Math.min(1, Math.max(0, (point.y - drag.dy) / point.height)),
            }
          : shape,
      ),
    );
  };

  const onPointerUp = () => {
    dragRef.current = null;
  };

  const onKeyDown = (index: number) => (event: KeyboardEvent<HTMLButtonElement>) => {
    const container = containerRef.current;
    if (!container) return;
    const step = event.shiftKey ? 32 : 8;
    const moves: Record<string, [number, number]> = { ArrowLeft: [-step, 0], ArrowRight: [step, 0], ArrowUp: [0, -step], ArrowDown: [0, step] };
    const move = moves[event.key];
    if (!move) return;
    event.preventDefault();
    const { width, height } = container.getBoundingClientRect();
    commit(current.map((shape, position) => (position === index ? { ...shape, x: Math.min(1, Math.max(0, shape.x + move[0] / width)), y: Math.min(1, Math.max(0, shape.y + move[1] / height)) } : shape)));
  };

  return (
    <div
      ref={containerRef}
      data-slot="glass-scene"
      data-renderer={fallback ? "fallback" : "webgl"}
      role="group"
      aria-label={label}
      className={cn("relative isolate overflow-hidden", interactive && "cursor-grab touch-none active:cursor-grabbing", className)}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerUp}
      onPointerCancel={onPointerUp}
      {...props}
    >
      {fallback ? (
        <>
          <canvas ref={fallbackRef} aria-hidden="true" className="absolute inset-0 size-full" />
          {current.map((shape) => (
            <div
              key={shape.id}
              aria-hidden="true"
              data-material="frosted-regular"
              className="absolute -translate-x-1/2 -translate-y-1/2"
              style={{ left: `${shape.x * 100}%`, top: `${shape.y * 100}%`, width: shape.width, height: shape.height, borderRadius: shape.radius ?? Math.min(shape.width, shape.height) / 2 }}
            />
          ))}
        </>
      ) : (
        <canvas ref={canvasRef} aria-hidden="true" className="absolute inset-0 size-full" />
      )}
      {interactive &&
        current.map((shape, index) => (
          <button
            key={shape.id}
            type="button"
            aria-label={`${shape.label ?? `Glass ${index + 1}`}: use the arrow keys to move it`}
            onKeyDown={onKeyDown(index)}
            className="absolute -translate-x-1/2 -translate-y-1/2 cursor-[inherit] outline-none focus-visible:ring-3 focus-visible:ring-white/80"
            style={{ left: `${shape.x * 100}%`, top: `${shape.y * 100}%`, width: shape.width, height: shape.height, borderRadius: shape.radius ?? Math.min(shape.width, shape.height) / 2 }}
          />
        ))}
      {children}
    </div>
  );
}

export { GlassScene };

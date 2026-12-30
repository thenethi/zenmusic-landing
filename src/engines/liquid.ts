import type { Track } from '../data/tracks';

/**
 * Draws glowing oil on dark water. A pattern of waves gives every point a
 * height, and the height picks the colour: dark, blue, ice, a thin deep band,
 * then a warm centre.
 */

const VERTEX = 'attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}';

export const SHAPES = ['ripple', 'swirl', 'stream', 'meet'] as const;

const FRAGMENT = `
precision highp float;
uniform vec2 res, at, pointer;
uniform float time, level, zoom, shape, turn, k, press;
uniform vec3 key, rim;

float wave(float x) { return .5 + .5 * cos(x); }

// Arcs spreading from a point below, thinner towards their ends.
float ripple(vec2 p) {
  p.y += 1.25;
  float r = length(p), side = atan(p.x, p.y);
  return pow(wave(r * k - time * .5), 1.2) * exp(-side * side * 2.4) * smoothstep(3., 1., r) * smoothstep(.15, .8, r) * 1.25;
}

// Arms winding out from the middle, like a turning record.
float swirl(vec2 p) {
  p.y *= 1.25;
  float r = length(p), side = atan(p.y, p.x);
  return pow(wave(r * k - side * 2. - time * .4), 1.6) * smoothstep(.02, .5, r) * exp(-r * r * .62) * (.62 + .6 * wave(side - 1.1 + r)) * 1.35;
}

// Ribbons running across.
float stream(vec2 p) {
  float y = p.y + .34 * sin(p.x * 1.7 + time * .22) + .1 * sin(p.x * 3.7 - time * .16);
  return pow(wave(y * k), 1.7) * (.22 + .86 * wave(p.x * 1.5 - y * 1.1 + time * .18)) * exp(-y * y * .5) * 1.1;
}

// Two sets of rings crossing.
float meet(vec2 p) {
  float a = length(p - vec2(-.62, -.3)), b = length(p - vec2(.62, .3));
  return pow(.5 * (wave(a * k - time * .4) + wave(b * k - time * .4)), 1.7) * (exp(-a * a * .8) + exp(-b * b * .8)) * 1.15;
}

float height(vec2 p) {
  float d = length(p - pointer);
  // Bends straight lines, so nothing looks drawn with a ruler.
  p += .09 * vec2(sin(p.y * 2.3 + time * .2 + turn), cos(p.x * 1.9 - time * .17 + turn));
  p = mat2(cos(turn), -sin(turn), sin(turn), cos(turn)) * p;
  float h = shape < .5 ? ripple(p) : shape < 1.5 ? swirl(p) : shape < 2.5 ? stream(p) : meet(p);
  h += press * .3 * wave(d * 13. - time * 4.) * exp(-d * 3.);
  h *= .92 + level * .5;
  return h / pow(1. + pow(h, 5.), .2); // eases towards 1, so centres glow instead of going flat
}

vec3 oil(float h) {
  vec3 deep = key * vec3(.32, .24, .6);
  vec3 ice = mix(key, vec3(.84, .97, 1.), .8);
  vec3 band = key * .35 + vec3(.05, .3, .28);
  vec3 col = mix(vec3(.022, .034, .048), deep, smoothstep(.02, .3, h));
  col = mix(col, key, smoothstep(.2, .46, h));
  col = mix(col, ice, smoothstep(.42, .62, h));
  col = mix(col, band, smoothstep(.6, .72, h) * .8);
  col = mix(col, ice, smoothstep(.72, .86, h));
  return mix(col, rim, smoothstep(.8, .95, h));
}

void main() {
  vec2 p = (gl_FragCoord.xy - res * at) / min(res.x, res.y) * 2. * zoom;
  float e = .012, h = height(p);
  vec2 slope = vec2(height(p + vec2(e, 0.)) - h, height(p + vec2(0., e)) - h) / e;
  vec3 normal = normalize(vec3(-slope * .34, 1.));

  vec3 col = oil(h);
  // Light catches the upper edge of every band, which makes it look wet.
  col += vec3(.75, .92, 1.) * pow(max(dot(normal, normalize(vec3(-.45, .75, .62))), 0.), 14.) * smoothstep(.1, .5, h) * .3;
  col *= 1. - .3 * max(dot(normal.xy, vec2(.45, -.75)), 0.);

  // Grain, like ink on paper. It also hides banding in the dark areas.
  col += (fract(sin(dot(gl_FragCoord.xy, vec2(12.98, 78.23)) + time) * 43758.5) - .5) * .06 * (.35 + h);
  gl_FragColor = vec4(col, 1.);
}`;

export interface Look {
  /** Centre of the pattern, from 0 to 1. */
  at: [number, number];
  /** Pointer position, in the same units as the pattern. */
  pointer: [number, number];
  /** How strongly the pointer pushes, from 0 to 1. */
  press: number;
  time: number;
  /** Loudness, from 0 to 1. */
  level: number;
  /** Above 1 shows more of the pattern. */
  zoom: number;
}

const STILL: Look = { at: [0.5, 0.5], pointer: [9, 9], press: 0, time: 3, level: 0, zoom: 1 };

const toRgb = (hex: string) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255);

export type Draw = (track: Track, look?: Partial<Look>) => void;

/**
 * Waits for the graphics driver without blocking the page. Asking for the link
 * status too early freezes the main thread until the shader is compiled, which
 * can take over a second on Windows.
 */
async function compiled(gl: WebGLRenderingContext, program: WebGLProgram) {
  const parallel = gl.getExtension('KHR_parallel_shader_compile') as { COMPLETION_STATUS_KHR: number } | null;
  while (parallel && !gl.isContextLost() && !gl.getProgramParameter(program, parallel.COMPLETION_STATUS_KHR)) {
    await new Promise((resolve) => setTimeout(resolve, 30));
  }
  return Boolean(gl.getProgramParameter(program, gl.LINK_STATUS));
}

/** Gives null when WebGL is missing, so callers can leave the dark panel in place. */
export async function createLiquid(canvas: HTMLCanvasElement): Promise<Draw | null> {
  const gl = canvas.getContext('webgl', { antialias: false, alpha: false });
  const program = gl?.createProgram();
  if (!gl || !program) return null;

  for (const [type, source] of [[gl.VERTEX_SHADER, VERTEX], [gl.FRAGMENT_SHADER, FRAGMENT]] as const) {
    const shader = gl.createShader(type);
    if (!shader) return null;
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
  }
  gl.linkProgram(program);
  if (!(await compiled(gl, program))) return null;
  gl.useProgram(program);

  // One triangle that covers the whole canvas.
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  const corner = gl.getAttribLocation(program, 'a');
  gl.enableVertexAttribArray(corner);
  gl.vertexAttribPointer(corner, 2, gl.FLOAT, false, 0, 0);

  const names = ['res', 'at', 'pointer', 'time', 'level', 'zoom', 'shape', 'turn', 'k', 'press', 'key', 'rim'] as const;
  const where = Object.fromEntries(names.map((n) => [n, gl.getUniformLocation(program, n)])) as Record<(typeof names)[number], WebGLUniformLocation | null>;

  return ({ cover }, look) => {
    const { at, pointer, press, time, level, zoom } = { ...STILL, ...look };
    gl.viewport(0, 0, canvas.width, canvas.height);
    gl.uniform2f(where.res, canvas.width, canvas.height);
    gl.uniform2fv(where.at, at);
    gl.uniform2fv(where.pointer, pointer);
    gl.uniform1f(where.press, press);
    gl.uniform1f(where.time, time);
    gl.uniform1f(where.level, level);
    gl.uniform1f(where.zoom, zoom);
    gl.uniform1f(where.shape, SHAPES.indexOf(cover.shape));
    gl.uniform1f(where.turn, cover.turn);
    gl.uniform1f(where.k, cover.k);
    gl.uniform3fv(where.key, toRgb(cover.key));
    gl.uniform3fv(where.rim, toRgb(cover.rim));
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  };
}

/**
 * Browsers allow only a few live WebGL canvases. All covers therefore share one
 * hidden renderer and copy their picture out of it.
 */
type CoverRenderer = (target: HTMLCanvasElement, track: Track, look?: Partial<Look>) => void;

let shared: Promise<CoverRenderer> | undefined;

export function getCoverRenderer(): Promise<CoverRenderer> {
  shared ??= createCoverRenderer();
  return shared;
}

async function createCoverRenderer(): Promise<CoverRenderer> {
  const canvas = document.createElement('canvas');
  const draw = await createLiquid(canvas);
  return (target, track, look) => {
    if (!draw || !target.width || !target.height) return;
    if (canvas.width !== target.width) canvas.width = target.width;
    if (canvas.height !== target.height) canvas.height = target.height;
    draw(track, look);
    target.getContext('2d')?.drawImage(canvas, 0, 0);
  };
}

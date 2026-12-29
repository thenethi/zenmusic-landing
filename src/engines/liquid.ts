import type { Track } from '../data/tracks';

/**
 * Draws a dark liquid surface, shaken into standing waves by sound and lit by
 * two coloured lights and one white strip.
 */

const VERTEX = 'attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}';

const FRAGMENT = `
precision highp float;
uniform vec2 res, at, pointer;
uniform float time, level, zoom, strip, sym, k, press;
uniform vec3 key, rim;

// Waves meeting from several directions make a repeating pattern of cells.
float cells(vec2 p) {
  float sum = 0.;
  for (int i = 0; i < 7; i++) {
    float f = float(i);
    if (f >= sym) break;
    float angle = 3.14159 * f / sym + .3;
    sum += cos(dot(p, vec2(cos(angle), sin(angle))) * k + sin(time * .23 + f) * .5);
  }
  return sum / sqrt(sym);
}

float height(vec2 p) {
  float r = length(p);
  float h = cells(p) * (.8 + .2 * sin(time * .7 - r * 2.));
  float d = length(p - pointer);
  h += press * .7 * cos(d * 17. - time * 5.) * exp(-d * 3.2);
  return h * (1. + level * .9) * exp(-r * r * .1 * (1. - strip));
}

void main() {
  vec2 p = (gl_FragCoord.xy - res * at) / min(res.x, res.y) * 2. * zoom;
  p /= 1. - .16 * p.y / zoom; // tilt the surface away from the viewer

  float e = .004, h = height(p);
  vec2 slope = vec2(height(p + vec2(e, 0.)) - h, height(p + vec2(0., e)) - h) / e;
  vec3 bounce = reflect(vec3(0., 0., -1.), normalize(vec3(-slope * .13, 1.)));

  float toKey = dot(bounce.xy, vec2(.52, .85));
  float toRim = dot(bounce.xy, vec2(-.93, -.36));
  float toStrip = dot(bounce.xy, vec2(.22, .97));
  float falloff = exp(-dot(p, p) * .16 * (1. - strip) / (zoom * zoom));

  vec3 col = key * (.035 + .05 * h * h);
  col += key * smoothstep(.12, .98, toKey) * 1.55;
  col += rim * smoothstep(.34, .99, toRim) * 1.15;
  col += mix(key, vec3(1.), .85) * exp(-pow((toStrip - .8) * 8., 2.)) * .95;
  col += mix(rim, vec3(1.), .3) * exp(-pow((toRim - .72) * 13., 2.)) * .4;
  col *= (.35 + .9 * falloff) * (1. + level * .5);
  col = pow(col / (1. + col * .32), vec3(.92));

  // A little grain hides banding in the dark areas.
  col += (fract(sin(dot(gl_FragCoord.xy, vec2(12.98, 78.23)) + time) * 43758.5) - .5) * .028;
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
  /** 1 lights a long strip evenly instead of fading from the centre. */
  strip: 0 | 1;
}

const STILL: Look = { at: [0.5, 0.5], pointer: [9, 9], press: 0, time: 3, level: 0, zoom: 1, strip: 0 };

const toRgb = (hex: string) => [1, 3, 5].map((i) => (parseInt(hex.slice(i, i + 2), 16) / 255) ** 1.5);

export type Draw = (track: Track, look?: Partial<Look>) => void;

/** Returns null when WebGL is missing, so callers can leave the dark panel in place. */
export function createLiquid(canvas: HTMLCanvasElement): Draw | null {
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
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return null;
  gl.useProgram(program);

  // One triangle that covers the whole canvas.
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  const corner = gl.getAttribLocation(program, 'a');
  gl.enableVertexAttribArray(corner);
  gl.vertexAttribPointer(corner, 2, gl.FLOAT, false, 0, 0);

  const names = ['res', 'at', 'pointer', 'time', 'level', 'zoom', 'strip', 'sym', 'k', 'press', 'key', 'rim'] as const;
  const where = Object.fromEntries(names.map((n) => [n, gl.getUniformLocation(program, n)])) as Record<(typeof names)[number], WebGLUniformLocation | null>;

  return ({ cover }, look) => {
    const { at, pointer, press, time, level, zoom, strip } = { ...STILL, ...look };
    gl.viewport(0, 0, canvas.width, canvas.height);
    gl.uniform2f(where.res, canvas.width, canvas.height);
    gl.uniform2fv(where.at, at);
    gl.uniform2fv(where.pointer, pointer);
    gl.uniform1f(where.press, press);
    gl.uniform1f(where.time, time);
    gl.uniform1f(where.level, level);
    gl.uniform1f(where.zoom, zoom);
    gl.uniform1f(where.strip, strip);
    gl.uniform1f(where.sym, cover.sym);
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
let shared: { canvas: HTMLCanvasElement; draw: Draw | null } | undefined;

export function drawCover(target: HTMLCanvasElement, track: Track, look?: Partial<Look>) {
  if (!shared) {
    const canvas = document.createElement('canvas');
    shared = { canvas, draw: createLiquid(canvas) };
  }
  const { canvas, draw } = shared;
  if (!draw || !target.width || !target.height) return;
  if (canvas.width !== target.width) canvas.width = target.width;
  if (canvas.height !== target.height) canvas.height = target.height;
  draw(track, look);
  target.getContext('2d')?.drawImage(canvas, 0, 0);
}

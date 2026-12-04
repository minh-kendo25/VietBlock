import { studioMeshes } from "./studio-geometry";

const vertex = `
attribute vec3 position;
attribute vec3 normal;
attribute float finish;
uniform vec4 pose;
uniform float aspect;
varying vec3 world;
varying vec3 local;
varying vec3 direction;
varying float alloy;
vec3 orient(vec3 p) {
  float c = cos(pose.x), s = sin(pose.x);
  p.yz = mat2(c, s, -s, c) * p.yz;
  c = cos(pose.y); s = sin(pose.y);
  p.xz = mat2(c, s, -s, c) * p.xz;
  c = cos(pose.z); s = sin(pose.z);
  p.xy = mat2(c, s, -s, c) * p.xy;
  return p;
}
void main() {
  local = position;
  world = orient(position) * pose.w;
  direction = orient(normal);
  alloy = finish;
  float d = 4.8 - world.z;
  gl_Position = vec4(world.x * 2.53 / aspect, world.y * 2.53, (d - 4.8) * 0.86, d);
}`;

const fragment = `
precision mediump float;
uniform float scene;
varying vec3 world;
varying vec3 local;
varying vec3 direction;
varying float alloy;
float light(vec3 r, vec3 l, float width) {
  return pow(max(0.0, dot(r, normalize(l))), width);
}
void main() {
  vec3 eye = normalize(vec3(0.0, 0.0, 4.8) - world);
  vec3 n = normalize(direction);
  n = dot(n, eye) > 0.0 ? n : -n;
  vec3 r = reflect(-eye, n);
  vec3 key = normalize(vec3(-0.6, 1.0, 0.74));
  vec3 lavender = vec3(0.53, 0.33, 1.0);
  vec3 rose = vec3(1.0, 0.31, 0.60);
  vec3 ice = vec3(0.38, 0.76, 1.0);
  vec3 jewel = mix(lavender, rose, clamp(alloy + 0.24 * n.y + 0.15 * n.x, 0.0, 1.0));
  jewel = mix(jewel, ice, smoothstep(0.7, 2.0, scene) * 0.54);
  float facing = max(0.0, dot(n, eye));
  float fresnel = pow(1.0 - facing, 2.5);
  float softbox = smoothstep(0.06, 0.28, r.y) * (1.0 - smoothstep(0.43, 0.77, r.y));
  float strip = exp(-abs(r.x + r.y * 0.32 + 0.44) * 13.0) * smoothstep(-0.55, 0.56, r.y);
  float fine = 0.97 + 0.03 * sin(world.x * 140.0 + world.z * 32.0);
  vec3 color = jewel * (0.20 + 0.39 * max(0.0, dot(n, key))) * fine;
  color += lavender * (0.25 + 0.41 * softbox) * smoothstep(-0.9, 0.7, r.z);
  color += vec3(0.92, 0.89, 1.0) * (strip * 0.61 + light(r, vec3(-0.7, 0.77, 1.0), 28.0) * 0.95);
  color += rose * light(r, vec3(0.88, -0.31, 0.33), 5.0) * 0.82;
  color += ice * (light(r, vec3(-0.9, -0.45, -0.40), 10.0) * 0.81 + fresnel * 0.22);
  color += lavender * fresnel * 0.31;
  if (scene > 0.5 && scene < 1.5) {
    vec3 gold = vec3(0.98, 0.79, 0.61);
    vec3 indigo = vec3(0.29, 0.29, 0.59);
    if (alloy < 0.1) {
      float latitude = dot(local, vec3(0.0, 0.9523, 0.3051));
      float drift = 0.031 * sin(local.x * 6.0 + 3.0 * local.z) + 0.006 * sin(local.z * 26.0);
      float bands = 0.48 + sin((latitude + drift) * 22.0) * 0.22 + sin((latitude - drift) * 62.0) * 0.09;
      vec3 atmosphere = mix(indigo, mix(gold, rose, 0.14), clamp(bands, 0.0, 1.0));
      float daylight = smoothstep(-0.34, 0.92, dot(n, key));
      color = atmosphere * (0.19 + 0.76 * daylight) + ice * fresnel * 0.42;
      color += vec3(0.98, 0.90, 1.0) * light(r, vec3(-0.65, 0.91, 0.87), 30.0) * 0.32;
    } else if (alloy < 0.8) {
      float radius = length(local);
      float grooves = 0.86 + 0.10 * sin(radius * 186.0) + 0.04 * cos(radius * 341.0);
      color = mix(gold, vec3(0.81, 0.68, 0.99), (alloy - 0.41) * 2.6) * grooves;
      color *= 0.63 + 0.33 * max(0.0, dot(n, key));
      color += vec3(0.99, 0.85, 0.67) * (0.34 * fresnel + 0.55 * strip);
      float eclipse = length(world + key * max(0.0, dot(-world, key)));
      color *= mix(0.39, 1.0, smoothstep(0.65, 0.80, eclipse));
    } else {
      color = mix(indigo, vec3(0.78, 0.87, 1.0), max(0.0, dot(n, key))) + 0.25 * fresnel * ice;
    }
  } else if (scene > 1.5) {
    vec3 prism = refract(-eye, n, 0.68);
    float core = sin(prism.x * 9.0 + local.y * 4.0 + alloy * 11.0);
    float layer = smoothstep(-0.43, 0.74, core);
    vec3 violet = vec3(0.48, 0.15, 0.94);
    vec3 reef = mix(violet * 0.42, ice * 0.78, layer);
    float reflected = 0.56 * softbox + 0.4 * light(r, vec3(0.9, -0.18, 0.6), 20.0);
    color = reef * (0.78 + 0.36 * max(0.0, dot(n, key)));
    color += mix(ice, rose, clamp((alloy - 0.25) * 2.2, 0.0, 1.0)) * (0.58 * fresnel + reflected);
    color += vec3(0.98, 0.95, 1.0) * (0.61 * strip + 1.4 * light(r, vec3(-0.75, 0.88, 0.9), 35.0));
    color += vec3(0.85, 0.47, 0.98) * light(r, vec3(0.3, -0.8, 0.74), 14.0) * 0.7;
  }
  color = color / (0.78 + 0.4 * color);
  gl_FragColor = vec4(pow(color, vec3(0.93)), 1.0);
}`;

export function createStudioRenderer(canvas: HTMLCanvasElement) {
  const gl = canvas.getContext("webgl", {
    alpha: true,
    antialias: true,
    powerPreference: "low-power",
  });
  if (!gl) return null;
  const program = gl.createProgram();
  if (!program) return null;
  for (const [kind, source] of [
    [gl.VERTEX_SHADER, vertex],
    [gl.FRAGMENT_SHADER, fragment],
  ] as const) {
    const shader = gl.createShader(kind);
    if (!shader) {
      gl.deleteProgram(program);
      return null;
    }
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
      gl.deleteShader(shader);
      gl.deleteProgram(program);
      return null;
    }
    gl.attachShader(program, shader);
    gl.deleteShader(shader);
  }
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    gl.deleteProgram(program);
    return null;
  }
  const meshes = studioMeshes().map(({ vertices, indices }) => {
    const data = gl.createBuffer(),
      faces = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, data);
    gl.bufferData(gl.ARRAY_BUFFER, vertices, gl.STATIC_DRAW);
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, faces);
    gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, indices, gl.STATIC_DRAW);
    return { data, faces, count: indices.length };
  });
  const position = gl.getAttribLocation(program, "position");
  const normal = gl.getAttribLocation(program, "normal");
  const finish = gl.getAttribLocation(program, "finish");
  const pose = gl.getUniformLocation(program, "pose");
  const aspect = gl.getUniformLocation(program, "aspect");
  const scene = gl.getUniformLocation(program, "scene");
  gl.useProgram(program);
  gl.enable(gl.DEPTH_TEST);
  gl.clearColor(0, 0, 0, 0);
  gl.enableVertexAttribArray(position);
  gl.enableVertexAttribArray(normal);
  gl.enableVertexAttribArray(finish);

  return {
    resize(width: number, height: number) {
      const ratio = Math.min(
        window.devicePixelRatio || 1,
        1.6,
        950 / width,
        820 / height,
      );
      canvas.width = Math.max(1, Math.round(width * ratio));
      canvas.height = Math.max(1, Math.round(height * ratio));
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.uniform1f(aspect, canvas.width / canvas.height);
    },
    draw(
      index: number,
      pitch: number,
      yaw: number,
      twist: number,
      zoom: number,
    ) {
      const { data, faces, count } = meshes[index];
      gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
      gl.uniform4f(pose, pitch, yaw, twist, zoom);
      gl.uniform1f(scene, index);
      gl.bindBuffer(gl.ARRAY_BUFFER, data);
      gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, faces);
      gl.vertexAttribPointer(position, 3, gl.FLOAT, false, 28, 0);
      gl.vertexAttribPointer(normal, 3, gl.FLOAT, false, 28, 12);
      gl.vertexAttribPointer(finish, 1, gl.FLOAT, false, 28, 24);
      gl.drawElements(gl.TRIANGLES, count, gl.UNSIGNED_SHORT, 0);
    },
    dispose() {
      for (const { data, faces } of meshes) {
        gl.deleteBuffer(data);
        gl.deleteBuffer(faces);
      }
      gl.deleteProgram(program);
    },
  };
}

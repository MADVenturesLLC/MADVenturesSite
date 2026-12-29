import * as THREE from "three";

const TAU = Math.PI * 2;
const viewingDistance = 12;
const unitWidth = 8.5;

// Shade each flat obsidian facet with two reflected light strips, a cobalt
// rim and a fine bevel. Barycentric distance keeps seams sharp at any DPR.
function makeCore() {
  const geometry = new THREE.IcosahedronGeometry(1.23, 1);
  const corners = new Float32Array(geometry.attributes.position.count * 3);
  for (let i = 0; i < corners.length / 3; i++) corners[3 * i + i % 3] = 1;
  geometry.setAttribute("corner", new THREE.BufferAttribute(corners, 3));
  const material = new THREE.ShaderMaterial({
    vertexShader: /* glsl */ `
      attribute vec3 corner;
      varying vec3 vCorner, vView, vSurface;
      void main() {
        vec4 p = modelViewMatrix * vec4(position, 1.);
        vView = -p.xyz;
        vCorner = corner;
        vSurface = normalMatrix * position;
        gl_Position = projectionMatrix * p;
      }
    `,
    fragmentShader: /* glsl */ `
      varying vec3 vCorner, vView, vSurface;
      void main() {
        vec3 face = normalize(cross(dFdx(vView), dFdy(vView)));
        vec3 v = normalize(vView);
        vec3 n = normalize(mix(face, normalize(vSurface), .31));
        vec3 r = reflect(-v, n);
        float h = r.y + r.x * .34;
        float rim = pow(1. - max(0., dot(n, v)), 2.);
        float key = smoothstep(.28, .95, h) * smoothstep(-.3, .75, -r.x);
        float strip = smoothstep(.02, .92, r.x) * (1. - smoothstep(.22, .8, abs(h + .1)));
        vec3 cobalt = vec3(.05, .34, 1.);
        vec3 ice = vec3(.76, .89, 1.);
        vec3 color = vec3(.008, .017, .043);
        color += cobalt * (.055 * (1. - r.z) + .45 * strip + .92 * rim);
        color += mix(cobalt, ice, .44) * key * .86;
        color += ice * .52 * (1. - smoothstep(0., .11, abs(h - .78))) * key;
        color += vec3(.025, .09, .24) * smoothstep(.5, .96, -r.y);
        color += ice * .32 * (1. - smoothstep(.01, .08, abs(r.x + r.y * .55 - .78))) * strip;
        float edge = min(min(vCorner.x, vCorner.y), vCorner.z);
        float aa = max(.005, fwidth(edge));
        float seam = 1. - smoothstep(0., aa, edge);
        float bevel = 1. - smoothstep(.0, aa, abs(edge - .025));
        float energy = clamp(.17 + .75 * rim + .46 * key + .18 * face.y, .06, 1.);
        color += cobalt * exp(-edge * 26.) * energy;
        color = mix(color, vec3(.01, .036, .1), seam * .91);
        color += bevel * energy * mix(cobalt, ice, .86);
        gl_FragColor = vec4(color, 1.);
      }
    `,
  });
  return new THREE.Mesh(geometry, material);
}

// Batch the paths and luminous points on each moving plane. All buffers are
// immutable after setup. Size and depth fading share the same optical axis.
function makeOptics() {
  const pixelScale = { value: 1 };
  const lines = new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, premultipliedAlpha: true, blending: THREE.AdditiveBlending,
    vertexShader: /* glsl */ `
      attribute vec3 tint;
      varying vec3 vColor;
      void main() {
        vec4 p = modelViewMatrix * vec4(position, 1.);
        vColor = tint * (.24 + .76 * smoothstep(-2., 1.6, p.z + ${viewingDistance.toFixed(1)}));
        gl_Position = projectionMatrix * p;
      }
    `,
    fragmentShader: /* glsl */ `
      varying vec3 vColor;
      void main() { gl_FragColor = vec4(vColor, vColor.b * .35); }
    `,
  });
  const lights = new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, premultipliedAlpha: true, blending: THREE.AdditiveBlending,
    uniforms: { pixelScale },
    vertexShader: /* glsl */ `
      attribute vec3 tint;
      attribute float size;
      uniform float pixelScale;
      varying vec3 vColor;
      void main() {
        vec4 p = modelViewMatrix * vec4(position, 1.);
        float distanceToEye = -p.z / ${viewingDistance.toFixed(1)};
        vColor = tint * (.24 + .76 * smoothstep(.79, 1.18, 2. - distanceToEye));
        gl_PointSize = max(1.6, size * pixelScale / distanceToEye);
        gl_Position = projectionMatrix * p;
      }
    `,
    fragmentShader: /* glsl */ `
      varying vec3 vColor;
      void main() {
        vec2 uv = gl_PointCoord * 2. - 1.;
        float d = dot(uv, uv);
        float spark = 1. - smoothstep(.008, .027, d);
        float halo = .64 * exp(-d * 20.) + .24 * exp(-d * 5.);
        gl_FragColor = vec4(vColor * spark + vColor * vec3(.12, .34, 1.) * halo, (spark + halo) * vColor.b * .4);
      }
    `,
  });
  return { lines, lights, pixelScale };
}

type Optics = ReturnType<typeof makeOptics>;
const BLUE = new THREE.Vector3(.08, .42, 1);
const ICE = new THREE.Vector3(.69, .84, 1);

function batch(optics: Optics) {
  const paths: number[] = [], strokes: number[] = [];
  const points: number[] = [], colors: number[] = [], sizes: number[] = [];
  function line(a: THREE.Vector3, b: THREE.Vector3, power: number, color = BLUE) {
    paths.push(a.x, a.y, a.z, b.x, b.y, b.z);
    for (let i = 0; i < 2; i++) strokes.push(color.x * power, color.y * power, color.z * power);
  }
  function point(p: THREE.Vector3, size: number, power: number, color = ICE) {
    points.push(p.x, p.y, p.z);
    colors.push(color.x * power, color.y * power, color.z * power);
    sizes.push(size);
  }
  function finish() {
    const group = new THREE.Group();
    if (paths.length) {
      const wire = new THREE.BufferGeometry();
      wire.setAttribute("position", new THREE.Float32BufferAttribute(paths, 3));
      wire.setAttribute("tint", new THREE.Float32BufferAttribute(strokes, 3));
      group.add(new THREE.LineSegments(wire, optics.lines));
    }
    if (points.length) {
      const nodes = new THREE.BufferGeometry();
      nodes.setAttribute("position", new THREE.Float32BufferAttribute(points, 3));
      nodes.setAttribute("tint", new THREE.Float32BufferAttribute(colors, 3));
      nodes.setAttribute("size", new THREE.Float32BufferAttribute(sizes, 1));
      group.add(new THREE.Points(nodes, optics.lights));
    }
    return group;
  }
  return { line, point, finish };
}

type Random = () => number;

function lattice(optics: Optics, random: Random, outer: boolean) {
  const layer = batch(optics);
  const shell = new THREE.IcosahedronGeometry(outer ? 2.04 : 1.58, outer ? 1 : 2);
  const edges = new THREE.WireframeGeometry(shell);
  const positions = edges.attributes.position;
  // Shared vertices keep the glints attached to their wires as the shell
  // precesses. A little radial variation breaks the perfect geodesic grid.
  const nodes = new Map<string, THREE.Vector3>();
  const vertex = (i: number) => {
    const p = new THREE.Vector3().fromBufferAttribute(positions, i);
    const key = p.toArray().map((v) => Math.round(v * 1000)).join();
    const existing = nodes.get(key);
    if (existing) return existing;
    p.multiplyScalar(.93 + .14 * random());
    nodes.set(key, p);
    const hot = random() < .22;
    layer.point(p, hot ? 24 : 12, outer ? .75 : 1.35, hot ? ICE : BLUE);
    if (hot) layer.point(p, 45, .63, BLUE);
    return p;
  };
  for (let i = 0; i < positions.count; i += 2) {
    const a = vertex(i), b = vertex(i + 1);
    const hot = random() < .12;
    layer.line(a, b, (hot ? .76 : .21 + random() * .43) * (outer ? .5 : 1), hot ? ICE : BLUE);
    if (!outer && hot) {
      // A second, fine mesh on selected faces carries signal to the next node.
      const joint = a.clone().lerp(b, .5).multiplyScalar(1.16);
      layer.line(a, joint, .38);
      layer.line(joint, b, .26);
      layer.point(joint, 9, .92);
    }
  }
  shell.dispose();
  edges.dispose();
  return layer.finish();
}

function orbit(optics: Optics, radius: number, tilt: number, roll: number, ticks: number) {
  const ring = batch(optics);
  const polar = (angle: number, r = radius) => new THREE.Vector3(Math.cos(angle) * r, Math.sin(angle) * r, 0);
  const step = TAU / 360;
  for (let i = 0; i < 360; i++) {
    const angle = i * step;
    const pulse = (.5 + .5 * Math.cos(angle * 3)) ** 4;
    ring.line(polar(angle), polar(angle + step), .24 + .66 * pulse, i % 120 > 98 ? ICE : BLUE);
    if (i % 120 < 70) {
      ring.line(polar(angle, radius - .055), polar(angle + step, radius - .055), .44 + .56 * pulse);
    }
    if (i % 3 === 0) ring.point(polar(angle, radius + .12), 5, .88);
  }
  for (let i = 0; i < ticks; i++) {
    const angle = TAU * i / ticks;
    const major = i % 10 === 0;
    ring.line(polar(angle, radius + .045), polar(angle, radius + (major ? .16 : .082)), major ? .74 : .35, ICE);
  }
  for (const angle of [0, TAU / 3, TAU * 2 / 3]) {
    const p = polar(angle);
    ring.point(p, 31, 1.6);
    ring.point(p, 66, .85, BLUE);
  }
  const plane = new THREE.Group();
  plane.rotation.set(tilt, 0, roll, "ZXY");
  const track = ring.finish();
  plane.add(track);
  return { plane, track };
}

export function createInstrument(canvas: HTMLCanvasElement) {
  const context = canvas.getContext("webgl2", {
    alpha: true, antialias: true, powerPreference: "low-power",
  });
  if (!context) return null;

  const renderer = new THREE.WebGLRenderer({ canvas, context, alpha: true, antialias: true });
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(32, 1, .1, 40);
  const optics = makeOptics();
  let seed = 4817;
  const random = () => {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    return seed / 4294967296;
  };
  const core = makeCore();
  const inner = lattice(optics, random, false);
  const outer = lattice(optics, random, true);
  const rings = [
    orbit(optics, 2.27, .6, .75, 180),
    orbit(optics, 2.81, 1.13, -.56, 0),
    orbit(optics, 3.47, 1.28, .34, 120),
  ];
  const field = batch(optics);
  for (let i = 0; i < 820; i++) {
    const angle = random() * TAU;
    const r = 1.16 + 2.42 * random();
    const p = new THREE.Vector3(Math.cos(angle) * r, Math.sin(angle) * r * .7, random() * 4.4 - 2.8);
    field.point(p, 2 + random() ** 3 * 12, .28 + random() * .8, i % 4 ? BLUE : ICE);
  }
  const dust = field.finish();
  scene.add(core, inner, outer, dust, ...rings.map((ring) => ring.plane));

  function resize(width: number, height: number) {
    const ratio = Math.min(window.devicePixelRatio || 1, 2);
    renderer.setDrawingBufferSize(width, height, ratio);
    optics.pixelScale.value = ratio * Math.max(.72, width / 720);
    camera.aspect = width / height;
    camera.fov = THREE.MathUtils.radToDeg(2 * Math.atan(unitWidth / (2 * viewingDistance * camera.aspect)));
    camera.updateProjectionMatrix();
  }

  function draw(time: number, scroll: number, x: number, y: number) {
    const angle = scroll * .75;
    camera.position.set(
      x * .85 + Math.sin(angle + time * .14) * .38,
      -y * .58 + Math.sin(angle * .45) * .6,
      viewingDistance + .4 * Math.sin(angle),
    );
    camera.lookAt(.1 * x, -.1 * y, 0);
    core.rotation.set(.39 + .12 * Math.sin(.2 * time) + y * .11, .32 + .105 * time + angle * .75 + x * .15, -.22);
    inner.rotation.set(.43, time * .068 + angle * .66, .1 * Math.sin(time * .12));
    outer.rotation.set(.27 + .038 * time, -.08 * time - angle * .3, .63);
    dust.rotation.z = time * .012;
    rings[0].track.rotation.z = .52 + time * .106 + angle * .24;
    rings[1].track.rotation.z = .26 - time * .18 - angle * .48;
    rings[2].track.rotation.z = 1.35 + time * .084 + angle * .54;
    rings[2].plane.rotation.x = 1.28 + .12 * Math.sin(.24 * time + angle);
    renderer.render(scene, camera);
  }

  function dispose() {
    scene.traverse((object) => {
      if (object instanceof THREE.Mesh || object instanceof THREE.LineSegments || object instanceof THREE.Points) {
        object.geometry.dispose();
      }
    });
    core.material.dispose();
    optics.lines.dispose();
    optics.lights.dispose();
    renderer.dispose();
    if (!canvas.isConnected && !renderer.getContext().isContextLost()) renderer.forceContextLoss();
  }

  return { resize, draw, dispose };
}

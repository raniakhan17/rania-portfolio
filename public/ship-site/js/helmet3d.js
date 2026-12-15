import * as THREE from 'three';
import { OrbitControls } from './OrbitControls.js';
import { RoomEnvironment } from './RoomEnvironment.js';

const host = document.getElementById('h3d');

const sstep = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };

// Shape a unit sphere into a modern football helmet shell (front is +z).
function shapeShell(geo) {
  const p = geo.attributes.position, v = new THREE.Vector3();
  const unit = new Float32Array(p.count * 3);
  for (let i = 0; i < p.count; i++) {
    v.fromBufferAttribute(p, i);
    const r = v.length() || 1;
    const ux = v.x / r, uy = v.y / r, uz = v.z / r;
    unit.set([ux, uy, uz], i * 3);
    let x = ux, y = uy, z = uz;
    const back = sstep(0.1, -0.6, uz), low = sstep(0.0, -0.75, uy);
    x *= 1 + 0.16 * back * low;                    // back flares out at the neck
    z *= 1 + 0.12 * back * low;
    x *= 0.94;
    const jaw = sstep(0.45, 0.7, Math.abs(ux)) * sstep(0.1, -0.5, uy) * sstep(-0.2, 0.4, uz);
    z += 0.26 * jaw;                               // jaw guards sweep forward
    x *= 1 - 0.1 * jaw;
    const brow = sstep(0.35, 0.8, uz) * sstep(0.1, 0.25, uy) * sstep(0.55, 0.3, uy);
    z += 0.05 * brow;                              // brow bumper
    y += 0.03 * sstep(0.75, 1, uy);
    p.setXYZ(i, x * r, y * r, z * r);
  }
  geo.setAttribute('unitPos', new THREE.BufferAttribute(unit, 3));
  if (geo.index || p.count > 3) geo.computeVertexNormals();
  return geo;
}

function init() {
  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, preserveDrawingBuffer: true });
  } catch (e) { return; }
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.0;
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  host.prepend(renderer.domElement);

  const scene = new THREE.Scene();
  const pmrem = new THREE.PMREMGenerator(renderer);
  scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.03).texture;

  const camera = new THREE.PerspectiveCamera(26, 1, 0.1, 50);
  camera.position.set(4.0, 0.9, 4.3);

  const key = new THREE.DirectionalLight(0xffffff, 1.3); key.position.set(3, 5, 4); scene.add(key);
  const rim = new THREE.DirectionalLight(0xd5e4ea, 0.8); rim.position.set(-4, 2, -3); scene.add(rim);
  scene.add(new THREE.HemisphereLight(0xffffff, 0xc9d3d6, 0.35));

  const helmet = new THREE.Group();
  helmet.position.y = 0.1;
  scene.add(helmet);
  const S = new THREE.Vector3(0.9, 0.92, 1.08);

  const cutGLSL = `
    bool jawZone(vec3 p){ return abs(p.x) > 0.5 && p.y < 0.06 && p.y > -0.7; }
    bool cutAway(vec3 p){
      if (p.z > 0.2 && p.y < 0.16 && !jawZone(p)) return true;
      if (p.y < -0.66) return true;
      if (p.y < -0.48 && p.z < -0.35) return true;
      if (abs(p.x) > 0.7 && length(vec2(p.y + 0.18, p.z + 0.02)) < 0.1) return true;
      return false;
    }`;

  // Shell.
  const shellGeo = shapeShell(new THREE.SphereGeometry(1, 160, 120, 0, Math.PI * 2, 0, Math.PI * 0.86));
  const shellMat = new THREE.MeshPhysicalMaterial({ color: 0xf2f3f4, roughness: 0.55, clearcoat: 0.35, clearcoatRoughness: 0.4, side: THREE.DoubleSide });
  shellMat.onBeforeCompile = (sh) => {
    sh.vertexShader = sh.vertexShader
      .replace('#include <common>', '#include <common>\nattribute vec3 unitPos;\nvarying vec3 vP;')
      .replace('#include <begin_vertex>', '#include <begin_vertex>\nvP = unitPos;');
    sh.fragmentShader = sh.fragmentShader
      .replace('#include <common>', '#include <common>\nvarying vec3 vP;\n' + cutGLSL + `
        float line(float d, float w){ return 1.0 - smoothstep(w * 0.5, w, abs(d)); }`)
      .replace('#include <color_fragment>', `#include <color_fragment>
        if (cutAway(vP)) discard;
        float ax = abs(vP.x);
        float v1 = step(0.15, ax) * step(ax, 0.2) * step(-0.45, vP.z) * step(vP.z, 0.5) * step(0.5, vP.y);
        float v2 = step(0.4, ax) * step(ax, 0.44) * step(-0.3, vP.z) * step(vP.z, 0.32) * step(0.6, vP.y);
        float v3 = step(ax, 0.2) * step(vP.z, -0.86) * step(0.0, vP.y) * step(vP.y, 0.45);
        float vent = max(max(v1, v2), v3);
        float groove = max(line(ax - 0.26, 0.018) * step(0.25, vP.y) * step(vP.z, 0.75),
                       max(line(length(vec2(vP.y + 0.15, vP.z - 0.05)) - 0.42, 0.02) * step(0.6, ax),
                           line(vP.y + 0.45, 0.02) * step(vP.z, 0.1)));
        diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.62, 0.64, 0.66), groove * 0.55);
        if (vent > 0.5) diffuseColor.rgb = vec3(0.05, 0.055, 0.06);
        if (vP.z > 0.3 && vP.y > 0.16 && vP.y < 0.21 && !jawZone(vP)) diffuseColor.rgb = vec3(0.09, 0.1, 0.11);
        if (!gl_FrontFacing) diffuseColor.rgb = vec3(0.09, 0.1, 0.11);`);
  };
  const shell = new THREE.Mesh(shellGeo, shellMat);
  shell.scale.copy(S);
  helmet.add(shell);

  // Liner and cheek pads visible through the face.
  const pad = new THREE.Mesh(shapeShell(new THREE.SphereGeometry(0.94, 80, 60, 0, Math.PI * 2, 0, Math.PI * 0.8)),
    new THREE.MeshStandardMaterial({ color: 0x1a1d20, roughness: 0.95, side: THREE.BackSide }));
  pad.scale.copy(S); helmet.add(pad);
  for (const sx of [-1, 1]) {
    const cheek = new THREE.Mesh(new THREE.SphereGeometry(0.22, 32, 24), new THREE.MeshStandardMaterial({ color: 0x24282c, roughness: 0.9 }));
    cheek.scale.set(0.35, 1, 1.1); cheek.position.set(sx * 0.62, -0.3, 0.45); helmet.add(cheek);
  }

  // Smoked visor across the eye line (front segment of a sphere).
  const visor = new THREE.Mesh(
    new THREE.SphereGeometry(1.03, 96, 32, Math.PI * 0.22, Math.PI * 0.56, Math.PI * 0.45, Math.PI * 0.1),
    new THREE.MeshPhysicalMaterial({ color: 0x27323a, roughness: 0.05, metalness: 0.2, transparent: true, opacity: 0.5, clearcoat: 1, side: THREE.DoubleSide }));
  visor.scale.set(S.x * 0.92, S.y, S.z * 1.02); helmet.add(visor);

  // Facemask.
  const maskMat = new THREE.MeshPhysicalMaterial({ color: 0xd6d9dc, roughness: 0.5, metalness: 0.15, clearcoat: 0.5 });
  const tube = (pts, r = 0.034) => {
    const c = new THREE.CatmullRomCurve3(pts.map((p) => new THREE.Vector3(...p)), false, 'centripetal');
    helmet.add(new THREE.Mesh(new THREE.TubeGeometry(c, 90, r, 14, false), maskMat));
  };
  const arc = (y, zf, xs, zs, dip = 0.03) => [[-xs, y, zs], [-xs * 0.75, y - dip * 0.6, zf * 0.86], [0, y - dip, zf], [xs * 0.75, y - dip * 0.6, zf * 0.86], [xs, y, zs]];
  tube(arc(0.13, 1.16, 0.7, 0.62));
  tube(arc(-0.16, 1.22, 0.66, 0.78));
  tube(arc(-0.46, 1.12, 0.54, 0.8));
  tube([[-0.34, -0.72, 0.82], [0, -0.79, 0.98], [0.34, -0.72, 0.82]]);
  for (const x of [-0.24, 0.24]) tube([[x, 0.13, 1.12], [x * 1.04, -0.18, 1.18], [x, -0.48, 1.07], [x * 0.9, -0.73, 0.88]]);
  tube([[0, -0.2, 1.21], [0, -0.5, 1.1]], 0.03);
  for (const sx of [-1, 1]) tube([[sx * 0.7, 0.13, 0.62], [sx * 0.68, -0.16, 0.78], [sx * 0.54, -0.46, 0.8], [sx * 0.34, -0.72, 0.82]]);

  // Mask clips with clear covers and screws.
  const clipMat = new THREE.MeshPhysicalMaterial({ color: 0xe8eef2, roughness: 0.08, transparent: true, opacity: 0.75, clearcoat: 1 });
  const screwMat = new THREE.MeshStandardMaterial({ color: 0x9aa1a7, metalness: 0.9, roughness: 0.3 });
  const clip = (x, y, z, ry) => {
    const g = new THREE.Group(); g.position.set(x, y, z); g.rotation.y = ry;
    g.add(new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.09, 0.05), clipMat));
    const sc = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.022, 0.03, 16), screwMat); sc.rotation.x = Math.PI / 2; sc.position.z = 0.03; g.add(sc);
    helmet.add(g);
  };
  clip(-0.24, 0.19, 1.06, 0); clip(0.24, 0.19, 1.06, 0);
  clip(-0.7, -0.12, 0.66, -1.1); clip(0.7, -0.12, 0.66, 1.1);

  // Chin strap and cup.
  const strapMat = new THREE.MeshStandardMaterial({ color: 0x15181b, roughness: 0.75 });
  const cup = new THREE.Mesh(new THREE.SphereGeometry(0.2, 32, 16), strapMat);
  cup.scale.set(1.25, 0.5, 0.75); cup.position.set(0, -0.92, 0.72); helmet.add(cup);
  for (const sx of [-1, 1]) {
    const c = new THREE.CatmullRomCurve3([new THREE.Vector3(sx * 0.22, -0.9, 0.74), new THREE.Vector3(sx * 0.58, -0.66, 0.45), new THREE.Vector3(sx * 0.8, -0.36, 0.2)]);
    helmet.add(new THREE.Mesh(new THREE.TubeGeometry(c, 30, 0.024, 8, false), strapMat));
  }

  // Sensors all around the shell.
  const shellPoint = (u) => {
    const g = new THREE.BufferGeometry().setAttribute('position', new THREE.Float32BufferAttribute(u.clone().normalize().toArray(), 3));
    shapeShell(g);
    const q = new THREE.Vector3().fromBufferAttribute(g.attributes.position, 0);
    return new THREE.Vector3(q.x * S.x, q.y * S.y, q.z * S.z);
  };
  const spots = [[0, 1, 0.3], [0, 0.55, 0.85], [0, 0.35, -1], [1, 0.3, -0.15], [-1, 0.3, -0.15], [0.7, 0.75, -0.35], [-0.7, 0.75, -0.35]];
  const teal = new THREE.Color(0x4a8ea2);
  const sensors = spots.map(([x, y, z]) => {
    const p = shellPoint(new THREE.Vector3(x, y, z));
    const n = p.clone().normalize();
    const g = new THREE.Group(); g.position.copy(p).addScaledVector(n, 0.012);
    g.quaternion.setFromUnitVectors(new THREE.Vector3(0, 0, 1), n);
    const dot = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 0.02, 32), new THREE.MeshStandardMaterial({ color: teal, emissive: teal, emissiveIntensity: 1.3, roughness: 0.3 }));
    dot.rotation.x = Math.PI / 2; g.add(dot);
    const ring = new THREE.Mesh(new THREE.RingGeometry(0.075, 0.14, 48), new THREE.MeshBasicMaterial({ color: teal, transparent: true, opacity: 0.35, depthWrite: false, side: THREE.DoubleSide }));
    ring.position.z = 0.01; g.add(ring);
    g.userData = { ring, p };
    helmet.add(g);
    return g;
  });

  // Faint dashed links between neighbouring sensors.
  const links = new THREE.Group(); helmet.add(links);
  const linkMat = new THREE.LineDashedMaterial({ color: teal, dashSize: 0.045, gapSize: 0.035, transparent: true, opacity: 0.8 });
  for (const [a, b] of [[0, 1], [0, 5], [0, 6], [1, 3], [1, 4], [5, 3], [6, 4], [5, 2], [6, 2]]) {
    const A = sensors[a].userData.p.clone().normalize(), B = sensors[b].userData.p.clone().normalize(), pts = [];
    for (let i = 0; i <= 32; i++) pts.push(shellPoint(new THREE.Vector3().lerpVectors(A, B, i / 32)).multiplyScalar(1.025));
    const l = new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts), linkMat); l.computeLineDistances(); links.add(l);
  }

  // Ground shadow.
  const sh = document.createElement('canvas'); sh.width = sh.height = 128;
  const cx = sh.getContext('2d'); const gr = cx.createRadialGradient(64, 64, 4, 64, 64, 64);
  gr.addColorStop(0, 'rgba(10,30,40,.32)'); gr.addColorStop(1, 'rgba(10,30,40,0)'); cx.fillStyle = gr; cx.fillRect(0, 0, 128, 128);
  const shadow = new THREE.Mesh(new THREE.PlaneGeometry(2.6, 2.6), new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(sh), transparent: true, depthWrite: false }));
  shadow.rotation.x = -Math.PI / 2; shadow.position.y = -1.0; scene.add(shadow);

  const controls = new OrbitControls(camera, renderer.domElement);
  controls.enableZoom = false; controls.enablePan = false; controls.enableDamping = true;
  controls.autoRotate = !matchMedia('(prefers-reduced-motion: reduce)').matches; controls.autoRotateSpeed = 1.4;
  controls.minPolarAngle = 0.15; controls.maxPolarAngle = 2.7; controls.rotateSpeed = 0.9;
  controls.target.set(0, 0.02, 0.05);
  let idle = 0;
  controls.addEventListener('start', () => { controls.autoRotate = false; clearTimeout(idle); });
  // once someone drags it, leave the helmet where they put it

  const l1 = host.querySelector('.l1');
  const rev = document.getElementById('how');
  const stepSync = () => {
    const st = +(rev?.dataset.step || 4);
    sensors.forEach((g) => { g.visible = st >= 1; });
    links.visible = st >= 2;
    host.classList.toggle('k1', st >= 1);
  };
  if (rev) new MutationObserver(stepSync).observe(rev, { attributes: true, attributeFilter: ['data-step'] });
  stepSync();

  const resize = () => {
    const w = host.clientWidth, h = host.clientHeight || w;
    renderer.setSize(w, h, false); camera.aspect = w / h; camera.updateProjectionMatrix();
  };
  new ResizeObserver(resize).observe(host); resize();

  const tmp = new THREE.Vector3();
  const place = (el, g) => {
    g.getWorldPosition(tmp); tmp.project(camera);
    const x = (tmp.x * 0.5 + 0.5) * host.clientWidth, y = (-tmp.y * 0.5 + 0.5) * host.clientHeight;
    el.style.transform = `translate(${x + 16}px,${y - 42}px)`;
  };

  let vis = true;
  new IntersectionObserver((es) => { vis = es[0].isIntersecting; }).observe(host);
  const clock = new THREE.Clock();
  renderer.setAnimationLoop(() => {
    if (!vis) return;
    const t = clock.getElapsedTime();
    sensors.forEach((g, i) => { const k = 1 + 0.35 * Math.sin(t * 3 + i * 0.9); g.userData.ring.scale.setScalar(k); g.userData.ring.material.opacity = 0.45 - 0.25 * (k - 0.65); });
    controls.update();
    renderer.render(scene, camera);
    if (l1) place(l1, sensors[0]);
  });
  host.classList.add('ready');
}

if (host) init();

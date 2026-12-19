import * as T from "three";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";
import { office } from "./office";
export function viewer(canvas: HTMLCanvasElement, onReady: () => void) {
  const scene = new T.Scene(),
    cam = new T.PerspectiveCamera(27, 1, 0.12, 350),
    render = new T.WebGLRenderer({
      canvas,
      antialias: true,
      alpha: true,
      preserveDrawingBuffer: true,
    });
  render.shadowMap.enabled = true;
  render.shadowMap.type = T.PCFShadowMap;
  render.shadowMap.autoUpdate = false;
  render.shadowMap.needsUpdate = true;
  const sun = new T.DirectionalLight(0xfff1db, 1.33);
  sun.position.set(-9, 26, 12);
  sun.castShadow = true;
  sun.shadow.mapSize.set(2048, 2048);
  Object.assign(sun.shadow.camera, {
    left: -20,
    right: 20,
    bottom: -20,
    top: 20,
    far: 65,
  });
  sun.shadow.radius = 5;
  sun.shadow.bias = -0.00023;
  sun.shadow.normalBias = 0.022;
  scene.add(sun, new T.HemisphereLight(0xfffaff, 0xffdec6, 1.64));
  const fill = new T.DirectionalLight(0xe5efff, 0.46);
  fill.position.set(6, 4, -5);
  scene.add(fill);
  const { glass, volume } = office(scene);
  const c = document.createElement("canvas");
  c.width = c.height = 1024;
  const g = c.getContext("2d")!;
  g.fillStyle = "#211611";
  for (let blur of [12, 37, 64]) {
    g.filter = `blur(${blur}px)`;
    g.globalAlpha = 0.24;
    g.fillRect(111, 107, 800, 810);
  }
  const shade = new T.Mesh(
    new T.PlaneGeometry(36, 30.8),
    new T.MeshBasicMaterial({
      map: new T.CanvasTexture(c),
      transparent: true,
      depthWrite: false,
    }),
  );
  shade.position.set(0.12, -0.34, 0.2);
  shade.rotation.x = -Math.PI / 2;
  shade.renderOrder = -2;
  scene.add(shade);
  const controls = new OrbitControls(cam, canvas);
  controls.maxPolarAngle = 1.49;
  controls.minDistance = 2;
  controls.maxDistance = 240;
  controls.screenSpacePanning = false;
  controls.zoomSpeed = 1.26;
  const views = [
    [0, 0.92, 0.7, 29.85, 0.145, 0.866],
    [-0.7, 0.72, 0.15, 11.85, 0.62, 1.055],
    [-1, 0.85, -8.6, 8.9, 0.23, 0.69],
    [-10.6, 0.75, -6.65, 8.6, -0.35, 0.84],
    [-4.45, 1, 6.75, 7, 0.37, 0.57],
    [-11, 0.83, 8, 7.6, 0.86, 0.71],
    [9.58, 0.78, -8.26, 8.4, -0.28, 0.79],
    [9, 0.77, 0.08, 7.3, 0.37, 0.77],
  ];
  let raf = 0,
    current = 0,
    manual = false;
  const gl = render.getContext(),
    debug = gl.getExtension("WEBGL_debug_renderer_info");
  const software =
    debug &&
    /swiftshader|llvmpipe/i.test(
      gl.getParameter(debug.UNMASKED_RENDERER_WEBGL),
    );
  const quality = Math.min(2, Math.max(devicePixelRatio, software ? 1.1 : 1.4));
  let timer = 0,
    pending = 0;
  let first = true;
  function draw() {
    cancelAnimationFrame(pending);
    pending = 0;
    render.render(scene, cam);
    if (first) {
      first = false;
      requestAnimationFrame(() => requestAnimationFrame(onReady));
    }
  }
  function queue() {
    if (!pending) pending = requestAnimationFrame(draw);
  }
  function moving() {
    if (software) {
      if (render.getPixelRatio() !== 0.54) render.setPixelRatio(0.54);
      clearTimeout(timer);
      timer = window.setTimeout(() => {
        render.setPixelRatio(quality);
        draw();
      }, 230);
    }
  }
  function move(to: T.Vector3, eye: T.Vector3, animate = true) {
    cancelAnimationFrame(raf);
    const from = controls.target.clone(),
      start = cam.position.clone(),
      time = performance.now();
    function tick() {
      const t = animate ? Math.min(1, (performance.now() - time) / 720) : 1,
        p = t * t * (3 - 2 * t);
      controls.target.lerpVectors(from, to, p);
      cam.position.lerpVectors(start, eye, p);
      if (animate && t < 1) moving();
      controls.update();
      if (t < 1) raf = requestAnimationFrame(tick);
      else queue();
    }
    tick();
  }
  function show(i: number, animate = true) {
    current = i;
    manual = false;
    const [x, y, z, h, a, e] = views[i],
      target = new T.Vector3(x, y, z),
      dist =
        (Math.max(h, (i === 0 ? 33.8 : 11.8) / cam.aspect) / 0.48) *
        (innerHeight < 620 ? 1.08 : innerHeight < 790 ? 1.026 : 1);
    move(
      target,
      new T.Vector3()
        .setFromSphericalCoords(dist, Math.PI / 2 - e, a)
        .add(target),
      animate,
    );
  }
  function resize() {
    cam.aspect = innerWidth / innerHeight;
    cam.setViewOffset(
      innerWidth,
      innerHeight,
      -innerHeight * 0.033,
      innerHeight * 0.062,
      innerWidth,
      innerHeight,
    );
    render.setPixelRatio(quality);
    render.setSize(innerWidth, innerHeight);
    if (!manual) show(current, false);
    else draw();
  }
  controls.addEventListener("change", () => {
    if (manual) moving();
    queue();
  });
  controls.addEventListener("start", () => {
    cancelAnimationFrame(raf);
    manual = true;
  });
  window.addEventListener("resize", resize);
  resize();
  return {
    show,
    zoom(n: number) {
      manual = true;
      const v = controls.target.clone();
      move(v, cam.position.clone().sub(v).multiplyScalar(n).add(v));
    },
    glass(on: boolean) {
      glass.visible = on;
      draw();
    },
    save() {
      if (render.getPixelRatio() !== quality || pending) {
        render.setPixelRatio(quality);
        draw();
      }
      const a = document.createElement("a");
      a.download = "Office.png";
      const img = document.createElement("canvas");
      img.width = canvas.width;
      img.height = canvas.height;
      const ctx = img.getContext("2d")!;
      ctx.fillStyle = "#f3f3f5";
      ctx.fillRect(0, 0, img.width, img.height);
      ctx.drawImage(canvas, 0, 0);
      a.href = img.toDataURL();
      a.click();
    },
    dispose() {
      clearTimeout(timer);
      cancelAnimationFrame(pending);
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      controls.dispose();
      scene.traverse((o) => {
        if (o instanceof T.Mesh) {
          o.geometry.dispose();
          o.material.map?.dispose();
          o.material.dispose();
          if (o instanceof T.InstancedMesh) o.dispose();
        }
      });
      volume.dispose();
      sun.shadow.dispose();
      render.dispose();
    },
  };
}

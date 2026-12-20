import * as T from "three";
import { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js";
export function kit(scene: T.Scene) {
  let seed = 46;
  const rand = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  function tex(kind: string) {
    const c = document.createElement("canvas");
    c.width = c.height = 1024;
    const g = c.getContext("2d")!;
    g.fillStyle = kind === "wood" ? "#9a7860" : "#f7efe9";
    g.fillRect(0, 0, 1024, 1024);
    if (kind === "wood")
      for (let i = 0; i < 16000; i++) {
        g.fillStyle = rand() < 0.52 ? "#39180419" : "#ffdfae1f";
        g.fillRect(
          rand() * 1160 - 140,
          rand() * 1024,
          rand() * 330,
          rand() * 2,
        );
      }
    if (kind === "stone") {
      // Four large-format polished tiles with soft tonal variation, veining and hairline joints
      const tones = ["#f3eee8", "#eee8e1", "#f0ebe4", "#ece6de"];
      for (let i = 0; i < 2; i++)
        for (let j = 0; j < 2; j++) {
          g.fillStyle = tones[i * 2 + j];
          g.fillRect(i * 512, j * 512, 512, 512);
        }
      for (let i = 0; i < 70; i++) {
        let x = rand() * 1024,
          y = rand() * 1024,
          r = 110 + rand() * 230,
          dark = rand() < 0.5,
          gr = g.createRadialGradient(x, y, 0, x, y, r);
        gr.addColorStop(0, dark ? "#b8a79114" : "#ffffff26");
        gr.addColorStop(1, dark ? "#b8a79100" : "#ffffff00");
        g.fillStyle = gr;
        g.beginPath();
        g.arc(x, y, r, 0, Math.PI * 2);
        g.fill();
      }
      for (let i = 0; i < 22; i++) {
        let x = rand() * 1024,
          y = rand() * 1024,
          a = rand() * Math.PI * 2;
        g.beginPath();
        g.moveTo(x, y);
        for (let j = 0; j < 30; j++) {
          a += Math.sin(j * 0.55 + i) * 0.42 + (rand() - 0.5) * 0.3;
          x += Math.cos(a) * (13 + rand() * 15);
          y += Math.sin(a) * (13 + rand() * 15);
          g.lineTo(x, y);
        }
        g.strokeStyle = rand() < 0.5 ? "#a8958012" : "#ffffff2b";
        g.lineWidth = 0.6 + rand() * 1.5;
        g.stroke();
      }
      g.strokeStyle = "#c8beb1";
      g.lineWidth = 2;
      for (let k of [0, 512, 1023]) {
        g.beginPath();
        g.moveTo(k, 0);
        g.lineTo(k, 1024);
        g.stroke();
        g.beginPath();
        g.moveTo(0, k);
        g.lineTo(1024, k);
        g.stroke();
      }
    }
    if (kind === "art" || kind === "rug") {
      for (let i = 0; i < 6; i++) {
        g.fillStyle = [
          "#ded4c2",
          "#ccaa81",
          "#9c958a",
          "#7d7972",
          "#524e4a",
          "#2e3032",
        ][i];
        g.beginPath();
        g.moveTo(0, 1050);
        for (let j = 0; j <= 12; j++)
          g.lineTo(
            j * 86,
            150 + i * 129 + rand() * 290 + 120 * Math.cos(j + i),
          );
        g.lineTo(1024, 1050);
        g.fill();
      }
    }
    for (let i = 0; i < 130000; i++) {
      g.fillStyle = rand() < 0.5 ? "#12060010" : "#ffffff16";
      g.fillRect(rand() * 1024, rand() * 1024, 2, 2);
    }
    const t = new T.CanvasTexture(c);
    t.colorSpace = T.SRGBColorSpace;
    t.wrapS = t.wrapT = T.RepeatWrapping;
    t.anisotropy = 1;
    return t;
  }
  const maps: Record<string, T.Texture> = {
    wood: tex("wood"),
    stone: tex("stone"),
    art: tex("art"),
    rug: tex("rug"),
  };
  maps.stone.repeat.set(11.7, 10);
  maps.rug.repeat.set(2, 3);
  maps.rug.wrapT = T.MirroredRepeatWrapping;
  const geo: Record<string, T.BufferGeometry> = {
    box: new T.BoxGeometry(),
    soft: new RoundedBoxGeometry(1, 1, 1, 1, 0.155),
    edge: new RoundedBoxGeometry(1, 1, 1, 1, 0.035),
    round: new T.CylinderGeometry(0.5, 0.5, 1, 20),
    ball: new T.SphereGeometry(0.5, 8, 6),
    pot: new T.CylinderGeometry(0.5, 0.38, 1, 20),
  };
  const groups = new Map<string, { m: T.Matrix4; c: T.Color }[]>(),
    glass = new T.Group();
  scene.add(glass);
  // World-space ambient contact and warm indirect illumination volume
  const W = 352,
    D = 304,
    H = 48,
    data = new Uint8Array(W * H * D * 2);
  const volume = new T.Data3DTexture(data, W, H, D);
  volume.format = T.RGFormat;
  volume.minFilter = volume.magFilter = T.LinearFilter;
  volume.needsUpdate = true;
  function field(
    x: number,
    y: number,
    z: number,
    w: number,
    h: number,
    d: number,
    strength: number,
    light = false,
  ) {
    const r = light
        ? 1.32
        : Math.min(0.68, 0.16 + Math.min(w + h, d + h, w + d) * 0.2),
      a = (x + 15) * 11,
      b = (y + 0.4) * 11,
      c = (z + 13) * 11;
    w *= 5.5;
    h *= 5.5;
    d *= 5.5;
    const R = r * 11;
    for (
      let k = Math.max(0, Math.floor(c - d - R));
      k < Math.min(D, c + d + R);
      k++
    )
      for (
        let j = Math.max(0, Math.floor(b - h - R));
        j < Math.min(H, b + h + R);
        j++
      )
        for (
          let i = Math.max(0, Math.floor(a - w - R));
          i < Math.min(W, a + w + R);
          i++
        ) {
          const f =
            1 -
            Math.sqrt(
              Math.max(0, Math.abs(i - a) - w) ** 2 +
                Math.max(0, Math.abs(j - b) - h) ** 2 +
                Math.max(0, Math.abs(k - c) - d) ** 2,
            ) /
              R;
          if (f > 0) {
            const n = 2 * ((k * H + j) * W + i) + Number(light);
            data[n] = Math.min(255, data[n] + strength * f * f);
          }
        }
  }
  function contact(x: number, z: number, w: number, d: number, p = 145) {
    field(x, 0.105, z, w, 0.1, d, p * 1.4);
  }
  function glow(x: number, y: number, z: number, w = 0.3) {
    field(x, y, z, w, 0.02, 0.05, 158, true);
  }
  function box(
    x: number,
    y: number,
    z: number,
    w: number,
    h: number,
    d: number,
    col: string,
    rot = 0,
    shape = "box",
    tilt = 0,
    roll = 0,
  ) {
    const key =
      shape +
      ":" +
      (maps[col]
        ? col
        : ["glass", "frost", "lit"].includes(col)
          ? col
          : "base");
    if (!groups.has(key)) groups.set(key, []);
    const m = new T.Matrix4().compose(
      new T.Vector3(x, y, z),
      new T.Quaternion().setFromEuler(new T.Euler(tilt, rot, roll, "YXZ")),
      new T.Vector3(w, h, d),
    );
    groups
      .get(key)!
      .push({
        m,
        c: new T.Color(
          maps[col] || key.split(":")[1] !== "base" ? "white" : col,
        ),
      });
    if (
      y > 0 &&
      w * h * d > 0.015 &&
      col !== "glass" &&
      col !== "frost" &&
      Math.abs(Math.sin(rot * 2)) < 0.2
    ) {
      if (Math.abs(Math.sin(rot)) > 0.5) [w, d] = [d, w];
      field(x, y, z, w, h, d, Math.min(125, 40 + w * h * d * 65));
    }
  }
  function finish() {
    for (const [key, list] of groups) {
      const [s, k] = key.split(":");
      const clear = k === "glass" || k === "frost";
      const mat =
        k === "lit"
          ? new T.MeshBasicMaterial({ color: "#fff5d6" })
          : new T.MeshLambertMaterial({
              map: maps[k] || null,
              transparent: clear,
              opacity: k === "glass" ? 0.23 : clear ? 0.46 : 1,
              color: k === "glass" ? "#9bb1bb" : "white",
              depthWrite: !clear,
            });
      if (!clear && k !== "lit")
        mat.onBeforeCompile = (shader) => {
          shader.uniforms.volume = { value: volume };
          shader.vertexShader =
            "varying vec3 wp;\n" +
            shader.vertexShader.replace(
              "#include <project_vertex>",
              "#include <project_vertex>\n wp=(modelMatrix*instanceMatrix*vec4(transformed,1.)).xyz;",
            );
          shader.fragmentShader =
            "uniform highp sampler3D volume; varying vec3 wp;\n" +
            shader.fragmentShader.replace(
              "#include <opaque_fragment>",
              `vec3 wn=inverseTransformDirection(normal,viewMatrix);vec2 a=texture(volume,((wp+wn*.145+vec3(15.,.4,13.))*11.+.5)/vec3(352.,48.,304.)).rg;
 outgoingLight*=1.-a.r*.78; outgoingLight+=a.g*vec3(1.,.52,.20)*(.32+diffuseColor.rgb*1.34);
 #include <opaque_fragment>`,
            );
        };
      const batch = new T.InstancedMesh(geo[s], mat, list.length);
      list.forEach(({ m, c }, i) => {
        batch.setMatrixAt(i, m);
        batch.setColorAt(i, c);
      });
      batch.receiveShadow = batch.castShadow = !clear && k !== "lit";
      (clear ? glass : scene).add(batch);
    }
  }
  return { box, glow, glass, finish, rand, volume, contact };
}

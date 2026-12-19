import type { kit } from "./model";
export const wood = "wood",
  black = "#29282a",
  metal = "#737275",
  cream = "#e8d9c8",
  white = "#fffdf9",
  P = Math.PI,
  Q = P / 2;
export function furniture({
  box: b,
  rand,
  glow,
  contact,
}: ReturnType<typeof kit>) {
  function local(X: number, Z: number, a = 0) {
    return (
      x: number,
      y: number,
      z: number,
      w: number,
      h: number,
      d: number,
      c: string,
      r = 0,
      s = "box",
      t = 0,
      l = 0,
    ) =>
      b(
        X + x * Math.cos(a) + z * Math.sin(a),
        y,
        Z + z * Math.cos(a) - x * Math.sin(a),
        w,
        h,
        d,
        c,
        a + r,
        s,
        t,
        l,
      );
  }
  function plant(x: number, z: number, S = 1, y = 0) {
    if (!y) contact(x, z, 0.31 * S, 0.31 * S, 145);
    const p = (
      u: number,
      v: number,
      w: number,
      A: number,
      B: number,
      C: number,
      c: string,
      a = 0,
      s = "round",
      t = 0,
    ) => b(x + S * u, y + S * v, z + S * w, A * S, B * S, C * S, c, a, s, t);
    p(0, 0.3, 0, 0.55, 0.6, 0.55, y ? "#837969" : "#cec6ba", 0, "pot");
    p(0, 0.606, 0, 0.49, 0.02, 0.49, "#3c281c");
    p(0, 1, 0, 0.055, 0.86, 0.055, "#58462a");
    for (let i = 0; i < (S > 0.45 ? 31 : 14); i++) {
      const a = i * 2.4,
        h = 1 + i * 0.026,
        r = 0.32 - i * 0.006,
        shade = ["#435931", "#788438", "#344825", "#61752f", "#93a14f"][i % 5];
      p(
        Math.sin(a) * r,
        h,
        Math.cos(a) * r,
        0.145 + rand() * 0.115,
        0.78 + rand() * 0.37,
        0.066,
        shade,
        a,
        "ball",
        1.35 - i * 0.033 + rand() * 0.44,
      );
      if (i < 12)
        p(
          0.13 * Math.sin(a),
          0.89,
          0.13 * Math.cos(a),
          0.018,
          0.6,
          0.018,
          "#536033",
          a,
          "round",
          0.5,
        );
    }
  }
  function chair(X: number, Z: number, a: number) {
    const f = local(X, Z, a);
    contact(X, Z, 0.38, 0.38, 140);
    f(0, 0.47, 0, 0.56, 0.12, 0.54, black, 0, "soft");
    f(0, 0.82, -0.26, 0.54, 0.65, 0.106, "#38373a", 0, "soft", -0.14);
    f(0, 0.82, -0.32, 0.44, 0.54, 0.055, black, 0, "soft", -0.14);
    f(0, 0.25, 0, 0.076, 0.37, 0.076, metal, 0, "round");
    for (let j = 0; j < 5; j++) {
      const r = j * P * 0.4,
        s = Math.sin(r),
        c = Math.cos(r);
      f(s * 0.16, 0.13, c * 0.16, 0.043, 0.04, 0.34, black, r, "box", 0.16);
      f(s * 0.32, 0.055, c * 0.32, 0.085, 0.11, 0.11, black, r, "ball");
    }
    for (const i of [-1, 1]) {
      f(0.29 * i, 0.58, 0, 0.03, 0.22, 0.045, metal);
      f(0.29 * i, 0.69, 0, 0.064, 0.045, 0.31, black, 0, "soft");
    }
  }
  function sofa(X: number, Z: number, a: number, n = 3, col = cream) {
    const f = local(X, Z, a),
      w = n * 0.83;
    contact(
      X,
      Z,
      Math.abs(Math.sin(a)) > 0.5 ? 0.73 : w,
      Math.abs(Math.sin(a)) > 0.5 ? w : 0.73,
      155,
    );
    f(0, 0.225, 0, w + 0.26, 0.23, 0.93, col, 0, "edge");
    for (const i of [-1, 1]) {
      f(i * (w / 2 + 0.08), 0.46, 0, 0.16, 0.47, 0.94, col, 0, "soft");
      for (const j of [-1, 1])
        f(i * w * 0.48, 0.07, j * 0.36, 0.055, 0.14, 0.055, black);
      if (n > 1)
        f(
          i * (w / 2 - 0.23),
          0.715,
          0.02,
          0.43,
          0.44,
          0.19,
          i === 1 ? "#b3997c" : white,
          i * 0.4,
          "soft",
          -0.24,
          i * 0.24,
        );
    }
    for (let i = 0; i < n; i++) {
      let x = 0.83 * (i - (n - 1) / 2);
      f(x, 0.415, 0.106, 0.824, 0.19, 0.74, col, 0, "soft");
      f(x, 0.66, -0.327, 0.82, 0.68, 0.27, col, 0, "soft", -0.16);
    }
  }
  function desk(
    x: number,
    z: number,
    w: number,
    d: number,
    y = 0.76,
    c = wood,
    a = 0,
  ) {
    const f = local(x, z, a);
    contact(x, z, a ? d : w, a ? w : d, 66);
    f(0, y - 0.04, 0, w, 0.08, d, c, 0, "edge");
    for (let i of [-1, 1])
      for (let j of [-1, 1])
        f(
          (w / 2 - 0.1) * i,
          (y - 0.08) / 2,
          (d / 2 - 0.1) * j,
          0.052,
          y - 0.08,
          0.052,
          black,
        );
  }
  function pc(x: number, z: number, a: number) {
    const f = local(x, z, a);
    f(0, 1.145, 0.17, 0.65, 0.382, 0.045, "#949598", 0, "edge");
    f(0, 1.15, 0.145, 0.627, 0.346, 0.009, "#24272a");
    f(0, 0.928, 0.21, 0.077, 0.31, 0.052, metal);
    f(0, 0.775, 0.164, 0.27, 0.025, 0.2, metal);
    f(0, 0.778, -0.155, 0.42, 0.026, 0.155, "#595a5c", 0, "edge");
    for (let i = 0; i < 4; i++)
      f(0, 0.793, -0.21 + i * 0.036, 0.39, 0.005, 0.006, "#979899");
    f(0.304, 0.784, -0.166, 0.07, 0.048, 0.124, black, 0, "ball");
  }
  function shelf(X: number, Z: number, n: number) {
    const w = n * 0.84,
      f = local(X, Z);
    f(0, 1.25, -0.2, w, 2.5, 0.05, wood);
    f(0, 0.35, 0, w, 0.7, 0.45, wood);
    for (let j = 0; j <= n; j++)
      f(j * 0.84 - w / 2, 1.25, 0, 0.04, 2.5, 0.46, wood);
    for (let r = 0; r <= 4; r++) {
      let y = 0.7 + r * 0.45;
      f(0, y, 0, w + 0.04, 0.042, 0.46, wood);
      if (!r) continue;
      f(0, y - 0.025, 0.15, w, 0.012, 0.02, "lit");
      if (r % 2 === 0) glow(X, y - 0.12, Z + 0.14, w * 0.82);
      for (let j = 0; j < n; j++) {
        const k = Math.floor(rand() * 6) + 3;
        for (let i = 0; i < k; i++) {
          let h = 0.22 + rand() * 0.15;
          f(
            j * 0.84 - w / 2 + 0.1 + i * 0.079,
            y - 0.428 + h / 2,
            0,
            0.072,
            h,
            0.25,
            [cream, black, white, "#7a5d4a", "#ac9a7e"][Math.floor(rand() * 5)],
            0,
            "edge",
          );
        }
      }
    }
  }
  function wall(x: number, z: number, w: number, a = 0, c = "#e5d9ce") {
    const f = local(x, z, a);
    f(0, 1.57, 0, w, 3.14, 0.2, c);
    f(0, 3.17, 0, w + 0.004, 0.06, 0.205, "#47464a");
    f(0, 0.06, 0.105, w, 0.12, 0.02, "#82756c");
  }
  function pane(
    x: number,
    z: number,
    w: number,
    a = 0,
    frost = false,
    h = 2.85,
  ) {
    const f = local(x, z, a),
      n = Math.ceil(w / 1.65);
    f(0, h / 2, 0, w, h, 0.018, "glass");
    for (let j = 0; j <= n; j++)
      f((j * w) / n - w / 2, h / 2, 0, 0.042, h, 0.052, metal);
    for (let y of [0.045, h - 0.03]) f(0, y, 0, w, 0.064, 0.066, metal);
    if (frost)
      for (let j = 0; j < 13; j++)
        f(0, 0.73 + j * 0.065, 0.014, w, 0.033, 0.004, "frost");
  }
  function art(x: number, z: number, w: number, a = 0, y = 1.97) {
    const f = local(x, z, a);
    f(0, y, 0, w, w * 0.4, 0.06, black);
    f(0, y, 0.033, w - 0.065, w * 0.4 - 0.066, 0.015, "art");
  }
  function lamp(x: number, z: number, y = 2.78, w = 0.8) {
    b(x, y, z, w, 0.04, 0.09, "lit");
    glow(x, y - 0.2, z + 0.15, w);
  }
  return { chair, sofa, desk, pc, plant, wall, pane, art, lamp, shelf, local };
}

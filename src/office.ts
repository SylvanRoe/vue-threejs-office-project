import * as T from "three";
import { kit } from "./model";
import { furniture, wood, black, white, metal, cream, P, Q } from "./furniture";
export function office(scene: T.Scene) {
  const k = kit(scene),
    { box: b, glow, rand } = k,
    { chair, sofa, desk, pc, plant, wall, pane, art, lamp, shelf, local } =
      furniture(k);
  const sides = [-1, 1],
    tan = "#c47b46",
    frame = "#3d3c40",
    leafCol = "#d8cec2";
  b(0, -0.17, 0, 28.25, 0.3, 24.25, "#696464");
  b(0, -0.021, 0, 28.12, 0.042, 24.1, "stone");
  wall(0, -12, 28.2);
  pane(-14, 0, 24, Q);
  pane(14, -7.775, 8.45, Q);
  pane(14, 8.165, 7.67, Q);
  // Viewing balcony: the east facade opens up here and becomes a glass balustrade
  pane(14, 0.39, 7.88, Q, false, 1.08);
  for (let s of sides)
    for (let z of [-12, -4, 4, 12])
      b(s * 14, 1.6, z, 0.34, 3.2, 0.38, "#59585b");
  pane(-8, 12, 12, 0, false, 1.6);
  pane(7, 12, 14, 0, false, 1.6);
  for (let x of [-8, -2, 0, 6, 10]) b(x, 0.84, 12, 0.25, 1.68, 0.24, metal);
  function cabinet(x: number, z: number, n: number, y = 0.85, c = wood) {
    for (let i = 0; i < n; i++)
      b(x + (i - (n - 1) * 0.5) * 0.7, y / 2, z, 0.69, y, 0.6, c);
    b(x, y + 0.025, z, n * 0.7, 0.05, 0.615, c);
  }
  // Executive suite and private rest area
  wall(-7.1, -7.15, 9.7, Q);
  // Rest room partition with a 0.95 m doorway shifted clear of the bookshelf
  wall(-11.625, -8.45, 4.75, 0, wood);
  wall(-7.7, -8.45, 1.2, 0, wood);
  pane(-11.2, -2.3, 5.6, 0, true);
  // Suite entrance: an aluminium-framed glass door that continues the glazed partition system.
  // Same satin-grey frame, same clear glass with horizontal frosted banding, matching rails and a slim pull handle.
  for (let s of sides) b(-7.8 + s * 0.6, 1.425, -2.3, 0.05, 2.85, 0.06, metal);
  b(-7.8, 2.2, -2.3, 1.25, 0.07, 0.066, metal);
  b(-7.8, 2.82, -2.3, 1.25, 0.064, 0.066, metal);
  b(-7.8, 2.512, -2.3, 1.15, 0.553, 0.018, "glass");
  b(-7.8, 0.005, -2.3, 1.15, 0.01, 0.08, "#6c6b6f");
  // Leaf: slim grey stiles and rails around glass with the partition's frosted banding
  for (let s of sides) b(-7.8 + s * 0.54, 1.085, -2.3, 0.05, 2.13, 0.05, metal);
  b(-7.8, 2.115, -2.3, 1.13, 0.07, 0.05, metal);
  b(-7.8, 0.07, -2.3, 1.13, 0.1, 0.05, metal);
  b(-7.8, 1.1, -2.3, 1.03, 1.96, 0.018, "glass");
  for (let j = 0; j < 13; j++)
    for (let s of sides)
      b(-7.8, 0.73 + j * 0.065, -2.3 + s * 0.012, 1.03, 0.033, 0.004, "frost");
  // Slim vertical pull handle on both faces of the latch stile
  for (let s of sides) {
    b(-7.32, 1.05, -2.3 + s * 0.075, 0.035, 1.1, 0.035, metal, 0, "round");
    for (let y of [0.6, 1.5])
      b(-7.32, y, -2.3 + s * 0.045, 0.026, 0.026, 0.075, metal, 0, "round");
  }
  b(-7.86, 0.013, -3.1, 0.92, 0.026, 1.4, "#8e8377");
  // Entry console: stone top on a slim charcoal base, with a plant and tray
  b(-7.44, 0.41, -4.5, 0.32, 0.74, 1.3, frame, 0, "edge");
  b(-7.44, 0.805, -4.5, 0.36, 0.05, 1.36, "#d6ccc0", 0, "edge");
  plant(-7.44, -4.85, 0.16, 0.83);
  b(-7.44, 0.855, -4.16, 0.2, 0.05, 0.3, "#2f2f31", 0, "edge");
  // Desk zone
  shelf(-11.42, -8.11, 5);
  plant(-13.33, -7.24, 0.87);
  desk(-10.84, -6.12, 3.2, 1.24);
  b(-10.84, 0.36, -5.59, 3.01, 0.59, 0.095, wood);
  cabinet(-11.96, -6.15, 1, 0.65);
  chair(-10.9, -7.16, 0.1);
  pc(-10.8, -6.17, 0);
  plant(-9.6, -5.88, 0.21, 0.76);
  // Rest corner: rug, three-seat sofa against the glass, coffee table, corner plant
  b(-11.85, 0.014, -3.95, 3.3, 0.028, 2.6, "rug");
  sofa(-11.95, -2.95, P);
  desk(-11.95, -4.32, 1.7, 0.7, 0.41);
  plant(-11.95, -4.32, 0.2, 0.41);
  plant(-13.52, -3.75, 0.85);
  // Rest room: framed door matching the interior doors, single bed with two nightstands, bench, rug, reading corner
  closedDoor(-8.775, -8.45, 0.95, 0, leafCol, wood);
  b(-12.05, 0.29, -10.72, 1.25, 0.58, 2.05, cream, 0, "soft");
  b(-12.05, 0.59, -11.78, 1.34, 1.18, 0.17, "#987d67", 0, "edge");
  b(-12.05, 0.616, -10.33, 1.32, 0.14, 1.36, "#b7a496", 0, "soft");
  b(-12.05, 0.716, -11.32, 0.86, 0.22, 0.53, white, 0, "soft");
  b(-12.05, 0.7, -9.95, 1.34, 0.04, 0.46, "#8a94a0", 0, "soft");
  cabinet(-13.05, -11.45, 1, 0.48);
  lamp(-13.05, -11.72, 1.28, 0.42);
  cabinet(-11.05, -11.45, 1, 0.48);
  lamp(-11.05, -11.72, 1.28, 0.42);
  b(-12.05, 0.23, -9.3, 1.0, 0.46, 0.44, "#8a7a6c", 0, "soft");
  b(-12.0, 0.014, -9.9, 3.1, 0.028, 2.5, "rug");
  plant(-13.6, -10.55, 0.85);
  cabinet(-8.39, -11.5, 2, 1.9, wood);
  plant(-9.55, -11.45, 0.55);
  sofa(-7.72, -9.9, -Q, 1, "#547792");
  b(-8.5, 0.52, -10.82, 0.46, 0.04, 0.46, wood, 0, "round");
  b(-8.5, 0.26, -10.82, 0.06, 0.52, 0.06, black, 0, "round");
  b(-7.7, 0.02, -10.95, 0.3, 0.04, 0.3, black, 0, "round");
  b(-7.7, 0.85, -10.95, 0.045, 1.7, 0.045, black, 0, "round");
  b(-7.7, 1.75, -10.95, 0.36, 0.3, 0.36, "lit", 0, "round");
  glow(-7.7, 1.75, -10.95, 0.3);
  // Boardroom
  wall(5, -8.8, 6.4, Q);
  pane(-5.85, -5.6, 2.5, 0, true);
  pane(0.9, -5.6, 8.2, 0, true);
  cabinet(-1, -11.49, 14);
  art(-1, -11.84, 4.1);
  lamp(-1, -11.8, 2.96, 2.2);
  for (let x of [-5, 3]) {
    lamp(x, -11.83);
    plant(x, -11.45, 0.33, 0.9);
    plant(x + 0.38, -11.42, 0.21, 0.9);
  }
  desk(-1, -8.55, 9.1, 2.05);
  b(-1, 0.768, -8.55, 6.36, 0.015, 0.35, cream);
  for (let x of [-4, -1, 2]) b(x, 0.37, -8.55, 0.4, 0.73, 1.42, wood);
  // 11 seats: the executive chair on the left, five evenly spaced chairs along each long side
  for (let i = 0; i < 5; i++) {
    let x = -3.4 + i * 1.2;
    chair(x, -9.94, 0);
    chair(x, -7.15, P);
  }
  for (let i = 0; i < 6; i++) plant(-4 + i * 1.2, -8.55, 0.19, 0.78);
  chair(-5.98, -8.55, Q);
  for (let s of sides) plant(-1 + s * 5.4, -11.19, 0.92);
  art(-6.94, -8.67, 3, Q);
  // Wall-mounted TV and soundbar on the east wall of the boardroom
  b(4.855, 1.72, -8.55, 0.07, 1.08, 1.9, black, 0, "edge");
  b(4.812, 1.72, -8.55, 0.02, 0.99, 1.81, "#171a1f");
  b(4.85, 1.1, -8.55, 0.08, 0.08, 1.3, "#2a2b2e", 0, "edge");
  // Kitchen island and cafe tables
  cabinet(9.25, -11.48, 8);
  b(9.25, 0.914, -11.47, 5.69, 0.067, 0.69, black);
  for (let i = 0; i < 8; i++)
    b(6.8 + 0.7 * i, 2.18, -11.64, 0.69, 0.78, 0.52, white);
  lamp(9.25, -11.44, 1.76, 5.31);
  b(12.7, 1.14, -11.37, 1, 2.28, 0.92, "#56565a", 0, "edge");
  for (let i of sides)
    b(12.7 + 0.07 * i, 1.38, -10.895, 0.036, 0.63, 0.043, black);
  b(8, 0.952, -11.45, 0.78, 0.01, 0.45, metal);
  b(8, 1.12, -11.66, 0.038, 0.35, 0.038, metal);
  b(8, 1.29, -11.54, 0.038, 0.04, 0.27, metal);
  b(11, 1.195, -11.44, 0.48, 0.5, 0.41, black, 0, "edge");
  b(11, 1.26, -11.22, 0.33, 0.17, 0.042, metal);
  cabinet(9.49, -9.28, 6, 1);
  b(9.49, 1.08, -9.18, 4.5, 0.105, 1, white, 0, "edge");
  plant(7.75, -9.15, 0.23, 1.14);
  plant(5.82, -11, 0.96);
  plant(13.32, -8.92, 1);
  for (let x of [8, 9, 10]) {
    b(x, 0.78, -8.35, 0.53, 0.13, 0.53, "#647454", 0, "round");
    b(x, 0.37, -8.35, 0.069, 0.74, 0.069, black);
    b(x, 0.038, -8.35, 0.46, 0.076, 0.46, black, 0, "round");
  }
  for (let x of [8, 11.56]) {
    desk(x, -6.16, 1.31, 1.27);
    plant(x, -6.16, 0.24, 0.76);
    for (let i = 0; i < 4; i++) {
      let a = i * Q,
        f = local(x - 0.95 * Math.sin(a), -6.16 - 0.95 * Math.cos(a), a);
      f(0, 0.46, 0, 0.55, 0.1, 0.55, tan, 0, "soft");
      f(0, 0.715, -0.249, 0.54, 0.49, 0.09, tan, 0, "soft", -0.12);
      for (let s of sides)
        for (let t of sides)
          f(s * 0.2, 0.21, t * 0.2, 0.035, 0.42, 0.035, black);
    }
  }
  // Two double-sided workstation runs: 4 columns x 3 rows = 12 desks
  for (let x of [-3.6, 1.45]) {
    for (let j = 0; j < 3; j++) {
      let z = -3.37 + j * 1.49;
      desk(x, z, 1.88, 1.48, 0.76, white);
      b(x, 0.973, z, 0.047, 0.43, 1.46, wood);
      for (let s of sides) {
        chair(x + s * 1.36, z + rand() * 0.14, -s * Q + rand() * 0.18 - 0.09);
        pc(x + s * 0.44, z, -s * Q);
        plant(x + s * 0.2, z + 0.55, 0.17, 0.76);
      }
    }
  }
  for (let z of [-1.42, 2.73]) plant(-13.08, z, 1.1);
  cabinet(-10.75, -1.78, 6, 0.72);
  for (let j = 0; j < 8; j++)
    plant(-12.54 + j * 0.51, -1.77, 0.42 + rand() * 0.18, 0.77);
  // Leisure lounge with a small viewing balcony behind its east glass wall
  wall(9.96, -3.55, 6.06);
  wall(13.495, -3.55, 1.01);
  pane(5, -0.58, 5.94, Q, true);
  // East glass wall with a sliding door opening onto the balcony (z -1.95..-0.80)
  pane(12.95, -2.75, 1.6, Q);
  pane(12.95, 1.715, 5.03, Q);
  b(12.95, 2.6, -1.375, 0.018, 0.5, 1.15, "glass");
  b(12.95, 2.35, -1.375, 0.06, 0.06, 1.15, metal);
  // Sliding leaf parked open over the north light, plus its top track
  b(12.87, 1.16, -2.52, 0.02, 2.28, 1.13, "glass");
  for (let s of sides) b(12.87, 1.16, -2.52 + s * 0.565, 0.05, 2.34, 0.045, metal);
  for (let y of [0.03, 2.31]) b(12.87, y, -2.52, 0.05, 0.05, 1.13, metal);
  b(12.84, 1.05, -2.02, 0.035, 0.34, 0.045, black, 0, "round");
  b(12.87, 2.37, -1.965, 0.075, 0.05, 2.37, metal);
  // Balcony plants and a viewing ledge with two stools (same stone floor as the interior)
  plant(13.45, -3.1, 0.62);
  plant(13.45, 3.85, 0.62);
  b(13.77, 1.0, 0.35, 0.3, 0.045, 2.1, wood, 0, "edge");
  for (let z of [-0.55, 1.25]) b(13.66, 0.5, z, 0.05, 0.98, 0.05, black);
  for (let z of [-0.2, 0.9]) {
    b(13.3, 0.66, z, 0.34, 0.07, 0.34, "#647454", 0, "round");
    b(13.3, 0.33, z, 0.055, 0.66, 0.055, black, 0, "round");
    b(13.3, 0.03, z, 0.28, 0.05, 0.28, black, 0, "round");
  }
  art(9.01, -3.39, 2.93);
  lamp(9, -3.39);
  shelf(11.76, -3.18, 2);
  plant(5.72, -2.9, 0.93);
  plant(11.01, 3.48, 0.85);
  b(8.94, 0.017, 0.5, 5.4, 0.032, 4.52, "rug");
  sofa(8.96, -1.57, 0, 3, "#8d8179");
  for (let s of sides) {
    sofa(6.98, 0.68 + s * 1.02, Q + s * 0.25, 1, "#547792");
    sofa(10.93, 0.68 + s * 1.02, -Q - s * 0.25, 1, tan);
  }
  desk(8.95, 0.52, 2.06, 0.99, 0.43, wood, Q);
  plant(8.95, 0.52, 0.28, 0.43);
  // VIP lounge: wood feature wall, area rug over the continuous stone floor
  wall(-13.91, 8, 8, Q, wood);
  b(-11.05, 0.017, 8, 4.7, 0.032, 5.7, "rug");
  pane(-11.6, 4, 4.8, 0, true);
  pane(-8, 8, 8, Q);
  art(-13.75, 8, 4.44, Q);
  for (let z of [5, 7, 9, 11]) glow(-13.6, 2.83, z, 0.12);
  sofa(-12.92, 8, Q, 5);
  for (let s of sides) {
    sofa(-10.44, 8 + s * 2.28, -Q - s * 0.68, 1, "#494446");
    plant(-13.06, 8 + s * 3.14, 0.96);
  }
  desk(-11.28, 8, 2.62, 0.91, 0.41, wood, Q);
  plant(-11.28, 8, 0.25, 0.41);
  // Lobby
  wall(-4.48, 4.45, 7, 0, wood);
  for (let x of [-6.5, -4.48, -2.46]) lamp(x, 4.62, 2.92, 0.61);
  for (let j = 0; j < 18; j++)
    b(-7.77 + j * 0.067, 1.55, 4.58, 0.037, 3.1, 0.065, "#613e29");
  plant(-7.18, 5.46, 1.04);
  plant(-1.66, 5.28, 1);
  b(-4.46, 0.52, 7.73, 4.64, 1.04, 0.84, white, 0, "edge");
  b(-4.46, 0.13, 7.78, 4.68, 0.26, 0.86, wood);
  b(-5.79, 0.54, 8.2, 1.99, 1.08, 0.138, wood);
  b(-4.5, 1.1, 7.76, 4.72, 0.12, 0.99, white, 0, "edge");
  for (let s of sides) {
    b(-4.46 + s * 2, 0.55, 6.94, 0.64, 1.1, 0.8, white);
    chair(-4.45 + s * 0.74, 6.62, P);
  }
  plant(-2.62, 7.78, 0.24, 1.16);
  for (let x of [-6.61, 3.88]) {
    sofa(x, 11.13, P, 2);
    plant(x + (x < 0 ? 1.5 : -1.5), 11.2, 0.75);
  }
  // Elevator, print room, equipment room, toilet corridor and washrooms
  wall(3, 5.55, 2.6);
  for (let s of sides) {
    wall(3 + s * 1.32, 6.26, 1.5, Q);
    b(3 + s * 0.37, 1.16, 5.71, 0.72, 2.32, 0.1, "#aaa4a0");
    b(3 + s * 0.795, 1.2, 5.77, 0.135, 2.4, 0.18, metal);
  }
  b(3, 2.38, 5.77, 1.72, 0.14, 0.18, metal);
  b(3, 2.7, 5.7, 0.52, 0.22, 0.04, black);
  b(3, 2.7, 5.73, 0.19, 0.04, 0.01, "lit");
  lamp(3, 5.77, 2.97);
  plant(3.95, 7.5, 0.79);
  // Doors share one corporate detail: slim charcoal frame, flush greige leaf, satin lever handles
  function trim(x: number, z: number, gap: number, a = 0, infill = "#e5d9ce") {
    const f = local(x, z, a);
    for (let s of sides)
      f(s * (gap / 2 - 0.03), 1.09, 0, 0.06, 2.18, 0.22, frame);
    f(0, 2.17, 0, gap, 0.06, 0.22, frame);
    f(0, 2.6725, 0, gap, 0.935, 0.2, infill);
    f(0, 3.17, 0, gap + 0.004, 0.06, 0.205, "#47464a");
  }
  function lever(f: ReturnType<typeof local>, x: number, y: number) {
    for (let s of sides) {
      f(x, y, s * 0.038, 0.06, 0.06, 0.022, metal, 0, "ball");
      f(x - 0.06, y, s * 0.062, 0.17, 0.026, 0.026, metal, 0, "round");
    }
  }
  function closedDoor(
    x: number,
    z: number,
    gap: number,
    a = 0,
    c = leafCol,
    infill = "#e5d9ce",
  ) {
    trim(x, z, gap, a, infill);
    const f = local(x, z, a);
    f(0, 1.05, 0, gap - 0.12, 2.1, 0.05, c, 0, "edge");
    // slim vertical reveal strip near the latch edge
    f(
      gap / 2 - 0.105,
      1.05,
      0,
      0.014,
      1.96,
      0.056,
      c === leafCol ? "#b9ad9f" : "#6a6e76",
    );
    lever(f, gap / 2 - 0.19, 1.02);
  }
  function glassDoor(x: number, z: number, gap: number, a = 0) {
    trim(x, z, gap, a);
    const f = local(x, z, a),
      w = gap - 0.1;
    // glass leaf with a frosted privacy band across the middle
    f(0, 1.06, 0, w - 0.14, 2.02, 0.024, "glass");
    for (let s of sides) {
      f(0, 1.14, s * 0.01, w - 0.14, 0.36, 0.008, "frost");
      f(w / 2 - 0.035, 1.04, s * 0.075, 0.03, 1.0, 0.03, metal, 0, "round");
      for (let y of [0.62, 1.46])
        f(w / 2 - 0.035, y, s * 0.04, 0.024, 0.024, 0.07, metal, 0, "round");
    }
    for (let s of sides) f(s * (w / 2 - 0.035), 1.06, 0, 0.07, 2.12, 0.05, frame);
    for (let y of [0.09, 2.06]) f(0, y, 0, w, 0.1, 0.05, frame);
  }
  // Service block north wall: print room door facing the open office (x 6.35..7.30) and toilet corridor entrance (x 11.10..12.05)
  wall(5.285, 4.33, 2.13);
  wall(9.2, 4.33, 3.8);
  wall(13.025, 4.33, 1.95);
  glassDoor(6.825, 4.33, 0.95);
  // Print room between the lift shaft and the equipment room, deepened east to x 7.8
  wall(4.32, 4.92, 1.18, Q);
  wall(4.32, 7.735, 1.45, Q);
  // Partition to the equipment room with a security door reached only from inside the print room
  wall(7.9, 4.86, 1.06, Q);
  wall(7.9, 7.375, 2.17, Q);
  closedDoor(7.9, 5.84, 0.9, Q, "#6f737b");
  // Keypad, card reader and status light on the print-room side of the security door
  b(7.778, 1.36, 5.13, 0.04, 0.2, 0.13, black, 0, "edge");
  b(7.752, 1.41, 5.13, 0.012, 0.05, 0.09, "#a9d3e2");
  b(7.778, 1.13, 5.13, 0.036, 0.12, 0.09, "#2f3033", 0, "edge");
  b(7.754, 1.15, 5.13, 0.012, 0.028, 0.05, "#c9503e");
  // South wall of the service block is now continuous (no doors facing the lobby)
  wall(7.575, 8.46, 6.71);
  // Equipment room: three racks, cabinet, UPS and fire suppression
  for (let z of [4.98, 6.02, 7.1]) {
    b(10, 1.08, z, 1.19, 2.16, 0.98, black, 0, "edge");
    for (let j = 0; j < 13; j++) {
      b(9.39, 0.23 + j * 0.14, z, 0.04, 0.115, 0.96, "#3f3e40");
      b(9.36, 0.23 + j * 0.14, z + 0.33, 0.02, 0.023, 0.046, "lit");
    }
  }
  cabinet(8.56, 4.76, 1, 1.2);
  lamp(8.6, 4.46, 2.78, 0.8);
  lamp(9.3, 5.6, 2.9, 1.5);
  lamp(9.3, 7.7, 2.9, 1.5);
  b(9.55, 0.9, 8.1, 1.0, 1.8, 0.45, "#4a4b4f", 0, "edge");
  b(8.24, 0.62, 8.04, 0.42, 1.24, 0.42, "#b23a30", 0, "round");
  b(8.24, 1.29, 8.04, 0.18, 0.1, 0.18, "#2f3033", 0, "round");
  // Toilet corridor: 1.12 m wide, running south from the lounge to the two washrooms
  wall(10.83, 7.615, 6.57, Q);
  wall(12.15, 4.665, 0.67, Q);
  wall(12.15, 6.725, 1.65, Q);
  wall(12.15, 8.3, 1.5, Q);
  wall(12.15, 10.425, 0.95, Q);
  wall(13.075, 7.55, 1.85);
  wall(12.42, 10.9, 3.18);
  lamp(11.49, 6.0, 2.9, 0.55);
  lamp(11.49, 9.0, 2.9, 0.55);
  plant(11.45, 10.45, 0.55);
  // Corridor entrance door from the lounge, opened flat against the corridor wall
  trim(11.575, 4.33, 0.95);
  b(11.21, 1.05, 4.8, 0.045, 2.1, 0.74, leafCol, 0, "edge");
  b(11.21, 1.02, 5.1, 0.12, 0.035, 0.035, metal, 0, "edge");
  // Washrooms on the right of the corridor, each enclosed with an inward-opening door
  function toilet(z: number, bz: number) {
    b(13.48, 0.45, z, 0.87, 0.9, 1.11, cream, 0, "edge");
    b(13.43, 0.91, z, 0.74, 0.15, 0.84, white, 0, "soft");
    b(13.48, 0.994, z, 0.49, 0.022, 0.57, "#bfb9ae", 0, "ball");
    b(13.78, 1.14, z, 0.04, 0.35, 0.04, metal);
    b(13.65, 1.31, z, 0.3, 0.04, 0.04, metal);
    b(13.39, 0.235, bz, 0.91, 0.47, 0.56, white, 0, "soft");
    b(13.71, 0.53, bz, 0.29, 0.74, 0.58, white, 0, "edge");
  }
  toilet(5.05, 6.5);
  lamp(13.24, 4.66);
  trim(12.15, 5.45, 0.9, Q);
  b(12.63, 1.05, 5.0925, 0.72, 2.1, 0.045, leafCol, 0, "edge");
  b(12.93, 1.02, 5.0925, 0.035, 0.035, 0.12, metal, 0, "edge");
  toilet(8.35, 10.1);
  lamp(13.24, 7.92);
  trim(12.15, 9.5, 0.9, Q);
  b(12.63, 1.05, 9.0925, 0.72, 2.1, 0.045, leafCol, 0, "edge");
  b(12.93, 1.02, 9.0925, 0.035, 0.035, 0.12, metal, 0, "edge");
  // Print room fit-out: copier, west work counter, east finishing bench and paper storage
  b(5.4, 0.52, 4.88, 1.16, 1.04, 0.62, "#dcd9d3", 0, "edge");
  b(5.4, 1.07, 4.88, 1.1, 0.06, 0.58, "#3b3c40", 0, "edge");
  b(5.4, 1.14, 4.9, 0.7, 0.08, 0.44, "#e6e3dd", 0, "edge");
  b(5.4, 0.74, 5.21, 0.9, 0.05, 0.14, "#4a4a4d", 0, "edge");
  b(5.86, 1.12, 5.08, 0.26, 0.03, 0.2, "#2c2d30", 0, "edge");
  for (let y of [0.2, 0.48]) b(5.4, y, 5.2, 0.98, 0.22, 0.03, "#c4c0b8");
  desk(4.74, 6.3, 1.7, 0.6, 0.76, wood, Q);
  for (let y of [0.8, 0.88]) b(4.74, y, 5.78, 0.32, 0.08, 0.44, white);
  b(4.74, 0.88, 6.62, 0.44, 0.24, 0.5, "#3d3e42", 0, "edge");
  b(4.74, 0.78, 6.92, 0.3, 0.04, 0.1, white);
  chair(5.4, 6.35, -Q);
  desk(7.52, 7.3, 1.9, 0.56, 0.76, white, Q);
  for (let z of [6.62, 6.86]) b(7.52, 0.84, z, 0.4, 0.16, 0.2, white, 0, "edge");
  b(7.5, 0.85, 7.35, 0.46, 0.18, 0.34, "#dcd9d3", 0, "edge");
  b(7.5, 0.97, 7.46, 0.5, 0.05, 0.06, "#3b3c40", 0, "edge");
  b(7.5, 0.87, 7.95, 0.44, 0.22, 0.3, "#c9c2b6", 0, "edge");
  cabinet(5.9, 8.05, 3, 1.55, wood);
  plant(7.55, 4.76, 0.28);
  lamp(5.35, 6.2, 2.82, 1.1);
  lamp(6.75, 6.9, 2.82, 1.3);
  k.finish();
  return k;
}

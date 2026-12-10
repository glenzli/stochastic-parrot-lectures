import { Vector3 } from "@glenzli/markdown-book/three";
import {
  bevelBox,
  box,
  connect,
  cylinder,
  disc,
  enamel,
  glazing,
  group,
  rubber,
  steel,
  surface,
} from "./geometry.js";

export const railGauge = 1.435 + 0.075;
export const carLength = 19.8;
export const mainPivots = [-6.25, 6.25];
export const roofHeight = 3.73;
export const wheelRadius = 0.43;

export function carShell(
  parent,
  { length = carLength, color = 0x4a657e, bottom = 1.06 } = {},
) {
  const width = 2.91;
  const top = bottom + 2.67;
  const body = group(parent);
  const metal = surface(0xa5b1b8, { metalness: 0.39, roughness: 0.4 });
  const skin = enamel(0xbec6cc);
  const stripe = enamel(color);
  const dark = surface(0x353e46);
  const glass = glazing();
  const lamp = surface(0xffebb8, {
    emissive: 0xf5cb89,
    emissiveIntensity: 0.24,
  });
  bevelBox(body, skin, length, 2.4, width, 0, bottom + 1.2, 0, 0.128);
  bevelBox(
    body,
    skin,
    length - 0.2,
    0.29,
    width - 0.1,
    0,
    top - 0.145,
    0,
    0.069,
  );
  bevelBox(body, dark, length - 0.46, 0.193, width - 0.12, 0, bottom - 0.09);
  for (const end of [-1, 1]) {
    const x = end * (length / 2 + 0.012);
    bevelBox(body, dark, 0.083, 1.21, width * 0.81, x, bottom + 1.51, 0, 0.016);
    box(
      body,
      glass,
      0.061,
      0.963,
      width * 0.751,
      x + end * 0.04,
      bottom + 1.59,
    );
    for (const z of [-1.01, 1.01]) {
      const light = cylinder(
        body,
        lamp,
        0.083,
        0.032,
        x + end * 0.039,
        bottom + 0.53,
        z,
      );
      light.rotation.z = Math.PI / 2;
    }
    const z = end * (width / 2 + 0.012);
    box(body, stripe, length - 0.295, 0.156, 0.02, 0, bottom + 0.64, z);
    for (const unit of [
      -0.425, -0.28, -0.172, -0.06, 0.061, 0.172, 0.28, 0.425,
    ]) {
      box(
        body,
        dark,
        length * 0.079,
        0.91,
        0.024,
        unit * length,
        bottom + 1.49,
        z,
      );
      box(
        body,
        glass,
        length * 0.072,
        0.819,
        0.026,
        unit * length,
        bottom + 1.495,
        z * 1.013,
      );
    }
    for (const x of [-length * 0.351, length * 0.351]) {
      for (const dx of [-0.658, 0, 0.658]) {
        box(body, metal, 0.02, 1.99, 0.023, x + dx, bottom + 1.055, z);
      }
      box(body, dark, 1.33, 0.075, 0.022, x, bottom + 0.11, z);
    }
  }
  return body;
}

export function steelBogie(
  parent,
  pivot,
  { gauge = railGauge, wheelbase = 2.04 } = {},
) {
  const truck = group(parent, pivot);
  const tire = surface(rubber);
  const metal = surface(steel, { metalness: 0.56, roughness: 0.38 });
  const hub = surface(0x677780, { metalness: 0.43 });
  bevelBox(truck, hub, 2.74, 0.161, 1.65, 0, 0.823);
  cylinder(truck, metal, 0.266, 0.192, 0, 0.94);
  const wheels = [];
  for (const x of [-wheelbase / 2, wheelbase / 2]) {
    disc(truck, metal, 0.069, gauge, x, wheelRadius, 0);
    for (const z of [-gauge / 2, gauge / 2]) {
      const wheel = group(truck, x, wheelRadius, z);
      disc(wheel, tire, wheelRadius, 0.145, 0, 0, 0);
      disc(wheel, metal, 0.345, 0.161, 0, 0, 0);
      disc(wheel, hub, 0.125, 0.175, 0, 0, 0);
      bevelBox(truck, hub, 0.247, 0.29, 0.24, x, 0.6, z * 0.92);
      cylinder(truck, metal, 0.096, 0.214, x, 0.712, z * 0.94);
      wheels.push(wheel);
    }
  }
  return {
    truck,
    roll(distance) {
      for (const wheel of wheels) wheel.rotation.z = -distance / wheelRadius;
    },
  };
}

export function coupler(parent, x, y) {
  const joint = group(parent, x, y, 0);
  const metal = surface(0x4e5c62, { metalness: 0.58, roughness: 0.42 });
  const dark = surface(0x2a3036);
  bevelBox(joint, metal, 0.63, 0.134, 0.148, 0);
  bevelBox(joint, dark, 0.285, 0.181, 0.273, Math.sign(x) * 0.277);
  bevelBox(joint, metal, 0.115, 0.156, 0.215, Math.sign(x) * 0.389, 0, 0.037);
  return joint;
}

export function pantograph(parent, x) {
  const mechanism = group(parent, x);
  const metal = surface(0x697c86, { metalness: 0.56, roughness: 0.35 });
  const insulator = surface(0x6c4a32, { roughness: 0.59 });
  const shoe = surface(0x353a40, { roughness: 0.38 });
  const lower = 0.95;
  const upper = 1.12;
  const baseY = 0.15;
  const topX = -0.04;
  bevelBox(mechanism, metal, 1.56, 0.084, 0.97, 0, 0.07);
  for (const z of [-0.36, 0.36]) {
    cylinder(mechanism, insulator, 0.094, 0.188, -0.345, 0.087, z);
    for (const y of [0.041, 0.091, 0.143])
      cylinder(mechanism, insulator, 0.124, 0.022, -0.345, y, z);
  }
  const baseRod = cylinder(mechanism, metal, 0.064, 0.74, 0, baseY, 0);
  baseRod.rotation.x = Math.PI / 2;
  const upperArms = [];
  const lowerArms = [];
  for (const z of [-0.36, 0.36]) {
    const arm = cylinder(mechanism, metal, 0.044, 1);
    const arm2 = cylinder(mechanism, metal, 0.031, 1);
    lowerArms.push({ arm, z });
    upperArms.push({ arm: arm2, z: z * 0.88 });
  }
  const elbowBar = cylinder(mechanism, metal, 0.052, 0.83);
  elbowBar.rotation.x = Math.PI / 2;
  const head = group(mechanism, topX);
  bevelBox(head, shoe, 0.186, 0.047, 1.71, 0, 0);
  box(head, metal, 0.076, 0.032, 1.46, 0, -0.03);
  const a = new Vector3();
  const b = new Vector3();

  return {
    mechanism,
    pose(angle) {
      const ex = Math.cos(angle) * lower;
      const ey = Math.sin(angle) * lower + baseY;
      const topY = ey + Math.sqrt(upper ** 2 - (ex - topX) ** 2);
      for (const { arm, z } of lowerArms)
        connect(arm, a.set(0, baseY, z), b.set(ex, ey, z));
      for (const { arm, z } of upperArms)
        connect(arm, a.set(ex, ey, z), b.set(topX, topY - 0.031, z));
      elbowBar.position.set(ex, ey, 0);
      head.position.y = topY;
      return topY + 0.024;
    },
  };
}

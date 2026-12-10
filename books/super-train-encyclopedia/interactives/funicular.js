import {
  ExtrudeGeometry,
  Mesh,
  Shape,
  TorusGeometry,
} from "@glenzli/markdown-book/three";
import {
  ballastSurface,
  bevelBox,
  box,
  ground,
  group,
  railStrip,
  steel,
  surface,
  woodSleepers,
} from "./geometry.js";
import { carShell, steelBogie } from "./electric-car.js";
import { mountMechanism } from "./viewport.js";

export function mount(context) {
  return mountMechanism(context, createFunicular);
}

const grade = Math.atan(0.38);
const halfGauge = 0.75;
const merge = 13.8;
const full = 7.2;

function route(x) {
  const r = Math.max(0, Math.min(1, (Math.abs(x) - full) / (merge - full)));
  return 1.93 * (1 - r * r * (3 - 2 * r));
}

function samples(start, end, f) {
  const n = Math.ceil((end - start) * 4);
  return Array.from({ length: n + 1 }, (_, i) =>
    f(start + ((end - start) * i) / n),
  );
}

function railPair(parent, material, start, end, side) {
  for (const offset of [-halfGauge, halfGauge]) {
    railStrip(
      parent,
      material,
      samples(start, end, (x) => [x, side * route(x) + offset]),
    );
  }
}

function createFunicular(scene) {
  ground(scene, -8.1);
  const incline = group(scene);
  incline.rotation.z = grade;
  const earth = surface(0x56605c, { roughness: 0.94 });
  const slate = ballastSurface();
  const timber = woodSleepers();
  const metal = surface(steel, { roughness: 0.36, metalness: 0.56 });
  const cable = surface(0xa28554, { metalness: 0.37, roughness: 0.4 });
  for (let x = -19.9; x <= 19.9; x += 0.58) {
    const width = 2 * route(x) + 2.37;
    box(incline, slate, 0.599, 0.21, width + 0.27, x, -0.27);
    bevelBox(incline, timber, 0.193, 0.124, width, x, -0.143, 0, 0.021);
  }
  const hillside = new Shape();
  const endX = 20 * Math.cos(grade);
  const rise = 20 * Math.sin(grade);
  hillside.moveTo(-endX, -8.1);
  hillside.lineTo(endX, -8.1);
  hillside.lineTo(endX, rise - 0.36);
  hillside.lineTo(-endX, -rise - 0.36);
  hillside.closePath();
  const cutSlope = new Mesh(
    new ExtrudeGeometry(hillside, {
      depth: 6.62,
      bevelEnabled: false,
    }),
    earth,
  );
  cutSlope.position.z = -3.31;
  cutSlope.castShadow = true;
  cutSlope.receiveShadow = true;
  scene.add(cutSlope);
  railPair(incline, metal, -20.1, -merge, 0);
  railPair(incline, metal, merge, 20.1, 0);
  for (const side of [-1, 1]) {
    railPair(incline, metal, -merge, merge, side);
    const rope = group(incline, 0, -0.009);
    railStrip(
      rope,
      cable,
      samples(-19.95, 19.95, (x) => [
        x,
        side * (route(x) + 0.11),
        0.014,
        -0.022,
      ]),
    );
  }
  const sheave = new Mesh(
    new TorusGeometry(0.38, 0.026, 8, 48, Math.PI),
    cable,
  );
  sheave.rotation.set(Math.PI / 2, 0, -Math.PI / 2);
  sheave.position.set(19.98, -0.035, 0);
  incline.add(sheave);
  const bogies = [];
  const cars = [0xab4938, 0x3b6f82].map((paint) => {
    const car = group(incline);
    carShell(car, { length: 9.85, color: paint });
    bogies.push([-3.02, 3.02].map((x) => steelBogie(car, x)));
    bevelBox(car, metal, 0.72, 0.134, 0.221, 3.42, 0.081);
    return car;
  });

  return {
    title: "为什么两辆缆车会在中间会车",
    seconds: 8,
    scale: 0.34,
    views: [
      { name: "整段坡道", target: [0, 0.25, 0], from: [6.5, 27.5, 32] },
      { name: "会车段", target: [0, 0.36, 0], from: [4.25, 23.7, 12.5] },
    ],
    conditions:
      "以等长的对称支路展示缆索连接与会车。两车位移相等、方向相反，会车段轨道简化。",
    draw(p) {
      const first = -14.9 + 29.8 * p;
      for (const [i, car] of cars.entries()) {
        const sign = i === 0 ? 1 : -1;
        const x = first * sign;
        car.position.set(x, 0, route(x) * sign);
        const slope = ((route(x + 0.02) - route(x - 0.02)) * sign) / 0.04;
        car.rotation.y = -Math.atan(slope);
        for (const bogie of bogies[i]) bogie.roll(29.8 * p * sign);
      }
    },
    caption(p) {
      return Math.abs(p - 0.5) < 0.19
        ? "两车在中段分走两条轨道，从彼此身边通过。"
        : "两辆车沿同一套缆索运动，一辆上山时，另一辆下山。";
    },
  };
}

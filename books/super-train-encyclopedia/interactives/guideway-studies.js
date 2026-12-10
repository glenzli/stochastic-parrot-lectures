import {
  BufferGeometry,
  Float32BufferAttribute,
  Mesh,
} from "@glenzli/markdown-book/three";
import {
  amber,
  bevelBox,
  box,
  concreteSurface,
  cylinder,
  disc,
  enamel,
  glazing,
  ground,
  group,
  rubber,
  steel,
  surface,
} from "./geometry.js";
import { carShell } from "./electric-car.js";
import { mountMechanism } from "./viewport.js";

export function mount(context) {
  return mountMechanism(context, (scene, { type }) =>
    type === "rubber" ? rubberGuideway(scene) : maglev(scene),
  );
}

function rubberGuideway(scene) {
  ground(scene);
  const concrete = concreteSurface();
  const metal = surface(steel, { metalness: 0.49, roughness: 0.4 });
  const rubberMat = surface(rubber);
  const gold = surface(amber, { metalness: 0.31 });
  const runZ = 0.975;
  const guideZ = 1.27;
  const wheelRadius = 0.41;
  const guideRadius = 0.156;
  const car = group(scene);
  const body = carShell(car, { length: 9.8, color: 0x526f99, bottom: 1.04 });
  const wheels = [];
  const guide = [];
  box(scene, concrete, 18.5, 0.171, 3.08, 0, -0.24);
  for (const side of [-1, 1]) {
    bevelBox(scene, concrete, 18, 0.15, 0.39, 0, -0.075, side * runZ);
    box(scene, metal, 18, 0.097, 0.077, 0, -0.093, side * 0.717);
    box(scene, metal, 18, 0.128, 0.089, 0, 0.359, side * (guideZ + 0.047));
    for (let x = -8; x < 8.5; x += 1.02) {
      box(scene, concrete, 0.131, 0.263, 0.101, x, 0.106, side * 1.45);
    }
    for (const x of [-1.05, 1.05]) {
      const wheel = group(car, x, wheelRadius, side * runZ);
      disc(wheel, rubberMat, wheelRadius, 0.243, 0, 0, 0);
      disc(wheel, metal, 0.259, 0.267, 0, 0, 0);
      disc(wheel, gold, 0.066, 0.281, 0.09, 0);
      wheels.push(wheel);
      const safety = group(car, x, wheelRadius, side * 0.717);
      disc(safety, metal, 0.344, 0.104, 0, 0, 0);
      wheels.push(safety);
      const guideX = x + Math.sign(x) * 0.62;
      const steer = group(car, guideX, 0.361, side * (guideZ - guideRadius));
      cylinder(steer, gold, guideRadius, 0.105);
      cylinder(steer, metal, 0.054, 0.134, 0.024, 0);
      guide.push(steer);
      bevelBox(car, metal, 0.235, 0.536, 0.15, x, 0.652, side * 0.822);
      bevelBox(car, metal, 0.19, 0.43, 0.132, guideX, 0.656, side * 0.98);
      cylinder(
        car,
        metal,
        0.052,
        0.17,
        guideX,
        0.494,
        side * (guideZ - guideRadius),
      );
    }
  }
  for (const z of [-0.6, 0.6])
    bevelBox(car, metal, 3.64, 0.17, 0.147, 0, 0.87, z);
  const advance = (p) => 5.4 * (p - 0.5);
  return {
    title: "胶轮列车有几种轮子",
    seconds: 6,
    views: [
      {
        name: "轮组近景",
        from: [2.4, 2.45, 4.54],
        follow: (p) => [advance(p), 0.62, 0.24],
      },
      {
        name: "正面",
        from: [6.65, 0.83, 0.26],
        follow: (p) => [advance(p), 0.58, 0],
      },
    ],
    choices: ["看轮组", "看车壳"],
    choicesLabel: "车身",
    conditions:
      "胶轮地铁转向架教学示意。橡胶走行轮承重，横放的橡胶轮导向，内侧钢轮作辅助。",
    draw(p, choice) {
      const x = advance(p);
      car.position.x = x;
      body.visible = choice === 1;
      for (const wheel of wheels) wheel.rotation.z = -x / wheelRadius;
      for (const wheel of guide)
        wheel.rotation.y = (-Math.sign(wheel.position.z) * x) / guideRadius;
    },
    caption() {
      return "大胶轮向前滚，金色的侧轮贴着导向面。靠里面的轮子是辅助钢轮。";
    },
  };
}

function noseGeometry() {
  const ring = [
    [-0.88, -1.0],
    [0.88, -1.0],
    [1.0, -0.68],
    [1.0, 0.57],
    [0.73, 1.0],
    [-0.73, 1.0],
    [-1.0, 0.57],
    [-1.0, -0.68],
  ];
  const sections = [
    [-12.1, 1.47, 1.38, 1.95],
    [0.3, 1.47, 1.38, 1.95],
    [4.9, 1.42, 1.28, 1.85],
    [8.4, 1.34, 1.06, 1.56],
    [10.3, 0.98, 0.66, 1.19],
    [11.74, 0.43, 0.38, 0.95],
    [12.48, 0.094, 0.111, 0.82],
  ];
  const vertices = [];
  const indices = [];
  for (const [x, width, height, centre] of sections) {
    for (const [z, y] of ring) vertices.push(x, centre + y * height, z * width);
  }
  for (let i = 1; i < sections.length; i++) {
    const a = (i - 1) * 8;
    const b = i * 8;
    for (let k = 0; k < 8; k++) {
      const q = (k + 1) % 8;
      indices.push(a + k, b + k, a + q, a + q, b + k, b + q);
    }
  }
  const end = (sections.length - 1) * 8;
  for (let k = 1; k < 7; k++) {
    indices.push(0, k + 1, k, end, end + k, end + k + 1);
  }
  const geometry = new BufferGeometry();
  geometry.setAttribute("position", new Float32BufferAttribute(vertices, 3));
  geometry.setIndex(indices);
  geometry.computeVertexNormals();
  return geometry;
}

function maglev(scene) {
  ground(scene, -0.69);
  const concrete = concreteSurface();
  const rail = surface(0x65767d, { metalness: 0.45, roughness: 0.43 });
  const coilPlate = surface(0x4c6673, { metalness: 0.42, roughness: 0.52 });
  const actor = group(scene);
  const dark = surface(rubber);
  const nearWall = group(scene);
  bevelBox(scene, concrete, 39.1, 0.52, 4.13, 0, -0.307);
  for (const side of [-1, 1]) {
    const wall = side > 0 ? nearWall : scene;
    bevelBox(wall, concrete, 39.0, 1.43, 0.43, 0, 0.68, side * 1.94);
    box(scene, rail, 39.2, 0.102, 0.46, 0, -0.051, side * 1.054);
    for (let x = -19.1; x < 19.65; x += 1.11) {
      bevelBox(wall, coilPlate, 0.99, 0.56, 0.035, x, 0.768, side * 1.704);
    }
  }
  const shell = new Mesh(noseGeometry(), enamel(0xdce1e4));
  shell.castShadow = true;
  shell.receiveShadow = true;
  actor.add(shell);
  const stripe = enamel(0x235a89);
  const glass = glazing();
  for (const z of [-1.472, 1.472]) {
    bevelBox(actor, stripe, 12.25, 0.149, 0.041, -5.84, 1.762, z);
    for (let x = -11.2; x < -0.1; x += 1.33) {
      box(actor, glass, 0.91, 0.3, 0.027, x, 2.272, z);
    }
  }
  const wheels = [];
  for (const x of [-7.55, 4.92]) {
    bevelBox(actor, rail, 1.94, 0.36, 2.69, x, 0.74);
    for (const side of [-1, 1]) {
      bevelBox(actor, stripe, 1.54, 0.341, 0.26, x, 0.92, side * 1.48);
      const wheel = group(actor, x, 0.22, side * 1.054);
      disc(wheel, dark, 0.22, 0.183, 0, 0, 0);
      disc(wheel, rail, 0.125, 0.192, 0, 0, 0);
      wheels.push(wheel);
    }
  }
  const advance = (p) => 10.5 * (p - 0.5);

  return {
    title: "磁浮列车什么时候离开轮子",
    seconds: 7,
    scale: 0.44,
    views: [
      { name: "全景", target: [0, 1.23, 0], from: [8.3, 10.1, 30.8] },
      {
        name: "间隙近景",
        from: [2.16, 0.24, 4.48],
        follow: (p) => [advance(p) + 4.92, 0.53, 0.62],
      },
    ],
    choices: ["看浮起", "低速用轮"],
    choicesLabel: "运行状态",
    conditions:
      "L0 原理示意。约 10 厘米悬浮间隙按尺度呈现。速度、悬浮力与收轮时序只作定性演示。",
    draw(p, choice, viewIndex) {
      const lift = choice ? 0 : Math.max(0, Math.min(1, (p - 0.31) / 0.38));
      actor.position.x = advance(p);
      actor.position.y = 0.1 * lift;
      nearWall.visible = viewIndex === 0;
      for (const wheel of wheels) {
        wheel.position.y = 0.22 + 0.26 * lift;
        wheel.rotation.z = -actor.position.x / 0.22;
      }
    },
    caption(p, choice) {
      return choice || p < 0.31
        ? "低速时，橡胶轮压在走行面上。"
        : "车身浮起，橡胶轮逐步收起。轮子和走行面之间留出间隙。";
    },
  };
}

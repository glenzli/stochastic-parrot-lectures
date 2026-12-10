import { Vector3 } from "@glenzli/markdown-book/three";
import {
  amber,
  bevelBox,
  box,
  connect,
  cylinder,
  disc,
  enamel,
  ground,
  group,
  rubber,
  steel,
  straightTrack,
  surface,
} from "./geometry.js";
import { railGauge, steelBogie } from "./electric-car.js";
import { mountMechanism } from "./viewport.js";

export function mount(context) {
  return mountMechanism(context, (scene, { type }) =>
    type === "diesel" ? diesel(scene) : brake(scene),
  );
}

function pipe(parent, finish, r, from, to) {
  const tube = cylinder(parent, finish, r, 1);
  connect(tube, new Vector3(...from), new Vector3(...to));
}

function diesel(scene) {
  ground(scene);
  straightTrack(scene, 20.72, railGauge);
  const car = group(scene);
  const dark = surface(rubber);
  const steelPaint = surface(steel, { metalness: 0.54, roughness: 0.37 });
  const skin = enamel(0xaebdc2);
  const brass = surface(amber, { metalness: 0.48, roughness: 0.38 });
  const enginePaint = enamel(0x774b38);
  const generatorPaint = enamel(0x517988);
  const cablePaint = surface(0x926a3b, { roughness: 0.47 });
  const pulsePaint = surface(0xffd87b, {
    emissive: 0xf5b94e,
    emissiveIntensity: 0.49,
  });
  const trucks = [-5.71, 5.71].map((x) => steelBogie(car, x));
  bevelBox(car, dark, 17.3, 0.24, 2.76, 0, 1.12);
  bevelBox(car, skin, 17, 1.77, 0.17, 0, 2.17, -1.31);
  bevelBox(car, skin, 16.91, 0.19, 2.72, 0, 3.025, 0, 0.04);
  const panel = bevelBox(car, skin, 16.92, 1.72, 0.171, 0, 2.13, 1.28);
  for (const x of [-8.28, 8.28]) {
    bevelBox(car, skin, 0.74, 1.77, 2.6, x, 2.16, 0, 0.061);
  }
  bevelBox(car, enginePaint, 3.28, 0.78, 1.34, -2.46, 1.73);
  for (const x of [-3.74, -3.31, -2.88, -2.45, -2.02, -1.59, -1.16]) {
    cylinder(car, steelPaint, 0.158, 0.532, x, 2.232, 0.34);
    cylinder(car, enginePaint, 0.161, 0.533, x, 2.232, -0.34);
  }
  box(car, brass, 3.05, 0.073, 0.074, -2.47, 2.507, 0.35);
  const shaft = group(car, -0.49, 1.95, 0);
  cylinder(shaft, brass, 0.097, 1.09, -0.12).rotation.z = Math.PI / 2;
  box(shaft, steelPaint, 0.11, 0.084, 0.074, -0.27, 0.094, 0);
  const generator = group(car, 0.54, 1.94, 0);
  cylinder(generator, generatorPaint, 0.529, 1.63).rotation.z = Math.PI / 2;
  for (const x of [-0.76, 0, 0.76]) {
    cylinder(generator, steelPaint, 0.553, 0.065, x).rotation.z = Math.PI / 2;
  }
  box(generator, brass, 0.429, 0.212, 0.447, 0.425, 0.554, 0);
  const motor = box(car, generatorPaint, 0.69, 0.48, 0.8, 5.71, 0.744, 0.33);
  motor.castShadow = true;
  const cable = [
    [1.05, 2.42, 0.27],
    [1.47, 1.45, 0.81],
    [5.66, 1.45, 0.81],
    [5.71, 0.91, 0.45],
  ];
  for (let i = 0; i < cable.length - 1; i++)
    pipe(car, cablePaint, 0.044, cable[i], cable[i + 1]);
  const markers = Array.from({ length: 4 }, () =>
    cylinder(car, pulsePaint, 0.065, 0.094),
  );
  const joints = cable.map((x) => new Vector3(...x));
  for (const x of [2.02, 3.88, 6.61]) {
    bevelBox(car, steelPaint, 0.86, 0.64, 0.79, x, 1.65, -0.62);
  }
  return {
    title: "柴油机怎样经电动机推动车轮",
    seconds: 7,
    scale: 0.51,
    views: [
      {
        name: "传动剖面",
        target: [0.75, 1.55, 0.49],
        from: [0.92, 1.36, 11.9],
      },
      { name: "整车", target: [0, 1.37, 0], from: [5.65, 7.14, 19.7] },
    ],
    choices: ["剖开看", "看外观"],
    choicesLabel: "车身",
    conditions: "通用柴油电传动车的教学剖面。着色移动点只表示能量传递顺序。",
    draw(p, choice) {
      panel.visible = choice === 1;
      shaft.rotation.x = -18 * p;
      for (const truck of trucks) truck.roll(Math.max(0, p - 0.33) * 6.5);
      for (const [i, bead] of markers.entries()) {
        const stage = ((p * 2.25 + i * 0.22) % 1) * 3;
        const leg = Math.floor(stage);
        bead.position.lerpVectors(joints[leg], joints[leg + 1], stage - leg);
      }
    },
    caption(p) {
      return p < 0.33
        ? "柴油机先带转青灰色的发电机。"
        : "发电机把电送到车轴旁的电动机，电动机带动车轮。";
    },
  };
}

function brake(scene) {
  ground(scene);
  straightTrack(scene, 33.3, railGauge);
  const dark = surface(rubber);
  const steelwork = surface(steel, { metalness: 0.49, roughness: 0.4 });
  const pipeMetal = surface(0x487a96, { metalness: 0.38, roughness: 0.52 });
  const bright = surface(0xe1a646, { roughness: 0.45 });
  const pipeY = 0.63;
  const pipeZ = 0.939;
  const positions = [10.55, 0, -10.55];
  box(scene, pipeMetal, 32, 0.063, 0.065, 0, pipeY, pipeZ);
  const front = group(scene);
  bevelBox(front, bright, 0.177, 0.159, 0.162, 0, pipeY, pipeZ);
  const pistons = [];
  for (const [index, x] of positions.entries()) {
    const car = group(scene, x);
    const paint = enamel(index === 0 ? 0x7e403b : 0x5e6872);
    bevelBox(car, dark, 9.88, 0.214, 2.31, 0, 0.972);
    bevelBox(car, paint, 9.57, 1.164, 2.25, 0, 1.628, 0, 0.064);
    bevelBox(car, paint, 9.36, 0.172, 2.19, 0, 2.251, 0, 0.035);
    for (const tx of [-3.05, 3.05]) steelBogie(car, tx);
    const reservoir = cylinder(car, pipeMetal, 0.148, 1.03, 0.72, 0.747, 0.7);
    reservoir.rotation.z = Math.PI / 2;
    pipe(car, pipeMetal, 0.029, [0.2, 0.74, 0.7], [-0.36, 0.74, 0.7]);
    pipe(car, pipeMetal, 0.027, [0.76, 0.746, 0.7], [1.14, pipeY, pipeZ]);
    const actuator = cylinder(car, steelwork, 0.125, 0.55, -0.63, 0.741, 0.69);
    actuator.rotation.z = Math.PI / 2;
    const push = cylinder(car, bright, 0.044, 0.552, -0.98, 0.741, 0.69);
    push.rotation.z = Math.PI / 2;
    const linkage = bevelBox(
      car,
      steelwork,
      0.035,
      0.51,
      0.073,
      -1.25,
      0.615,
      0.69,
    );
    const shoe = bevelBox(
      car,
      bright,
      0.177,
      0.32,
      0.133,
      -1.486,
      0.438,
      railGauge / 2,
    );
    pistons.push({ push, linkage, shoe });
  }
  const dropX = (p) => 16.216 - (32.1 * Math.max(0, p - 0.07)) / 0.93;
  return {
    title: "每一节车怎样接到刹车信号",
    seconds: 8,
    scale: 0.36,
    views: [
      { name: "三节车", target: [0, 0.96, 0], from: [4.3, 12.4, 29.5] },
      {
        name: "制动近景",
        target: [-1.11, 0.64, 0.84],
        from: [0.72, 0.45, 4.7],
      },
    ],
    conditions:
      "经典自动空气制动的教学剖面。黄色标记代表制动管降压消息的位置，不是气团的移动。",
    draw(p) {
      const x = dropX(p);
      front.position.x = x;
      for (const [index, { push, linkage, shoe }] of pistons.entries()) {
        const apply = Math.max(0, Math.min(1, (positions[index] - x) / 2.45));
        push.position.x = -0.98 - 0.11 * apply;
        linkage.rotation.z = -0.12 * apply;
        shoe.position.x = -1.405 - 0.103 * apply;
      }
    },
    caption(p) {
      return p < 0.2
        ? "车头让长管里的压力下降。"
        : "降压信号传到哪一节，那一节就用自己的储气罐压紧刹车块。";
    },
  };
}

import { LatheGeometry, Mesh, Vector2 } from "@glenzli/markdown-book/three";
import {
  amber,
  disc,
  ground,
  group,
  steel,
  straightTrack,
  surface,
  tau,
} from "./geometry.js";
import { railGauge } from "./electric-car.js";
import { mountMechanism } from "./viewport.js";

export function mount(context) {
  return mountMechanism(context, createWheelDemo);
}

const radius = 0.455;

function wheels(parent) {
  const axle = group(parent, 0, radius);
  const metal = surface(steel, { roughness: 0.38, metalness: 0.64 });
  const cast = surface(0x58626b, { roughness: 0.5, metalness: 0.44 });
  const tracer = surface(amber, { metalness: 0.36, roughness: 0.41 });
  const profile = [
    [0.08, -0.07],
    [radius + 0.026, -0.07],
    [radius + 0.027, -0.057],
    [radius + 0.012, -0.048],
    [radius, -0.033],
    [radius, 0.054],
    [radius - 0.012, 0.067],
    [0.08, 0.067],
  ].map(([r, width]) => new Vector2(r, width));
  const tread = new LatheGeometry(profile, 64);
  disc(axle, cast, 0.068, railGauge + 0.12, 0, 0, 0);
  const rotors = [];
  for (const side of [-1, 1]) {
    const rotor = group(axle, 0, 0, (side * railGauge) / 2);
    const blank = new Mesh(tread, metal);
    blank.rotation.x = (side * Math.PI) / 2;
    blank.castShadow = true;
    blank.receiveShadow = true;
    rotor.add(blank);
    disc(rotor, cast, 0.373, 0.145, 0, 0, 0);
    disc(rotor, metal, 0.092, 0.159, 0, 0, 0);
    for (let i = 0; i < 7; i++) {
      const angle = (i * tau) / 7;
      disc(
        rotor,
        metal,
        0.028,
        0.161,
        0.202 * Math.cos(angle),
        0.202 * Math.sin(angle),
        0,
      );
    }
    disc(rotor, tracer, 0.026, 0.162, 0, 0.313, 0);
    rotors.push(rotor);
  }
  return {
    axle,
    roll(angle) {
      for (const rotor of rotors) rotor.rotation.z = angle;
    },
  };
}

const profiles = {
  steel: {
    title: "钢轮沿着钢轨滚动",
    label: "轮轨近景",
    conditions:
      "标准轨距轮对的观察模型，钢轮和钢轨按通用比例绘制。着色点跟着钢轮转动。",
  },
  flange: {
    title: "轮缘什么时候会碰到轨道",
    label: "轮缘特写",
    conditions:
      "近景展示约厘米量级的横向间隙。省略轮轨踏面锥度造成的自导向过程。",
  },
  slip: {
    title: "轮子怎么会空转",
    label: "轮轨近景",
    conditions:
      "并列比较相同前进距离。空转状态用于观察车轮多转，未模拟具体牵引与黏着力。",
    choices: ["正常滚动", "轮子空转"],
    choicesLabel: "轮轨状态",
  },
};

function createWheelDemo(scene, { mode }) {
  ground(scene);
  straightTrack(scene, 8.3, railGauge);
  const { axle, roll } = wheels(scene);
  const { label, ...diagram } = profiles[mode];
  const flange = mode === "flange";
  const travel = (phase) => (flange ? 0 : (phase - 0.5) * 4.0);

  return {
    ...diagram,
    seconds: 6,
    views: [
      {
        name: label,
        from: flange ? [2.16, 0.49, 0.35] : [1.72, 1.16, 3.45],
        follow: (phase) => [
          travel(phase),
          0.31,
          flange ? railGauge / 2 - 0.066 : 0.1,
        ],
      },
      { name: "整组轮对", target: [0, 0.48, 0], from: [3.1, 3.25, 7.45] },
    ],
    draw(progress, choice) {
      axle.position.x = travel(progress);
      axle.position.z = flange ? 0.018 * progress : 0;
      const revolutions = choice === 1 ? 3.45 : 1;
      roll(((-4.0 * progress) / radius) * (flange ? 0 : revolutions));
    },
    caption(progress, choice) {
      if (flange)
        return progress < 0.78
          ? "车轮内侧有一圈凸边。靠得近时，轮缘才帮着限位。"
          : "轮对往这一侧挪了一点，轮缘靠近钢轨内侧。";
      if (mode === "slip")
        return choice
          ? "车向前走的距离一样，轮上的标记却多转了几圈。"
          : "正常滚动时，车轮转一圈，车就向前走踏面一圈的长度。";
      return "钢轮的踏面压在钢轨头上。跟着轮面上的小标记，看轮子怎样滚。";
    },
  };
}

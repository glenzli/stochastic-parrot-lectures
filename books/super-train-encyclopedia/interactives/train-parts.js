import { bevelBox, ground, group, straightTrack, surface } from "./geometry.js";
import {
  carLength,
  carShell,
  coupler,
  mainPivots,
  pantograph,
  railGauge,
  roofHeight,
  steelBogie,
} from "./electric-car.js";
import { mountMechanism } from "./viewport.js";

export function mount(context) {
  return mountMechanism(context, createParts);
}

function separation(progress) {
  return progress * progress * (3 - 2 * progress);
}

function createParts(scene) {
  ground(scene);
  straightTrack(scene, 25.0, railGauge);
  const car = carShell(scene);
  const trucks = mainPivots.map((x) => steelBogie(scene, x).truck);
  const gear = group(scene);
  const pole = pantograph(gear, 3.95);
  pole.pose(0.245);
  const lid = surface(0xa3aeb5, { metalness: 0.37, roughness: 0.52 });
  for (const x of [-4.9, -0.37])
    bevelBox(gear, lid, 1.593, 0.187, 1.402, x, 0.095);
  const couplers = [-1, 1].map((side) =>
    coupler(scene, (side * carLength) / 2, 0.86),
  );

  return {
    title: "把电力动车组拆开看",
    scale: 0.46,
    seconds: 5,
    views: [
      { name: "整车", target: [0, 2.4, 0], from: [7.7, 8.6, 22.5] },
      {
        name: "屋顶近景",
        from: [3.05, 3.3, 6.9],
        follow: (progress) => [
          3.65,
          roofHeight + 3.1 * separation(progress),
          0,
        ],
      },
      {
        name: "车底近景",
        from: [4.15, 1.7, 7.48],
        follow: (progress) => [
          mainPivots[1] + 0.25,
          0.65 + 0.56 * separation(progress),
          0.17,
        ],
      },
    ],
    conditions:
      "一辆约20米长的通用电力动车组。车身、运行部件和屋顶设备只沿观察方向错开，省略内部设备。",
    draw(progress) {
      const lift = separation(progress);
      car.position.y = 1.6 * lift;
      for (const truck of trucks) truck.position.y = 0.49 * lift;
      gear.position.y = roofHeight + 2.98 * lift;
      for (const [i, joint] of couplers.entries())
        joint.position.x = (i === 0 ? -1 : 1) * (carLength / 2 + 1.3 * lift);
    },
    caption(progress) {
      if (progress < 0.1) return "整车合在一起时，先找车头、车门和车轮。";
      return "受电弓在上，转向架和轮对在下。车端分开的是连结器。";
    },
  };
}

import {
  amber,
  bevelBox,
  box,
  concreteSurface,
  cylinder,
  ground,
  group,
  straightTrack,
  surface,
} from "./geometry.js";
import {
  carShell,
  mainPivots,
  pantograph,
  railGauge,
  roofHeight,
  steelBogie,
} from "./electric-car.js";
import { mountMechanism } from "./viewport.js";

export function mount(context) {
  return mountMechanism(context, (scene, { type }) =>
    type === "overhead" ? roofCollection(scene) : thirdRail(scene),
  );
}

function roofCollection(scene) {
  ground(scene);
  straightTrack(scene, 27.6, railGauge);
  const car = group(scene);
  carShell(car);
  const trucks = mainPivots.map((x) => steelBogie(car, x));
  const gear = group(car, 0, roofHeight);
  const arm = pantograph(gear, 3.17);
  const liftAngle = 1.05;
  const contact = roofHeight + arm.pose(liftAngle);
  const copper = surface(0xbe8a52, { metalness: 0.54, roughness: 0.38 });
  const support = concreteSurface();
  const metal = surface(0x657681, { metalness: 0.41 });
  box(scene, copper, 23.3, 0.024, 0.021, 0, contact + 0.012);
  for (const x of [-8.9, 9.8]) {
    bevelBox(
      scene,
      support,
      0.31,
      contact + 1.39,
      0.36,
      x,
      (contact + 1.39) / 2 - 0.18,
      -2.57,
    );
    box(scene, metal, 0.108, 0.124, 2.75, x, contact + 0.53, -1.27);
    cylinder(scene, metal, 0.026, 0.53, x, contact + 0.27, 0);
  }
  const travel = (p) => -3.2 + 7.4 * Math.max(0, (p - 0.38) / 0.62);
  return {
    title: "受电弓抬起来接住架空线",
    seconds: 7,
    scale: 0.55,
    views: [
      {
        name: "接触近景",
        from: [2.8, 1.6, 6.7],
        follow: (p) => [travel(p) + 3.0, roofHeight + 0.95, 0],
      },
      { name: "整车", target: [0, 2.5, 0], from: [6.5, 8.3, 23] },
    ],
    conditions:
      "通用单臂受电弓。上升阶段列车静止，贴线后沿固定高度的架空线滑行，省略接触线张力与弹性。",
    draw(progress) {
      const raise = Math.min(1, progress / 0.36);
      arm.pose(0.16 + (liftAngle - 0.16) * raise);
      car.position.x = travel(progress);
      for (const truck of trucks) truck.roll(car.position.x + 3.2);
    },
    caption(progress) {
      return progress < 0.36
        ? "先看两段支臂怎样抬起顶端的滑板。"
        : "滑板顶住架空线，列车前进时沿着电线一边滑一边取电。";
    },
  };
}

function thirdRail(scene) {
  ground(scene);
  straightTrack(scene, 27.5, railGauge);
  const feedZ = 1.31;
  const copper = surface(0xb18151, { metalness: 0.51, roughness: 0.39 });
  const enamelGrey = surface(0x839096, { roughness: 0.66 });
  const carbon = surface(0x393e44, { roughness: 0.4 });
  const ceramic = surface(0x755043, { roughness: 0.57 });
  box(scene, copper, 24, 0.108, 0.19, 0, 0.377, feedZ);
  box(scene, enamelGrey, 24, 0.082, 0.31, 0, 0.511, feedZ);
  const guardEdge = box(
    scene,
    enamelGrey,
    24,
    0.153,
    0.049,
    0,
    0.434,
    feedZ + 0.133,
  );
  for (let x = -11.51; x < 12; x += 1.73) {
    cylinder(scene, ceramic, 0.083, 0.365, x, 0.183, feedZ + 0.235);
    box(scene, enamelGrey, 0.164, 0.048, 0.373, x, 0.494, feedZ + 0.11);
  }

  const car = group(scene);
  carShell(car, { color: 0x637e8a });
  const trucks = mainPivots.map((x) => steelBogie(car, x));
  const x = mainPivots[1];
  const highlighted = surface(amber, { metalness: 0.42, roughness: 0.43 });
  bevelBox(car, carbon, 0.31, 0.193, 0.57, x, 0.467, 1.016);
  bevelBox(car, highlighted, 0.22, 0.116, 0.409, x + 0.014, 0.299, 1.054);
  bevelBox(car, carbon, 0.596, 0.071, 0.14, x, 0.287, feedZ);
  const advance = (p) => (p - 0.5) * 7.75;

  return {
    title: "第三轨从集电靴送电",
    seconds: 6,
    scale: 0.55,
    views: [
      {
        name: "集电靴近景",
        from: [2.72, 0.1, 3.96],
        follow: (p) => [x + advance(p), 0.39, 0.98],
      },
      { name: "整车", target: [0, 1.35, 0], from: [6.0, 8.6, 23.6] },
    ],
    conditions:
      "下接触式第三轨示意。近景去掉护罩侧沿，可以看清供电轨底面和集电靴的接触。",
    draw(progress, _choice, viewIndex) {
      guardEdge.visible = viewIndex === 1;
      const dx = advance(progress);
      car.position.x = dx;
      for (const truck of trucks) truck.roll(dx);
    },
    caption() {
      return "金色支架带着黑色集电靴，从带护罩的第三轨底面滑过。";
    },
  };
}

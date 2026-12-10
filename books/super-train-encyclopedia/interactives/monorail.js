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
import { mountMechanism } from "./viewport.js";

export function mount(context) {
  return mountMechanism(context, createMonorail);
}

const beamLength = 31.5;
const routeLength = 11.8;
const deck = -4.35;
const positionAt = (progress) => (progress - 0.5) * routeLength;

function cabin(car, { length, width, bottom, height, stripe }) {
  const aluminum = enamel(0xb6c5cc);
  const lacquer = enamel(stripe);
  const dark = surface(0x26343e);
  const trim = surface(0x7c8a90, { metalness: 0.45, roughness: 0.39 });
  const window = glazing();
  const lamp = surface(0xffe6b4, {
    emissive: 0xeacb8a,
    emissiveIntensity: 0.28,
  });
  const mid = bottom + height * 0.5;
  bevelBox(car, aluminum, length, height - 0.19, width, 0, mid - 0.03, 0, 0.13);
  bevelBox(
    car,
    aluminum,
    length - 0.35,
    0.24,
    width - 0.06,
    0,
    bottom + height - 0.121,
    0,
    0.057,
  );
  for (const x of [-length * 0.265, length * 0.265]) {
    bevelBox(
      car,
      aluminum,
      1.22,
      0.153,
      width * 0.48,
      x,
      bottom + height + 0.071,
    );
    for (const z of [-0.46, -0.23, 0, 0.23, 0.46]) {
      box(car, dark, 0.92, 0.022, 0.027, x, bottom + height + 0.146, z);
    }
  }
  const zFace = width / 2 + 0.013;
  const windowY = bottom + height * 0.593;
  for (const side of [-1, 1]) {
    const z = side * zFace;
    box(car, lacquer, length - 0.5, 0.198, 0.05, 0, bottom + height * 0.32, z);
    box(car, trim, length - 0.65, 0.083, 0.045, 0, bottom + 0.202, z);
    for (const unit of [
      -0.412, -0.302, -0.172, -0.061, 0.061, 0.172, 0.302, 0.412,
    ]) {
      const x = unit * length;
      box(car, dark, length * 0.084, 0.993, 0.052, x, windowY, z);
      box(car, window, length * 0.077, 0.906, 0.055, x, windowY, z * 1.019);
    }
    for (const unit of [-0.24, 0.238]) {
      for (const edge of [-0.65, 0, 0.65]) {
        box(
          car,
          trim,
          0.021,
          1.93,
          0.019,
          length * unit + edge,
          bottom + 1.12,
          z * 1.022,
        );
      }
      box(
        car,
        trim,
        1.31,
        0.074,
        0.038,
        length * unit,
        bottom + 0.19,
        z * 1.02,
      );
    }

    const end = side * (length / 2 + 0.012);
    bevelBox(
      car,
      dark,
      0.077,
      1.27,
      width * 0.795,
      end,
      bottom + height * 0.59,
      0,
      0.016,
    );
    box(
      car,
      window,
      0.061,
      1.025,
      width * 0.733,
      end + side * 0.047,
      bottom + height * 0.615,
    );
    for (const z of [-width * 0.303, width * 0.303]) {
      const light = cylinder(
        car,
        lamp,
        0.08,
        0.05,
        end + side * 0.052,
        bottom + 0.61,
        z,
      );
      light.rotation.z = Math.PI / 2;
    }
    bevelBox(car, dark, 0.29, 0.18, 0.22, end + side * 0.13, bottom + 0.071);
  }
}

function runningWheel(parent, tire, hub, x, y, z, radius, width) {
  const wheel = group(parent, x, y, z);
  disc(wheel, tire, radius, width, 0, 0, 0);
  disc(wheel, hub, radius * 0.64, width + 0.021, 0, 0, 0);
  disc(wheel, tire, radius * 0.175, width + 0.046, 0, 0, 0);
  for (const [dx, dy] of [
    [0, 0.34],
    [0.34, 0],
    [0, -0.34],
    [-0.34, 0],
  ]) {
    disc(wheel, tire, 0.022, width + 0.048, radius * dx, radius * dy, 0);
  }
  return wheel;
}

function pier(scene, concrete, x, top, z) {
  const height = top - deck;
  bevelBox(scene, concrete, 0.86, height, 0.9, x, deck + height / 2, z, 0.058);
  bevelBox(scene, concrete, 1.29, 0.22, 1.33, x, deck + 0.107, z);
  bevelBox(scene, concrete, 1.21, 0.23, 1.29, x, top - 0.105, z);
}

function straddle(scene, car) {
  const concrete = concreteSurface();
  const steelwork = surface(steel, { metalness: 0.48, roughness: 0.4 });
  const tire = surface(rubber);
  const gold = surface(amber, { metalness: 0.36, roughness: 0.4 });
  const beamHalfWidth = 0.4;
  const wheelRadius = 0.48;
  const guideRadius = 0.161;
  const bogieCenter = 4.75;
  bevelBox(scene, concrete, beamLength, 1.4, 0.8, 0, -0.7, 0, 0.026);
  box(
    scene,
    surface(0xbdc4c2, { roughness: 0.78 }),
    beamLength,
    0.032,
    0.786,
    0,
    -0.016,
  );
  for (const x of [-9.25, 9.25]) {
    pier(scene, concrete, x, -1.4, 0);
  }
  const seam = surface(0x777f7e);
  for (const x of [-9.2, 0, 9.2]) {
    for (const z of [-0.401, 0.401])
      box(scene, seam, 0.012, 1.29, 0.008, x, -0.7, z);
  }

  cabin(car, {
    length: 15.7,
    width: 3.038,
    bottom: 1.17,
    height: 2.55,
    stripe: 0x307193,
  });
  const skirt = group(car);
  const armor = enamel(0xaabac0);
  const loadWheels = [];
  const guideWheels = [];
  for (const pivot of [-bogieCenter, bogieCenter]) {
    bevelBox(car, steelwork, 2.52, 0.216, 1.19, pivot, 1.02);
    cylinder(car, steelwork, 0.3, 0.16, pivot, 1.12);
    bevelBox(skirt, armor, 3.19, 0.83, 0.14, pivot, 0.766, 1.136);
    bevelBox(car, armor, 3.19, 0.83, 0.14, pivot, 0.766, -1.136);
    for (const x of [pivot - 0.81, pivot + 0.81]) {
      disc(car, steelwork, 0.076, 0.63, x, wheelRadius, 0);
      for (const side of [-1, 1]) {
        loadWheels.push(
          runningWheel(
            car,
            tire,
            gold,
            x,
            wheelRadius,
            side * 0.208,
            wheelRadius,
            0.286,
          ),
        );
        bevelBox(car, steelwork, 0.241, 1.52, 0.145, x, 0.157, side * 0.688);
        for (const y of [-0.27, -0.57]) {
          const wheel = group(car, x, y, side * (beamHalfWidth + guideRadius));
          cylinder(wheel, gold, guideRadius, 0.134);
          cylinder(wheel, tire, 0.073, 0.152, 0.023, 0);
          guideWheels.push(wheel);
        }
      }
    }
  }

  return (distance, choice) => {
    skirt.visible = choice === 1;
    for (const wheel of loadWheels) wheel.rotation.z = -distance / wheelRadius;
    for (const wheel of guideWheels) {
      wheel.rotation.y = (Math.sign(wheel.position.z) * distance) / guideRadius;
    }
  };
}

function suspended(scene, car) {
  const beam = surface(0x617985, { metalness: 0.46, roughness: 0.52 });
  const bearing = surface(0xb1bfbe, { metalness: 0.37, roughness: 0.48 });
  const steelwork = surface(steel, { metalness: 0.49, roughness: 0.4 });
  const tire = surface(rubber);
  const gold = surface(amber, { metalness: 0.35, roughness: 0.38 });
  const concrete = concreteSurface();
  const boxHalfWidth = 0.79;
  const floorTop = 3.63;
  const wheelRadius = 0.345;
  const slotHalfWidth = 0.155;
  const plateWidth = boxHalfWidth - slotHalfWidth;
  const interiorHeight = 0.99;
  const roofY = floorTop + interiorHeight;
  for (const side of [-1, 1]) {
    const z = side * (boxHalfWidth - plateWidth / 2);
    box(scene, beam, beamLength, 0.15, plateWidth, 0, floorTop - 0.075, z);
    box(scene, bearing, beamLength, 0.028, plateWidth, 0, floorTop - 0.014, z);
  }
  const cutaway = group(scene);
  bevelBox(
    cutaway,
    beam,
    beamLength,
    interiorHeight,
    0.103,
    0,
    floorTop + interiorHeight / 2,
    boxHalfWidth,
  );
  bevelBox(
    scene,
    beam,
    beamLength,
    interiorHeight,
    0.103,
    0,
    floorTop + interiorHeight / 2,
    -boxHalfWidth,
  );
  bevelBox(scene, beam, beamLength, 0.125, 1.68, 0, roofY);
  for (const x of [-beamLength / 2 + 0.091, beamLength / 2 - 0.091]) {
    box(
      scene,
      beam,
      0.176,
      interiorHeight,
      0.1,
      x,
      floorTop + interiorHeight / 2,
      boxHalfWidth,
    );
  }
  for (const x of [-10.3, 0, 10.3]) {
    box(scene, steelwork, 0.042, 0.139, 1.691, x, roofY);
  }
  for (const x of [-9.25, 9.25]) {
    pier(scene, concrete, x, roofY - 0.11, -1.9);
    bevelBox(scene, steelwork, 0.83, 0.23, 1.17, x, roofY - 0.14, -1.32);
  }

  cabin(car, {
    length: 14.8,
    width: 2.58,
    bottom: 0.22,
    height: 2.69,
    stripe: 0x2f5b88,
  });
  const wheels = [];
  for (const pivot of [-4.75, 4.75]) {
    bevelBox(
      car,
      steelwork,
      1.88,
      0.19,
      1.19,
      pivot,
      floorTop + wheelRadius + 0.17,
    );
    bevelBox(car, steelwork, 0.35, 1.1, 0.196, pivot, 3.45);
    bevelBox(car, steelwork, 0.59, 0.153, 0.71, pivot, 3.01);
    disc(car, gold, 0.084, 0.219, pivot, 3.48, 0);
    for (const x of [pivot - 0.64, pivot + 0.64]) {
      disc(car, steelwork, 0.076, 1.06, x, floorTop + wheelRadius, 0);
      for (const z of [-0.489, 0.489]) {
        wheels.push(
          runningWheel(
            car,
            tire,
            gold,
            x,
            floorTop + wheelRadius,
            z,
            wheelRadius,
            0.265,
          ),
        );
      }
    }
  }
  return (distance, choice) => {
    cutaway.visible = choice === 1;
    for (const wheel of wheels) wheel.rotation.z = -distance / wheelRadius;
  };
}

function createMonorail(scene, { type }) {
  ground(scene, deck);
  const hangs = type === "suspended";
  const car = group(scene);
  const spin = hangs ? suspended(scene, car) : straddle(scene, car);

  return {
    title: hangs
      ? "悬挂式单轨的车轮藏在箱梁里"
      : "跨座式单轨的轮子在梁顶和梁侧",
    seconds: 7,
    scale: 0.48,
    views: [
      {
        name: "全景",
        target: [0, hangs ? 1.8 : 0.46, 0],
        from: [7.5, hangs ? 7.7 : 9.5, 29],
      },
      {
        name: "轮组近景",
        from: [3.2, hangs ? 1.4 : 1.75, 8.2],
        follow: (progress) => [
          positionAt(progress) + 4.75,
          hangs ? 3.49 : 0.29,
          0.18,
        ],
      },
    ],
    choices: ["剖开看", "看外观"],
    choicesLabel: "外壳",
    conditions: hangs
      ? "参考千叶 Urban Flyer 车体比例。演示走行轮、箱梁走行面和悬吊件的相对位置，省略辅助设备。"
      : "参考东京单轨 10000 型车长、车宽、台车间距和 800 毫米梁宽。省略供电和辅助设备。",
    draw(progress, choice) {
      car.position.x = positionAt(progress);
      spin(progress * routeLength, choice);
    },
    caption(_progress, choice) {
      if (choice === 1)
        return hangs
          ? "车厢吊在梁下，轮子藏在梁里。"
          : "车厢跨在梁上，走行轮藏在车底。";
      return hangs
        ? "车轮在箱梁内侧滚，悬吊架从梁底的缝穿下去。"
        : "大轮在梁顶滚，两侧的小轮贴着梁侧。";
    },
  };
}

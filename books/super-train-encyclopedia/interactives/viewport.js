import {
  AgXToneMapping,
  CanvasTexture,
  DirectionalLight,
  EquirectangularReflectionMapping,
  Group,
  HemisphereLight,
  PCFShadowMap,
  PMREMGenerator,
  SRGBColorSpace,
  Vector3,
  createThreeViewport,
} from "@glenzli/markdown-book/three";

import { translateFor } from "./messages.js";

// The picture reader on dev-site uses neutral surfaces and flat icon controls.
const css = `
  :host { display: block; container-type: inline-size; }
  .model {
    --ink: #18181b; --muted: #5f6368; --sheet: #fff; --soft: #f4f4f5;
    --line: #e4e4e7; --hover-line: #c0c0c6;
    color: var(--ink); background: var(--sheet); line-height: 1.5;
  }
  :host-context(html[data-theme="dark"]) .model {
    --ink: #f4f4f5; --muted: #a1a1aa; --sheet: #171719; --soft: #242427;
    --line: #303033; --hover-line: #606068;
    color-scheme: dark;
  }
  .stage { position: relative; width: 100%; aspect-ratio: 1.85; min-height: 218px;
    max-height: 408px; background: #1a2b37; }
  .stage > canvas { position: absolute; inset: 0; }
  .toolbar { display: flex; align-items: center; gap: 5px; padding: 4px 10px;
    border-top: 1px solid var(--line); box-sizing: border-box; min-width: 0; }
  .icon, .select { box-sizing: border-box; border: 1px solid transparent; border-radius: 6px;
    background: transparent; color: var(--ink); cursor: pointer; font: inherit; }
  .icon { display: grid; flex: 0 0 36px; width: 36px; height: 38px; padding: 0;
    place-items: center; }
  .icon svg { width: 17px; height: 17px; fill: none; stroke: currentColor; stroke-width: 1.7;
    stroke-linecap: round; stroke-linejoin: round; }
  .more { position: relative; flex: 0 0 auto; }
  .more summary { list-style: none; }
  .more summary::-webkit-details-marker { display: none; }
  .reader-dock { position: absolute; z-index: 2; inset-inline-end: 0; bottom: calc(100% + 3px);
    padding: 3px; border: 1px solid var(--line); border-radius: 7px;
    background: var(--sheet); box-shadow: 0 8px 22px #0002; }
  .reader-dock .component-tools { display: grid; gap: 2px; }
  .reader-dock button { border: 0; border-radius: 4px; background: transparent;
    color: var(--ink); margin: 0; padding: 7px 9px; text-align: start; white-space: nowrap;
    cursor: pointer; font: inherit; font-size: .79rem; }
  .reader-dock button:hover { background: var(--soft); }
  .icon:hover, .select:hover { background: var(--soft); border-color: var(--hover-line); }
  :focus-visible { outline: 2px solid currentColor; outline-offset: 1px; }
  .scrub { flex: 1 1 6rem; width: 0; min-width: 26px; margin: 0 5px; height: 34px;
    cursor: pointer; accent-color: var(--ink); }
  .setting { position: relative; flex: 0 0 auto; min-width: 0; }
  .setting::after { content: ""; position: absolute; z-index: 1; top: calc(50% - 4px);
    right: 9px; width: 5px; height: 5px; border: solid var(--muted); border-width: 0 1px 1px 0;
    transform: rotate(45deg); pointer-events: none; }
  .select { appearance: none; height: 36px; padding: 0 19px 0 7px; font-size: .78rem;
    max-width: 112px; white-space: nowrap; }
  .caption { color: var(--muted); font-size: .81rem; margin: 0; padding: 2px 13px 10px; }
  @container (max-width: 350px) {
    .toolbar { gap: 2px; padding-inline: 5px; }
    .icon { flex-basis: 32px; width: 32px; }
    .scrub { margin-inline: 3px; }
    .select { padding-left: 4px; padding-right: 16px; font-size: .75rem; }
    .setting::after { right: 7px; }
    .caption { padding-inline: 10px; }
  }
  @container (max-width: 300px) {
    .toolbar { padding-inline: 3px; }
    .icon { flex-basis: 28px; width: 28px; }
    .select { padding-left: 3px; padding-right: 14px; }
    .setting::after { right: 5px; }
  }
`;

const icons = {
  play: "M8 5.5 19 12 8 18.5Z",
  pause: "M9 6v12m6-12v12",
  reset: "M4 6v5h5M4.8 10.7a7.6 7.6 0 1 1 .9 6.3",
  more: "M5 12h.02m6.99 0h.02m6.99 0h.02",
};

function labelIcon(button, icon, label) {
  button.querySelector("path").setAttribute("d", icons[icon]);
  button.setAttribute("aria-label", label);
  button.title = label;
}

function glyph() {
  const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  svg.setAttribute("viewBox", "0 0 24 24");
  svg.setAttribute("aria-hidden", "true");
  svg.append(document.createElementNS(svg.namespaceURI, "path"));
  return svg;
}

function iconButton(toolbar, icon, label, action, signal) {
  const button = document.createElement("button");
  button.type = "button";
  button.className = "icon";
  button.append(glyph());
  labelIcon(button, icon, label);
  button.addEventListener("click", action, { signal });
  toolbar.append(button);
  return button;
}

function selectSetting(toolbar, label, values, selected, onChange, signal) {
  const wrapper = document.createElement("span");
  wrapper.className = "setting";
  const select = document.createElement("select");
  select.className = "select";
  select.setAttribute("aria-label", label);
  values.forEach((text, index) => {
    select.add(new Option(text, String(index), false, index === selected));
  });
  select.addEventListener("change", () => onChange(Number(select.value)), {
    signal,
  });
  wrapper.append(select);
  toolbar.append(wrapper);
}

function readerMenu(toolbar, dockTools, signal, t) {
  const menu = document.createElement("details");
  menu.className = "more";
  const summary = document.createElement("summary");
  summary.className = "icon";
  summary.append(glyph());
  labelIcon(summary, "more", t("阅读操作"));
  const dock = document.createElement("div");
  dock.className = "reader-dock";
  menu.append(summary, dock);
  toolbar.append(menu);
  dockTools(dock);
  document.addEventListener(
    "pointerdown",
    (event) => {
      if (
        menu.open &&
        menu.getClientRects().length &&
        !event.composedPath().includes(menu)
      )
        menu.open = false;
    },
    { signal },
  );
  menu.addEventListener(
    "keydown",
    (event) => {
      if (event.key === "Escape" && menu.open) {
        menu.open = false;
        summary.focus();
      }
    },
    { signal },
  );
}

function studioBackdrop() {
  const canvas = document.createElement("canvas");
  canvas.width = 384;
  canvas.height = 256;
  const context = canvas.getContext("2d");
  const gradient = context.createRadialGradient(196, 153, 20, 196, 146, 219);
  gradient.addColorStop(0, "#536b7c");
  gradient.addColorStop(0.55, "#334959");
  gradient.addColorStop(1, "#1b2a36");
  context.fillStyle = gradient;
  context.fillRect(0, 0, 384, 256);
  const texture = new CanvasTexture(canvas);
  texture.colorSpace = SRGBColorSpace;
  return texture;
}

function reflectionStudio(renderer) {
  const canvas = document.createElement("canvas");
  canvas.width = 256;
  canvas.height = 128;
  const context = canvas.getContext("2d");
  const room = context.createLinearGradient(0, 0, 0, 128);
  room.addColorStop(0, "#899ba8");
  room.addColorStop(0.48, "#435367");
  room.addColorStop(1, "#172833");
  context.fillStyle = room;
  context.fillRect(0, 0, 256, 128);

  // Broad sources produce continuous reflections along curved metal and glass.
  for (const [x, y, width, height, color] of [
    [42, 23, 68, 41, "#fff0d9"],
    [146, 38, 29, 33, "#bfdbf7"],
    [225, 17, 22, 53, "#fff8eb"],
  ]) {
    const light = context.createRadialGradient(x, y, 2, x, y, width * 0.77);
    light.addColorStop(0, color);
    light.addColorStop(1, color + "00");
    context.fillStyle = light;
    context.fillRect(x - width / 2, y - height / 2, width, height);
  }
  const source = new CanvasTexture(canvas);
  source.mapping = EquirectangularReflectionMapping;
  source.colorSpace = SRGBColorSpace;
  const generator = new PMREMGenerator(renderer);
  try {
    return generator.fromEquirectangular(source);
  } finally {
    source.dispose();
    generator.dispose();
  }
}

function lightScene(scene, renderer) {
  renderer.toneMapping = AgXToneMapping;
  renderer.toneMappingExposure = 1.1;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = PCFShadowMap;
  scene.add(new HemisphereLight(0xe6f2ff, 0x7c6b54, 1.28));

  const key = new DirectionalLight(0xffecd4, 2.9);
  key.position.set(-3.8, 8, 6.5);
  key.castShadow = true;
  Object.assign(key.shadow.camera, {
    left: -7.6,
    right: 7.6,
    top: 6.8,
    bottom: -6.8,
    near: 0.6,
    far: 27,
  });
  const shadowSize = innerWidth > 700 ? 2048 : 1024;
  key.shadow.mapSize.set(shadowSize, shadowSize);
  key.shadow.normalBias = 0.017;
  key.shadow.radius = 3.4;
  const rim = new DirectionalLight(0xadd7ff, 2.1);
  rim.position.set(4.5, 6, -7);
  const fill = new DirectionalLight(0xcde3ff, 0.92);
  fill.position.set(2.8, 2, 7);
  scene.add(key, rim, fill);

  let environment;
  const backdrop = studioBackdrop();
  scene.background = backdrop;
  try {
    environment = reflectionStudio(renderer);
    scene.environment = environment.texture;
    scene.environmentIntensity = 0.57;
  } catch (error) {
    backdrop.dispose();
    key.shadow.dispose();
    throw error;
  }
  return () => {
    scene.background = null;
    scene.environment = null;
    backdrop.dispose();
    environment.dispose();
    key.shadow.dispose();
  };
}

export function mountMechanism(
  { element, props, signal, session, dockTools, language },
  createDemo,
) {
  const t = translateFor(language);
  const box = document.createElement("div");
  const shadow = box.attachShadow({ mode: "open" });
  const style = document.createElement("style");
  style.textContent = css;
  shadow.append(style);
  const region = document.createElement("div");
  region.className = "model";
  const stage = document.createElement("div");
  stage.className = "stage";
  stage.setAttribute("role", "img");
  const toolbar = document.createElement("div");
  toolbar.className = "toolbar";
  toolbar.setAttribute("role", "group");
  toolbar.setAttribute("aria-label", t("动画控制"));
  const caption = document.createElement("p");
  caption.className = "caption";
  region.append(stage, toolbar, caption);
  shadow.append(region);
  element.append(box);

  const saved = session?.load();
  let progress = 0;
  let choice = 0;
  let viewIndex = 0;
  let storedProgress = 0;
  let demo;
  let releaseLighting;
  let viewport;
  let cameraObserver;

  function persist() {
    session?.save({ version: 1, progress, choice, view: viewIndex });
    storedProgress = progress;
  }

  try {
    viewport = createThreeViewport({
      element: stage,
      signal,
      background: 0x1a2b37,
      onFrame: ({ delta }) => {
        progress = Math.min(1, progress + delta / demo.seconds);
        show();
        if (progress === 1) viewport.setPlaying(false);
        else if (progress - storedProgress > 0.04) persist();
      },
      onPlaybackChange: (playing) => {
        labelIcon(
          play,
          playing ? "pause" : "play",
          t(playing ? "暂停" : "播放"),
        );
        if (!playing) persist();
      },
    });
    releaseLighting = lightScene(viewport.scene, viewport.renderer);
    const world = new Group();
    viewport.scene.add(world);
    demo = createDemo(world, props, t);
    const scale = demo.scale ?? 1;
    world.scale.setScalar(scale);
    stage.setAttribute("aria-label", t(demo.title) + t("三维动画"));
    if (saved?.version === 1) {
      if (
        Number.isFinite(saved.progress) &&
        saved.progress >= 0 &&
        saved.progress <= 1
      ) {
        storedProgress = progress = saved.progress;
      }
      if (
        Number.isInteger(saved.choice) &&
        saved.choice >= 0 &&
        saved.choice < (demo.choices?.length ?? 0)
      ) {
        choice = saved.choice;
      }
      if (
        Number.isInteger(saved.view) &&
        saved.view >= 0 &&
        saved.view < demo.views.length
      ) {
        viewIndex = saved.view;
      }
    }
    const { camera, controls } = viewport;
    camera.near = 0.1;
    camera.far = 100;
    controls.minDistance = 1.8;
    controls.maxDistance = 48;
    controls.maxPolarAngle = Math.PI * 0.52;
    // Preserve a useful horizontal field of view on narrow readers.
    function fitCamera() {
      const aspect = stage.clientWidth / Math.max(stage.clientHeight, 1);
      const fovScale = Math.max(1, 1.55 / Math.max(aspect, 0.6));
      camera.fov =
        (Math.atan(Math.tan((19 * Math.PI) / 180) * fovScale) * 360) / Math.PI;
      camera.updateProjectionMatrix();
      viewport.render();
    }

    const shotTarget = new Vector3();
    const shotDelta = new Vector3();
    function setShot(reset) {
      const view = demo.views[viewIndex];
      if (!reset && !view.follow) return;
      shotTarget.set(
        ...(view.follow?.(progress) ??
          view.target ??
          demo.target ?? [0, 0.5, 0]),
      );
      shotTarget.multiplyScalar(scale);
      if (reset) {
        controls.target.copy(shotTarget);
        camera.position
          .set(...view.from)
          .multiplyScalar(scale)
          .add(shotTarget);
        controls.update();
      } else {
        camera.position.add(shotDelta.subVectors(shotTarget, controls.target));
        controls.target.copy(shotTarget);
      }
    }

    const play = iconButton(
      toolbar,
      "play",
      t("播放"),
      () => {
        if (viewport.playing) {
          viewport.setPlaying(false);
          return;
        }
        if (progress === 1) {
          progress = 0;
          show();
        }
        viewport.setPlaying(true);
      },
      signal,
    );

    iconButton(
      toolbar,
      "reset",
      t("回到起点"),
      () => {
        viewport.setPlaying(false);
        progress = 0;
        show();
        persist();
        viewport.render();
      },
      signal,
    );

    const slider = document.createElement("input");
    slider.type = "range";
    slider.className = "scrub";
    slider.setAttribute("aria-label", t("进度"));
    slider.min = "0";
    slider.max = "1000";
    toolbar.append(slider);

    selectSetting(
      toolbar,
      t("视角"),
      demo.views.map((view) => t(view.name)),
      viewIndex,
      (index) => {
        viewIndex = index;
        setShot(true);
        show();
        persist();
        viewport.render();
      },
      signal,
    );
    if (demo.choices) {
      selectSetting(
        toolbar,
        t(demo.choicesLabel ?? "显示"),
        demo.choices.map(t),
        choice,
        (index) => {
          if (index === choice) return;
          if (demo.restartOnChoice) {
            viewport.setPlaying(false);
            progress = 0;
          }
          choice = index;
          show();
          persist();
          viewport.render();
        },
        signal,
      );
    }

    if (dockTools) readerMenu(toolbar, dockTools, signal, t);

    slider.addEventListener(
      "input",
      () => {
        viewport.setPlaying(false);
        progress = Number(slider.value) / 1000;
        show();
        persist();
        viewport.render();
      },
      { signal },
    );

    function show() {
      demo.draw(progress, choice, viewIndex);
      setShot(false);
      slider.value = String(Math.round(progress * 1000));
      slider.setAttribute("aria-valuetext", Math.round(progress * 100) + "%");
      const note = t(demo.caption(progress, choice));
      if (caption.textContent !== note) caption.textContent = note;
    }

    show();
    setShot(true);
    fitCamera();
    cameraObserver = new ResizeObserver(fitCamera);
    cameraObserver.observe(stage);
    session?.describe(() => ({
      title: t(demo.title),
      parameters: {
        [t("进度")]: { value: Math.round(progress * 100), unit: "%" },
        [t("选项")]: t(demo.choices?.[choice] ?? "默认"),
      },
      readings: [t(demo.caption(progress, choice))],
      model: t(demo.conditions),
    }));
  } catch (error) {
    cameraObserver?.disconnect();
    releaseLighting?.();
    viewport?.dispose();
    box.remove();
    throw error;
  }

  return () => {
    cameraObserver?.disconnect();
    releaseLighting();
    viewport.dispose();
    box.remove();
  };
}

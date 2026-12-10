import {
  CanvasTexture,
  ConeGeometry,
  Mesh,
  MeshBasicMaterial,
  Sprite,
  SpriteMaterial,
  SRGBColorSpace,
  TubeGeometry,
  Vector3,
} from "@glenzli/markdown-book/three";
import { group } from "./geometry.js";

export function labelScale(element) {
  const width = element.parentElement?.clientWidth || 480;
  return Math.min(1.42, Math.max(1, 480 / width));
}

export function sceneLabel(
  parent,
  text,
  position,
  scale = 1,
  color = "#f4f9fb",
) {
  const canvas = document.createElement("canvas");
  const ctx = canvas.getContext("2d");
  const font = '600 42px system-ui, "PingFang SC", sans-serif';
  ctx.font = font;
  canvas.width = Math.ceil(ctx.measureText(text).width) + 34;
  canvas.height = 62;
  ctx.fillStyle = "#17252dec";
  ctx.beginPath();
  ctx.roundRect(0, 0, canvas.width, canvas.height, 11);
  ctx.fill();
  ctx.fillStyle = color;
  ctx.font = font;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText(text, canvas.width / 2, 33);
  const map = new CanvasTexture(canvas);
  map.colorSpace = SRGBColorSpace;
  const label = new Sprite(
    new SpriteMaterial({ map, depthTest: false, toneMapped: false }),
  );
  label.renderOrder = 3;
  label.position.set(...position);
  label.scale.set((canvas.width * scale) / 88, (canvas.height * scale) / 88, 1);
  parent.add(label);
  return label;
}

export function movingTrace(
  parent,
  curve,
  { color, radius, arrowSize, opacity = 0.66, count = 4 },
) {
  const container = group(parent);
  const stroke = new MeshBasicMaterial({
    color,
    opacity,
    transparent: opacity < 1,
    toneMapped: false,
  });
  const marker = new MeshBasicMaterial({ color, toneMapped: false });
  container.add(
    new Mesh(new TubeGeometry(curve, 90, radius, 6, false), stroke),
  );
  const shape = new ConeGeometry(arrowSize, arrowSize * 2.7, 12);
  const arrows = Array.from({ length: count }, () => {
    const arrow = new Mesh(shape, marker);
    container.add(arrow);
    return arrow;
  });
  const up = new Vector3(0, 1, 0);
  const direction = new Vector3();
  return {
    container,
    advance(phase) {
      for (const [i, arrow] of arrows.entries()) {
        const t = (phase + (i + 0.35) / count) % 1;
        curve.getPointAt(t, arrow.position);
        curve.getTangentAt(t, direction);
        arrow.quaternion.setFromUnitVectors(up, direction);
      }
    },
  };
}

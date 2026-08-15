import { camera } from "./core/camera";
import { renderer } from "./core/renderer";
import { objects } from "./objects";
import { renderTarget } from "./core/renderTarget";
import { threeSizes } from "./utils/sizes";
import { resources } from "../utils/resources";
import { raycast } from "./utils/raycast";

let canvas: HTMLCanvasElement | null = null;
let initialized = false;

const setup = (_canvas: HTMLCanvasElement) => {
  if (initialized) return;

  initialized = true;
  threeSizes.init(_canvas);
  camera.init();
  renderTarget.init();
  renderer.init(canvas);

  objects.init();
  raycast.init();
};

const init = (_canvas: HTMLCanvasElement) => {
  canvas = _canvas;

  if (resources.isReady) {
    setup(_canvas);
    return;
  }

  resources.once("ready", () => setup(_canvas));
};

const destroy = () => {
  threeSizes.destroy();
  renderTarget.destroy();
  renderer.destroy();
  objects.destroy();
  camera.destroy();
  canvas = null;
  initialized = false;
};

export const three = { init, destroy };

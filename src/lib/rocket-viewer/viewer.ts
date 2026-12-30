import {
  ACESFilmicToneMapping,
  AmbientLight,
  Box3,
  BoxGeometry,
  BufferGeometry,
  Color,
  DirectionalLight,
  Group,
  Line,
  LineDashedMaterial,
  Mesh,
  MeshBasicMaterial,
  MeshStandardMaterial,
  PerspectiveCamera,
  PMREMGenerator,
  Quaternion,
  Raycaster,
  Scene,
  Vector2,
  Vector3,
  WebGLRenderer,
  type Object3D,
  type Texture,
} from "three";
import type { ProjectModelLayout } from "@/content/projects";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";
import {
  choreographies,
  parseNodeName,
  ramp,
  type Choreography,
} from "@/lib/rocket-viewer/explode";

// Screen position of a part's callout, in CSS pixels from the canvas top-left corner
export interface CalloutPosition {
  x: number;
  y: number;
  side: "above" | "left";
  visible: boolean;
}

interface RocketViewerOptions {
  canvas: HTMLCanvasElement;
  layout: ProjectModelLayout;
  accent: string;
  reducedMotion: boolean;
  onSelect: (id: string | null) => void;
  onProgress: (progress: number) => void;
  onCallouts: (positions: ReadonlyMap<string, CalloutPosition>) => void;
}

interface PartNode {
  id: string;
  name: string;
  object: Object3D;
  home: Vector3;
  radial: Vector3;
  corners: Vector3[];
  offset: Vector3;
}

// One paint or finish on a part. A part can have several, such as white body and blue tail
interface PartMaterial {
  material: MeshStandardMaterial;
  base: Color;
  brightness: number;
}

const FIELD_OF_VIEW = 26;
const EXPLODE_SECONDS = 5;
const CAMERA_RATE = 7;
const DIM_BRIGHTNESS = 0.14;
const MAX_ZOOM = 4;
const MAX_PITCH = 1.35;
const CLICK_TOLERANCE_PX = 6;
const CALLOUT_GAP_PX = 24;
const HOME_ANGLES = {
  landscape: { yaw: -0.42, pitch: 0.2 },
  portrait: { yaw: 0.24, pitch: 0.24 },
} as const;

// Lay the rocket along the longer side of the canvas: nose left on wide screens, nose up
// on tall ones. A plain quarter turn keeps the painted side facing the viewer in both.
const LANDSCAPE = new Quaternion().setFromAxisAngle(
  new Vector3(0, 0, 1),
  Math.PI / 2
);
const PORTRAIT = new Quaternion();

// Studio reflections: long soft strips read well on tubes and keep dark parts visible on black
function createEnvironment(renderer: WebGLRenderer): Texture {
  const studio = new Scene();
  const box = new BoxGeometry();
  const materials: MeshBasicMaterial[] = [];
  const addPanel = (
    intensity: number,
    position: [number, number, number],
    scale: [number, number, number]
  ) => {
    const material = new MeshBasicMaterial();
    material.color.setScalar(intensity);
    materials.push(material);
    const panel = new Mesh(box, material);
    panel.position.set(...position);
    panel.scale.set(...scale);
    panel.lookAt(0, 0, 0);
    studio.add(panel);
  };

  addPanel(6, [0, 9, 3], [16, 2.4, 0.1]);
  addPanel(3, [-9, 1, 4], [2, 14, 0.1]);
  addPanel(3.5, [9, 2, -3], [2, 14, 0.1]);
  addPanel(1.2, [0, -8, 5], [16, 2, 0.1]);
  addPanel(0.55, [0, 1, 11], [14, 8, 0.1]);

  const generator = new PMREMGenerator(renderer);
  const texture = generator.fromScene(studio, 0.03).texture;
  generator.dispose();
  box.dispose();
  materials.forEach((material) => material.dispose());
  return texture;
}

// Imperative three.js scene behind RocketExplorer. Renders only when something changes.
export class RocketViewer {
  private readonly options: RocketViewerOptions;
  private readonly choreography: Choreography;
  private readonly renderer: WebGLRenderer;
  private readonly scene = new Scene();
  private readonly camera = new PerspectiveCamera(FIELD_OF_VIEW, 1, 0.04, 50);
  private readonly rocket = new Group();
  private readonly environment: Texture;
  private readonly accent: Color;
  private readonly parts: PartNode[] = [];
  private readonly materials = new Map<string, PartMaterial[]>();
  private readonly centreLines: Line[] = [];
  private readonly centreLineMaterial: LineDashedMaterial;
  private readonly raycaster = new Raycaster();
  private readonly resizeObserver: ResizeObserver;
  private readonly abort = new AbortController();

  private width = 1;
  private height = 1;
  private portrait = false;
  private progress = 0;
  private targetProgress: number | null = null;
  private yaw: number = HOME_ANGLES.landscape.yaw;
  private pitch: number = HOME_ANGLES.landscape.pitch;
  private zoom = 1;
  private selected: string | null = null;
  private hovered: string | null = null;
  // Camera position expressed in its own right / up / back axes
  private readonly pose = new Vector3();
  private hasPose = false;
  private frame = 0;
  private lastTime = 0;
  private disposed = false;

  constructor(options: RocketViewerOptions) {
    this.options = options;
    this.choreography = choreographies[options.layout];
    this.renderer = new WebGLRenderer({
      canvas: options.canvas,
      antialias: true,
      alpha: true,
    });
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    this.renderer.toneMapping = ACESFilmicToneMapping;

    this.environment = createEnvironment(this.renderer);
    this.accent = new Color(options.accent);
    this.centreLineMaterial = new LineDashedMaterial({
      color: this.accent,
      dashSize: 0.035,
      gapSize: 0.014,
      transparent: true,
      opacity: 0,
    });

    const key = new DirectionalLight(0xffffff, 1.1);
    key.position.set(-2, 4, 5);
    const rim = new DirectionalLight(0xffffff, 1.4);
    rim.position.set(3, 2, -5);
    this.scene.add(this.rocket, key, rim, new AmbientLight(0xffffff, 0.12));

    this.listen();
    this.resizeObserver = new ResizeObserver(() => this.resize());
    this.resizeObserver.observe(options.canvas);
  }

  async load(url: string): Promise<void> {
    const gltf = await new GLTFLoader().loadAsync(url);
    if (this.disposed) return;

    gltf.scene.updateMatrixWorld(true);
    for (const object of [...gltf.scene.children]) this.addPart(object);

    this.choreography.centreLines.forEach(([start, end]) => {
      const line = new Line(
        new BufferGeometry().setFromPoints([
          new Vector3(0, start, 0),
          new Vector3(0, end, 0),
        ]),
        this.centreLineMaterial
      );
      line.computeLineDistances();
      this.centreLines.push(line);
      this.rocket.add(line);
    });

    this.resize();
    this.resetAngles();
    this.renderNow();
  }

  // Play to fully assembled (0) or fully exploded (1)
  animateTo(progress: number): void {
    if (this.options.reducedMotion) {
      this.setProgress(progress);
      return;
    }
    this.targetProgress = progress;
    this.invalidate();
  }

  // Jump straight to a timeline position, used while the slider is dragged
  setProgress(progress: number): void {
    this.targetProgress = null;
    this.progress = progress;
    this.options.onProgress(progress);
    this.invalidate();
  }

  select(id: string | null): void {
    if (this.selected === id) return;
    this.selected = id;
    this.zoom = 1;
    this.invalidate();
  }

  zoomBy(factor: number): void {
    this.zoom = Math.min(MAX_ZOOM, Math.max(1, this.zoom * factor));
    this.invalidate();
  }

  rotateBy(yaw: number, pitch: number): void {
    this.yaw += yaw;
    this.pitch = Math.min(MAX_PITCH, Math.max(-MAX_PITCH, this.pitch + pitch));
    this.invalidate();
  }

  resetView(): void {
    this.zoom = 1;
    this.resetAngles();
    this.invalidate();
  }

  dispose(): void {
    this.disposed = true;
    cancelAnimationFrame(this.frame);
    this.abort.abort();
    this.resizeObserver.disconnect();
    this.rocket.traverse((object) => {
      if (object instanceof Mesh || object instanceof Line) {
        object.geometry.dispose();
      }
    });
    this.materials.forEach((entries) =>
      entries.forEach(({ material }) => {
        material.map?.dispose();
        material.dispose();
      })
    );
    this.centreLineMaterial.dispose();
    this.environment.dispose();
    this.renderer.dispose();
  }

  private addPart(object: Object3D): void {
    const { id } = parseNodeName(object.name);
    const box = new Box3().setFromObject(object, true);
    const home = object.position.clone();
    const entries = this.materials.get(id) ?? [];
    this.materials.set(id, entries);

    object.traverse((child) => {
      if (!(child instanceof Mesh)) return;
      const material = child.material as MeshStandardMaterial;
      child.userData.partId = id;
      // Repeated parts, such as the four fins, share their materials
      if (entries.some((entry) => entry.material === material)) return;
      material.envMap = this.environment;
      if (material.map) {
        material.map.anisotropy = this.renderer.capabilities.getMaxAnisotropy();
      }
      entries.push({ material, base: material.color.clone(), brightness: 1 });
    });

    this.parts.push({
      id,
      name: object.name,
      object,
      home,
      radial: new Vector3(home.x, 0, home.z).normalize(),
      corners: [0, 1, 2, 3, 4, 5, 6, 7].map(
        (bits) =>
          new Vector3(
            bits & 1 ? box.max.x : box.min.x,
            bits & 2 ? box.max.y : box.min.y,
            bits & 4 ? box.max.z : box.min.z
          )
      ),
      offset: new Vector3(),
    });
    this.rocket.add(object);
  }

  private listen(): void {
    const { canvas } = this.options;
    const { signal } = this.abort;
    let drag: { id: number; x: number; y: number; moved: number } | null = null;

    canvas.addEventListener(
      "pointerdown",
      (event) => {
        if (!event.isPrimary || event.button !== 0) return;
        drag = {
          id: event.pointerId,
          x: event.clientX,
          y: event.clientY,
          moved: 0,
        };
        canvas.setPointerCapture(event.pointerId);
      },
      { signal }
    );
    canvas.addEventListener(
      "pointermove",
      (event) => {
        if (!drag || drag.id !== event.pointerId) {
          if (event.pointerType === "mouse") this.hover(this.pick(event));
          return;
        }
        const dx = event.clientX - drag.x;
        const dy = event.clientY - drag.y;
        drag.x = event.clientX;
        drag.y = event.clientY;
        drag.moved += Math.abs(dx) + Math.abs(dy);
        if (drag.moved < CLICK_TOLERANCE_PX) return;
        this.rotateBy(dx * 0.007, dy * 0.007);
      },
      { signal }
    );
    canvas.addEventListener(
      "pointerup",
      (event) => {
        if (!drag || drag.id !== event.pointerId) return;
        const isClick = drag.moved < CLICK_TOLERANCE_PX;
        drag = null;
        if (!isClick) return;
        this.options.onSelect(this.pick(event));
      },
      { signal }
    );
    canvas.addEventListener("pointercancel", () => (drag = null), { signal });
    canvas.addEventListener("pointerleave", () => this.hover(null), { signal });
  }

  private pick(event: PointerEvent): string | null {
    const rect = this.options.canvas.getBoundingClientRect();
    this.raycaster.setFromCamera(
      new Vector2(
        ((event.clientX - rect.left) / rect.width) * 2 - 1,
        1 - ((event.clientY - rect.top) / rect.height) * 2
      ),
      this.camera
    );
    const hit = this.raycaster.intersectObjects(
      this.parts.map((part) => part.object)
    )[0];
    return (hit?.object.userData.partId as string | undefined) ?? null;
  }

  private hover(id: string | null): void {
    if (this.hovered === id) return;
    this.hovered = id;
    this.options.canvas.style.cursor = id ? "pointer" : "grab";
    this.invalidate();
  }

  private resize(): void {
    const { clientWidth, clientHeight } = this.options.canvas;
    if (clientWidth === 0 || clientHeight === 0) return;
    this.width = clientWidth;
    this.height = clientHeight;
    this.renderer.setSize(clientWidth, clientHeight, false);
    this.camera.aspect = clientWidth / clientHeight;
    this.camera.updateProjectionMatrix();

    const portrait = clientHeight > clientWidth;
    if (portrait !== this.portrait) {
      this.portrait = portrait;
      this.resetAngles();
      this.hasPose = false;
    }
    // Redraw in the same frame: resizing a canvas clears it
    if (this.parts.length > 0) this.renderNow();
  }

  private resetAngles(): void {
    const home = this.portrait ? HOME_ANGLES.portrait : HOME_ANGLES.landscape;
    this.yaw = home.yaw;
    this.pitch = home.pitch;
  }

  private invalidate(): void {
    if (this.frame || this.disposed || this.parts.length === 0) return;
    this.lastTime = performance.now();
    this.frame = requestAnimationFrame(this.tick);
  }

  private renderNow(): void {
    this.update(0);
    this.renderer.render(this.scene, this.camera);
  }

  private readonly tick = (time: number): void => {
    this.frame = 0;
    const delta = Math.min(0.05, Math.max(0, (time - this.lastTime) / 1000));
    this.lastTime = time;
    const isMoving = this.update(delta);
    this.renderer.render(this.scene, this.camera);
    if (isMoving && !this.disposed) {
      this.frame = requestAnimationFrame(this.tick);
    }
  };

  // Advance every animation by delta seconds and report whether another frame is needed
  private update(delta: number): boolean {
    let isMoving = this.advanceTimeline(delta);
    this.placeParts();
    isMoving = this.updateMaterials(delta) || isMoving;
    isMoving = this.updateCamera(delta) || isMoving;
    this.updateCallouts();
    // A zero-length first tick still needs a follow-up frame to make progress
    return isMoving;
  }

  private advanceTimeline(delta: number): boolean {
    if (this.targetProgress === null) return false;
    const step = delta / EXPLODE_SECONDS;
    const remaining = this.targetProgress - this.progress;
    if (Math.abs(remaining) <= step) {
      this.progress = this.targetProgress;
      this.targetProgress = null;
    } else {
      this.progress += Math.sign(remaining) * step;
    }
    this.options.onProgress(this.progress);
    return this.targetProgress !== null;
  }

  private placeParts(): void {
    this.rocket.quaternion.copy(this.portrait ? PORTRAIT : LANDSCAPE);
    this.rocket.updateMatrixWorld();
    // Rows stack downwards on wide screens and to the right on tall ones
    const { rowSpacing, getPartOffset } = this.choreography;
    const rowStep = this.portrait ? rowSpacing : -rowSpacing;
    for (const part of this.parts) {
      const { axial, row, radial } = getPartOffset(part.name, this.progress);
      part.offset
        .copy(part.radial)
        .multiplyScalar(radial)
        .add(new Vector3(row * rowStep, axial, 0));
      part.object.position.copy(part.home).add(part.offset);
    }
    this.centreLineMaterial.opacity =
      0.55 * ramp(this.progress, 0.9, 1) * (this.selected ? 0.35 : 1);
    this.centreLines.forEach((line, row) => {
      line.position.x = row * rowStep;
      line.visible = this.centreLineMaterial.opacity > 0.01;
    });
  }

  private updateMaterials(delta: number): boolean {
    let isMoving = false;
    const blend = this.options.reducedMotion ? 1 : 1 - Math.exp(-9 * delta);
    this.materials.forEach((entries, id) => {
      const target = this.selected && this.selected !== id ? DIM_BRIGHTNESS : 1;
      for (const entry of entries) {
        entry.brightness += (target - entry.brightness) * blend;
        if (Math.abs(target - entry.brightness) < 0.004) {
          entry.brightness = target;
        } else {
          isMoving = true;
        }
        entry.material.color.copy(entry.base).multiplyScalar(entry.brightness);
        entry.material.envMapIntensity = entry.brightness;
        entry.material.emissive.copy(this.accent);
        entry.material.emissiveIntensity =
          this.hovered === id && this.selected !== id ? 0.14 : 0;
      }
    });
    return isMoving;
  }

  // Corners of a set of parts after exploding, in world space
  private worldCorners(parts: readonly PartNode[]): Vector3[] {
    return parts.flatMap((part) =>
      part.corners.map((corner) =>
        corner.clone().add(part.offset).applyQuaternion(this.rocket.quaternion)
      )
    );
  }

  // Frame the visible parts exactly, whatever the angle, explode stage, or canvas shape
  private updateCamera(delta: number): boolean {
    this.camera.rotation.set(-this.pitch, -this.yaw, 0, "YXZ");
    const right = new Vector3(1, 0, 0).applyQuaternion(this.camera.quaternion);
    const up = new Vector3(0, 1, 0).applyQuaternion(this.camera.quaternion);
    const back = new Vector3(0, 0, 1).applyQuaternion(this.camera.quaternion);

    const focus = this.selected
      ? this.parts.filter((part) => part.id === this.selected)
      : this.parts;
    const slopeY = Math.tan((FIELD_OF_VIEW * Math.PI) / 360);
    const slopeX = slopeY * this.camera.aspect;
    const fillX = slopeX * (this.selected ? 0.66 : this.portrait ? 0.8 : 0.92);
    const fillY = slopeY * (this.selected ? 0.55 : this.portrait ? 0.92 : 0.8);

    let left = -Infinity;
    let rightEdge = -Infinity;
    let bottom = -Infinity;
    let top = -Infinity;
    let near = -Infinity;
    let far = Infinity;
    for (const corner of this.worldCorners(focus)) {
      const x = corner.dot(right);
      const y = corner.dot(up);
      const z = corner.dot(back);
      rightEdge = Math.max(rightEdge, x + z * fillX);
      left = Math.max(left, -x + z * fillX);
      top = Math.max(top, y + z * fillY);
      bottom = Math.max(bottom, -y + z * fillY);
      near = Math.max(near, z);
      far = Math.min(far, z);
    }

    const middle = (near + far) / 2;
    const distance = Math.max(
      (rightEdge + left) / (2 * fillX),
      (top + bottom) / (2 * fillY)
    );
    const target = new Vector3(
      (rightEdge - left) / 2,
      (top - bottom) / 2,
      Math.max(near + 0.05, middle + (distance - middle) / this.zoom)
    );

    let isMoving = false;
    if (!this.hasPose || this.options.reducedMotion) {
      this.pose.copy(target);
      this.hasPose = true;
    } else {
      this.pose.lerp(target, 1 - Math.exp(-CAMERA_RATE * delta));
      if (this.pose.distanceTo(target) < 0.0005) this.pose.copy(target);
      else isMoving = true;
    }

    this.camera.position
      .set(0, 0, 0)
      .addScaledVector(right, this.pose.x)
      .addScaledVector(up, this.pose.y)
      .addScaledVector(back, this.pose.z);
    this.camera.updateMatrixWorld();
    return isMoving;
  }

  // Project each part's bounds to pixels so the HTML callouts can follow it
  private updateCallouts(): void {
    const positions = new Map<string, CalloutPosition>();
    const isOpen = this.progress > 0.97;

    for (const id of this.materials.keys()) {
      const nodes = this.parts.filter((part) => part.id === id);
      // Fins sit around the body, so point at whichever one is highest on screen
      const groups = id === "fin" ? nodes.map((node) => [node]) : [nodes];
      const boxes = groups.map((group) => this.screenBox(group));
      const box = boxes.reduce((best, next) =>
        (this.portrait ? next.left < best.left : next.top < best.top)
          ? next
          : best
      );
      // Name tags are wide, so a selected part always gets its tag above it
      const side = this.portrait && this.selected !== id ? "left" : "above";
      const x =
        side === "left"
          ? box.left - CALLOUT_GAP_PX
          : (box.left + box.right) / 2;
      const y =
        side === "left" ? (box.top + box.bottom) / 2 : box.top - CALLOUT_GAP_PX;
      const isInside =
        x > 12 && x < this.width - 12 && y > 12 && y < this.height - 12;
      positions.set(id, {
        x,
        y,
        side,
        visible: isInside && (this.selected ? this.selected === id : isOpen),
      });
    }
    this.options.onCallouts(positions);
  }

  private screenBox(parts: readonly PartNode[]) {
    const box = {
      left: Infinity,
      right: -Infinity,
      top: Infinity,
      bottom: -Infinity,
    };
    for (const corner of this.worldCorners(parts)) {
      corner.project(this.camera);
      const x = ((corner.x + 1) / 2) * this.width;
      const y = ((1 - corner.y) / 2) * this.height;
      box.left = Math.min(box.left, x);
      box.right = Math.max(box.right, x);
      box.top = Math.min(box.top, y);
      box.bottom = Math.max(box.bottom, y);
    }
    return box;
  }
}

"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
  type KeyboardEvent,
} from "react";
import Image from "next/image";
import { Maximize, Minimize, Minus, Plus, RotateCcw } from "lucide-react";
import { usePreferences } from "@/components/providers/PreferencesProvider";
import { Button } from "@/components/ui/Button";
import type { ProjectModel, ProjectModelPart } from "@/content/projects";
import { choreographies } from "@/lib/rocket-viewer/explode";
import type { RocketViewer } from "@/lib/rocket-viewer/viewer";
import { cn } from "@/lib/utils";

interface RocketExplorerProps {
  name: string;
  model: ProjectModel;
}

type ViewerStatus = "idle" | "ready" | "unsupported" | "failed";

const KEY_ROTATE_STEP = 0.16;
const KEY_ROTATIONS: Record<string, [number, number]> = {
  ArrowLeft: [-KEY_ROTATE_STEP, 0],
  ArrowRight: [KEY_ROTATE_STEP, 0],
  ArrowUp: [0, -KEY_ROTATE_STEP],
  ArrowDown: [0, KEY_ROTATE_STEP],
};
const STATUS_MESSAGES: Partial<Record<ViewerStatus, string>> = {
  unsupported:
    "The 3D view needs WebGL, which is off in this browser. Every part is listed below.",
  failed: "The 3D model didn't load. Check your connection and try again.",
};

function hasWebGl(): boolean {
  try {
    return Boolean(document.createElement("canvas").getContext("webgl2"));
  } catch {
    return false;
  }
}

function subscribeToFullscreen(onChange: () => void): () => void {
  document.addEventListener("fullscreenchange", onChange);
  return () => document.removeEventListener("fullscreenchange", onChange);
}

function PartDetails({
  part,
  hasModel,
  onClear,
}: {
  part: ProjectModelPart | undefined;
  hasModel: boolean;
  onClear: () => void;
}) {
  if (!part) {
    return (
      <div className="rounded-md bg-surface p-5">
        <p className="mb-2 font-mono text-xs font-semibold uppercase tracking-widest text-hero-brand">
          Part inspector
        </p>
        <p className="text-sm leading-relaxed text-text/85">
          {hasModel
            ? "Drag the model to rotate it. Choose a part to zoom in on it and see its size and what it does."
            : "Choose a part to see its size and what it does."}
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-3 rounded-md bg-surface p-5">
      <h3 className="font-display text-base font-semibold text-hero-brand">
        {part.name}
        {part.quantity > 1 && (
          <span className="text-accent"> ×{part.quantity}</span>
        )}
      </h3>
      <p className="text-sm leading-relaxed text-text/90">{part.description}</p>
      <dl className="grid grid-cols-[auto_1fr] gap-x-4 gap-y-2 border-t border-border pt-3 text-sm">
        <dt className="font-mono text-xs uppercase tracking-wider text-[var(--rank-cyan)]">
          Size
        </dt>
        <dd className="text-text">{part.size}</dd>
        {part.material && (
          <>
            <dt className="font-mono text-xs uppercase tracking-wider text-[var(--rank-gold)]">
              Material
            </dt>
            <dd className="text-text">{part.material}</dd>
          </>
        )}
      </dl>
      <Button variant="link" onClick={onClear} className="min-h-11 text-xs">
        {hasModel ? "Show all parts" : "Clear"}
      </Button>
    </div>
  );
}

// Interactive exploded 3D model with numbered callouts, an explode slider, and a parts list
export function RocketExplorer({ name, model }: RocketExplorerProps) {
  const { shouldReduceMotion } = usePreferences();
  const frameRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const sliderRef = useRef<HTMLInputElement>(null);
  const viewerRef = useRef<RocketViewer | null>(null);
  const calloutRefs = useRef(new Map<string, HTMLButtonElement>());

  const [isNear, setIsNear] = useState(false);
  const [attempt, setAttempt] = useState(0);
  const [status, setStatus] = useState<ViewerStatus>("idle");
  const [isExploded, setIsExploded] = useState(false);
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const isFullscreen = useSyncExternalStore(
    subscribeToFullscreen,
    () =>
      document.fullscreenElement !== null &&
      document.fullscreenElement === frameRef.current,
    () => false
  );
  const canFullscreen = useSyncExternalStore(
    subscribeToFullscreen,
    () => Boolean(document.fullscreenEnabled),
    () => false
  );

  const isReady = status === "ready";
  const message = STATUS_MESSAGES[status];
  const selectedPart = model.parts.find((part) => part.id === selectedId);

  // Selecting an inner part opens the model first, because it is hidden while assembled
  const { outerParts } = choreographies[model.layout];
  const selectPart = useCallback(
    (id: string | null) => {
      const viewer = viewerRef.current;
      setSelectedId(id);
      viewer?.select(id);
      if (id && !outerParts.has(id)) {
        setIsExploded(true);
        viewer?.animateTo(1);
      }
    },
    [outerParts]
  );

  // Wait until the visitor scrolls near the viewer before downloading three.js and the model
  useEffect(() => {
    const frame = frameRef.current;
    if (!frame) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return;
        setIsNear(true);
        observer.disconnect();
      },
      { rootMargin: "400px 0px" }
    );
    observer.observe(frame);
    return () => observer.disconnect();
  }, []);

  // Own the three.js scene for as long as this component is mounted
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!isNear || !canvas) return;
    let isCancelled = false;
    let viewer: RocketViewer | null = null;

    const start = async () => {
      if (!hasWebGl()) {
        setStatus("unsupported");
        return;
      }
      try {
        const { RocketViewer: Viewer } =
          await import("@/lib/rocket-viewer/viewer");
        if (isCancelled) return;
        viewer = new Viewer({
          canvas,
          layout: model.layout,
          accent: getComputedStyle(document.documentElement)
            .getPropertyValue("--accent")
            .trim(),
          reducedMotion: shouldReduceMotion,
          onSelect: selectPart,
          onProgress: (progress) => {
            if (sliderRef.current) sliderRef.current.value = String(progress);
          },
          onCallouts: (positions) => {
            positions.forEach(({ x, y, side, visible }, id) => {
              const callout = calloutRefs.current.get(id);
              if (!callout) return;
              callout.style.transform = `translate(${x}px, ${y}px) translate(-50%, -50%)`;
              callout.dataset.visible = String(visible);
              callout.dataset.side = side;
            });
          },
        });
        await viewer.load(model.src);
        if (isCancelled) return;
        viewerRef.current = viewer;
        setStatus("ready");
      } catch {
        if (isCancelled) return;
        viewer?.dispose();
        viewer = null;
        setStatus("failed");
      }
    };
    void start();

    return () => {
      isCancelled = true;
      viewerRef.current = null;
      viewer?.dispose();
      setStatus("idle");
      setIsExploded(false);
      setSelectedId(null);
    };
  }, [
    attempt,
    isNear,
    model.layout,
    model.src,
    selectPart,
    shouldReduceMotion,
  ]);

  // On small screens the list sits below the model, so bring the model back into view
  const selectFromList = (id: string | null) => {
    selectPart(id);
    if (id) frameRef.current?.scrollIntoView({ block: "nearest" });
  };

  const toggleExploded = () => {
    const next = !isExploded;
    setIsExploded(next);
    if (!next) selectPart(null);
    viewerRef.current?.animateTo(next ? 1 : 0);
  };

  const scrub = (value: number) => {
    setIsExploded(value > 0.5);
    viewerRef.current?.setProgress(value);
  };

  const toggleFullscreen = () => {
    const action = isFullscreen
      ? document.exitFullscreen()
      : frameRef.current?.requestFullscreen();
    // The browser may refuse, for example inside an embedded page; the inline view still works
    action?.catch(() => undefined);
  };

  const rotateWithKeys = (event: KeyboardEvent<HTMLDivElement>) => {
    const rotation = KEY_ROTATIONS[event.key];
    if (!rotation || event.target !== event.currentTarget) return;
    event.preventDefault();
    viewerRef.current?.rotateBy(...rotation);
  };

  return (
    <div className="space-y-6">
      <div
        ref={frameRef}
        className={cn(
          "flex flex-col overflow-hidden bg-surface",
          !isFullscreen && "rounded-md"
        )}
      >
        <div
          role="group"
          aria-label={`3D model of ${name}. Use the arrow keys to rotate it.`}
          tabIndex={isReady ? 0 : undefined}
          onKeyDown={rotateWithKeys}
          className={cn(
            "relative overflow-hidden focus-visible:-outline-offset-2",
            isFullscreen ? "min-h-0 flex-1" : "aspect-[2/3] sm:aspect-video"
          )}
        >
          <div
            className={cn(
              "absolute inset-0 transition-opacity duration-500",
              isReady ? "opacity-0" : "opacity-100"
            )}
          >
            <Image
              src={model.posterPortrait}
              alt={isReady ? "" : name}
              fill
              sizes="100vw"
              className="object-contain sm:hidden"
            />
            <Image
              src={model.posterLandscape}
              alt={isReady ? "" : name}
              fill
              sizes="(min-width: 1024px) 66vw, 100vw"
              className="hidden object-contain sm:block"
            />
          </div>

          <canvas
            ref={canvasRef}
            aria-hidden="true"
            className={cn(
              "absolute inset-0 h-full w-full cursor-grab touch-pan-y transition-opacity duration-500 active:cursor-grabbing",
              isReady ? "opacity-100" : "opacity-0"
            )}
          />

          {/* Mouse shortcut only: the parts list below offers the same choices to everyone */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
          >
            {model.parts.map((part, index) => {
              const isSelected = part.id === selectedId;
              return (
                <button
                  key={part.id}
                  ref={(element) => {
                    if (element) calloutRefs.current.set(part.id, element);
                    else calloutRefs.current.delete(part.id);
                  }}
                  type="button"
                  tabIndex={-1}
                  data-visible="false"
                  onClick={() => selectPart(isSelected ? null : part.id)}
                  className={cn(
                    "rocket-callout absolute top-0 left-0 flex h-6 min-w-6 items-center justify-center rounded-full border bg-bg text-xs leading-none whitespace-nowrap tabular-nums",
                    isSelected
                      ? // Neutral border instead of orange border (was border-accent)
                        "border-text px-3 text-text"
                      : "border-text/50 text-text hover:border-text hover:text-accent"
                  )}
                >
                  {isSelected ? part.name : index + 1}
                </button>
              );
            })}
          </div>

          {message && (
            <div
              role="status"
              className="absolute inset-x-0 bottom-0 flex flex-wrap items-center justify-center gap-4 bg-bg/80 p-4 text-center text-sm text-text"
            >
              <p>{message}</p>
              {status === "failed" && (
                <Button
                  variant="secondary"
                  size="sm"
                  onClick={() => {
                    setStatus("idle");
                    setAttempt((count) => count + 1);
                  }}
                >
                  Try again
                </Button>
              )}
            </div>
          )}
        </div>

        {status !== "unsupported" && (
          <div className="flex flex-wrap items-center justify-between gap-x-5 gap-y-3 border-t border-border p-4">
            <Button
              onClick={toggleExploded}
              disabled={!isReady}
              className="w-36 justify-center"
            >
              {isExploded ? "Assemble" : "Explode"}
            </Button>

            <div className="flex gap-2 sm:order-last">
              <Button
                variant="icon"
                ariaLabel="Zoom out"
                disabled={!isReady}
                onClick={() => viewerRef.current?.zoomBy(1 / 1.4)}
              >
                <Minus aria-hidden="true" className="h-4 w-4" />
              </Button>
              <Button
                variant="icon"
                ariaLabel="Zoom in"
                disabled={!isReady}
                onClick={() => viewerRef.current?.zoomBy(1.4)}
              >
                <Plus aria-hidden="true" className="h-4 w-4" />
              </Button>
              <Button
                variant="icon"
                ariaLabel="Reset view"
                disabled={!isReady}
                onClick={() => {
                  selectPart(null);
                  viewerRef.current?.resetView();
                }}
              >
                <RotateCcw aria-hidden="true" className="h-4 w-4" />
              </Button>
              {canFullscreen && (
                <div className="hidden sm:block">
                  <Button
                    variant="icon"
                    ariaLabel={
                      isFullscreen ? "Exit full screen" : "View full screen"
                    }
                    disabled={!isReady}
                    onClick={toggleFullscreen}
                  >
                    {isFullscreen ? (
                      <Minimize aria-hidden="true" className="h-4 w-4" />
                    ) : (
                      <Maximize aria-hidden="true" className="h-4 w-4" />
                    )}
                  </Button>
                </div>
              )}
            </div>

            <input
              ref={sliderRef}
              type="range"
              min={0}
              max={1}
              step={0.001}
              defaultValue={0}
              disabled={!isReady}
              aria-label="How far the model is taken apart"
              onChange={(event) => scrub(Number(event.target.value))}
              className="order-first h-11 w-full cursor-pointer sm:order-none sm:w-auto sm:min-w-48 sm:flex-1 accent-accent disabled:cursor-not-allowed disabled:opacity-50"
            />
          </div>
        )}
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div
          aria-live="polite"
          className="lg:order-last lg:col-span-5 lg:min-h-56"
        >
          <PartDetails
            part={selectedPart}
            hasModel={status !== "unsupported"}
            onClear={() => selectPart(null)}
          />
        </div>

        <ol
          aria-label={`Parts of ${name}`}
          className={cn(
            "grid grid-cols-1 content-start gap-x-6 lg:col-span-7",
            model.parts.length > 5 &&
              "sm:grid-flow-col sm:grid-cols-2 sm:grid-rows-5"
          )}
        >
          {model.parts.map((part, index) => {
            const isSelected = part.id === selectedId;
            return (
              <li key={part.id} className="border-t border-border">
                <button
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => selectFromList(isSelected ? null : part.id)}
                  className={cn(
                    "flex min-h-11 w-full items-center gap-3 py-2 text-left text-sm transition-colors duration-200",
                    isSelected
                      ? "font-semibold text-accent"
                      : "text-text hover:text-hero-brand"
                  )}
                >
                  <span
                    className={cn(
                      "w-5 shrink-0 font-mono text-xs tabular-nums",
                      isSelected ? "text-accent" : "text-hero-brand"
                    )}
                  >
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="flex-1">{part.name}</span>
                  {part.quantity > 1 && (
                    <span className="font-mono text-xs text-[var(--rank-cyan)]">
                      ×{part.quantity}
                    </span>
                  )}
                </button>
              </li>
            );
          })}
        </ol>
      </div>
    </div>
  );
}

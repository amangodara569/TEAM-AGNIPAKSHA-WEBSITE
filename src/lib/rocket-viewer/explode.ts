import type { ProjectModelLayout } from "@/content/projects";

// Exploded-view choreography. All lengths are metres in the model's own frame:
// `axial` runs along the body (positive towards the nose), `row` counts how many rows
// a part has moved away from the first one, and `radial` pushes fins outwards.
export interface PartOffset {
  axial: number;
  row: number;
  radial: number;
}

export interface Choreography {
  // Distance between neighbouring rows
  rowSpacing: number;
  // Where each row's centre line starts and ends along the body axis
  centreLines: readonly (readonly [number, number])[];
  // Parts visible while assembled; choosing any other part explodes the model first
  outerParts: ReadonlySet<string>;
  // Where a part sits at timeline position t (0 assembled, 1 exploded)
  getPartOffset: (nodeName: string, t: number) => PartOffset;
}

// Ease a sub-range of the 0..1 timeline so each stage starts and stops softly
export function ramp(t: number, start: number, end: number): number {
  const x = Math.min(1, Math.max(0, (t - start) / (end - start)));
  return x * x * (3 - 2 * x);
}

function mix(from: number, to: number, amount: number): number {
  return from + (to - from) * amount;
}

// Split a node name such as "grain-4" into its part id and 1-based index from the nose
export function parseNodeName(name: string): { id: string; index: number } {
  const match = /^(.+)-(\d+)$/.exec(name);
  return match
    ? { id: match[1], index: Number(match[2]) }
    : { id: name, index: 1 };
}

const RING_TARGETS = [0.191, 0.311, 0.371];
const GRAIN_COUNT = 6;

// Full rocket. Stages follow real
// disassembly order, so no part ever passes through the wall of another:
// airframe opens, motor slides out aft, core slides out of the casing, core spreads.
function getRocketPartOffset(nodeName: string, t: number): PartOffset {
  const { id, index } = parseNodeName(nodeName);

  switch (id) {
    case "lower":
      return { axial: 0, row: 0, radial: 0 };
    case "nose":
      return { axial: 0.2 * ramp(t, 0, 0.2), row: 0, radial: 0 };
    case "upper":
      return { axial: 0.1 * ramp(t, 0.04, 0.22), row: 0, radial: 0 };
    case "fin":
      return { axial: 0, row: 0, radial: 0.07 * ramp(t, 0.02, 0.2) };
  }

  // The whole motor leaves through the back, drops one row, then moves level with the body
  const motorAxial = -0.93 * ramp(t, 0.12, 0.4) + 1.616 * ramp(t, 0.44, 0.62);
  const motorRow = ramp(t, 0.38, 0.54);

  if (id === "casing") return { axial: motorAxial, row: motorRow, radial: 0 };
  if (id === "bulkhead") {
    return {
      axial: motorAxial + 0.11 * ramp(t, 0.64, 0.78),
      row: motorRow,
      radial: 0,
    };
  }
  if (id === "ring") {
    const target = RING_TARGETS[index - 1] ?? RING_TARGETS[0];
    return {
      axial: mix(motorAxial, target, ramp(t, 0.82, 0.97)),
      row: motorRow,
      radial: 0,
    };
  }

  // Liner, grains, and nozzle slide out of the casing together before they separate
  const coreAxial = motorAxial - 0.84 * ramp(t, 0.58, 0.76);
  const coreTarget =
    id === "liner"
      ? 1.128
      : id === "nozzle"
        ? 0.138
        : 0.198 + (GRAIN_COUNT - index) * 0.03;

  return {
    axial: mix(coreAxial, coreTarget, ramp(t, 0.8, 1)),
    row: motorRow + ramp(t, 0.74, 0.86),
    radial: 0,
  };
}

// Motor on its own: the core slides out of the casing, then the grains and nozzle slide out
// of the liner, leaving casing, liner, and propellant in three rows.
function getMotorPartOffset(nodeName: string, t: number): PartOffset {
  const { id, index } = parseNodeName(nodeName);

  if (id === "casing") return { axial: 0, row: 0, radial: 0 };
  if (id === "bulkhead") {
    return { axial: 0.11 * ramp(t, 0, 0.15), row: 0, radial: 0 };
  }

  const coreAxial = -0.84 * ramp(t, 0.06, 0.34) + 0.885 * ramp(t, 0.38, 0.56);
  const coreRow = ramp(t, 0.32, 0.46);
  if (id === "liner") return { axial: coreAxial, row: coreRow, radial: 0 };

  const target = id === "nozzle" ? 0 : 0.06 + (GRAIN_COUNT - index) * 0.03;
  return {
    axial: mix(
      coreAxial - 0.76 * ramp(t, 0.52, 0.74),
      target,
      ramp(t, 0.76, 1)
    ),
    row: coreRow + ramp(t, 0.72, 0.84),
    radial: 0,
  };
}

export const choreographies: Record<ProjectModelLayout, Choreography> = {
  rocket: {
    rowSpacing: 0.36,
    centreLines: [
      [-1.02, 1.2],
      [-0.58, 0.79],
      [-0.9, 1.08],
    ],
    outerParts: new Set(["nose", "upper", "lower", "fin"]),
    getPartOffset: getRocketPartOffset,
  },
  motor: {
    rowSpacing: 0.2,
    centreLines: [
      [-0.44, 0.6],
      [-0.34, 0.5],
      [-0.5, 0.66],
    ],
    outerParts: new Set(["casing", "nozzle"]),
    getPartOffset: getMotorPartOffset,
  },
};

import { readFileSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { projectItems } from "@/content/projects";
import { choreographies, parseNodeName } from "@/lib/rocket-viewer/explode";

interface GltfJson {
  nodes: { name: string }[];
  extensionsRequired?: string[];
  images?: { uri?: string }[];
}

const PUBLIC_DIR = path.resolve(process.cwd(), "public");

// Read the JSON chunk of a binary glTF file
function readGlb(src: string): GltfJson {
  const file = readFileSync(path.join(PUBLIC_DIR, src));
  expect(file.toString("latin1", 0, 4)).toBe("glTF");
  const jsonLength = file.readUInt32LE(12);
  return JSON.parse(file.toString("utf8", 20, 20 + jsonLength)) as GltfJson;
}

// The parts list, the .glb nodes, and the explode choreography must stay in step.
describe("interactive project models", () => {
  const withModels = projectItems.filter((item) => item.model);

  it("includes Lakshya A3 and its motor L509", () => {
    expect(withModels.map((item) => item.slug)).toEqual(
      expect.arrayContaining(["lakshya-a3", "l509"])
    );
  });

  it.each(withModels.map((item) => [item.name, item.model!] as const))(
    "%s lists every node in its model with the right quantity",
    (_name, model) => {
      const gltf = readGlb(model.src);
      const counts: Record<string, number> = {};
      for (const { name } of gltf.nodes) {
        const { id } = parseNodeName(name);
        counts[id] = (counts[id] ?? 0) + 1;
      }
      expect(
        Object.fromEntries(model.parts.map((p) => [p.id, p.quantity]))
      ).toEqual(counts);
      // Compressed meshes need WebAssembly, which the site CSP blocks
      expect(gltf.extensionsRequired ?? []).not.toContain(
        "KHR_draco_mesh_compression"
      );
      // Stickers must be separate files: images packed in the .glb need blob: URLs, which the CSP blocks
      for (const image of gltf.images ?? []) {
        expect(image.uri).toBeDefined();
        const file = path.join(PUBLIC_DIR, path.dirname(model.src), image.uri!);
        expect(readFileSync(file).length).toBeGreaterThan(0);
      }
      for (const src of [model.posterLandscape, model.posterPortrait]) {
        expect(readFileSync(path.join(PUBLIC_DIR, src)).length).toBeGreaterThan(
          0
        );
      }
    }
  );
});

describe("rocket choreography", () => {
  const { getPartOffset } = choreographies.rocket;
  const nodes = [
    "nose",
    "upper",
    "lower",
    "fin-1",
    "ring-1",
    "ring-3",
    "casing",
    "bulkhead",
    "liner",
    "grain-1",
    "grain-6",
    "nozzle",
  ];

  it("leaves every part in place when assembled", () => {
    for (const node of nodes) {
      const { axial, row, radial } = getPartOffset(node, 0);
      expect([Math.abs(axial), row, radial]).toEqual([0, 0, 0]);
    }
  });

  it("ends with the airframe, casing, and motor core in separate rows", () => {
    expect(getPartOffset("lower", 1).row).toBe(0);
    expect(getPartOffset("casing", 1).row).toBe(1);
    expect(getPartOffset("grain-3", 1).row).toBe(2);
  });

  // Motor front sits 0.862 m above the airframe's aft edge, liner front 0.79 m above the casing's
  it("only moves the motor sideways once it is clear of the airframe and casing", () => {
    for (let step = 0; step <= 1000; step += 1) {
      const t = step / 1000;
      const casing = getPartOffset("casing", t);
      if (casing.row > 0 && casing.row < 0.3) {
        expect(casing.axial).toBeLessThan(-0.862);
      }
      const liner = getPartOffset("liner", t);
      const gap = liner.row - casing.row;
      if (gap > 0 && gap < 0.25) {
        expect(liner.axial - casing.axial).toBeLessThan(-0.79);
      }
    }
  });
});

describe("motor choreography", () => {
  const { getPartOffset } = choreographies.motor;

  it("starts assembled and ends in three rows", () => {
    for (const node of ["casing", "bulkhead", "liner", "grain-1", "nozzle"]) {
      const { axial, row } = getPartOffset(node, 0);
      expect([Math.abs(axial), row]).toEqual([0, 0]);
    }
    expect(getPartOffset("casing", 1).row).toBe(0);
    expect(getPartOffset("liner", 1).row).toBe(1);
    expect(getPartOffset("grain-6", 1).row).toBe(2);
  });

  // Liner front sits 0.79 m above the casing's aft edge, first grain 0.72 m above the liner's
  it("only moves parts sideways once they are clear of the tube they came from", () => {
    for (let step = 0; step <= 1000; step += 1) {
      const t = step / 1000;
      const liner = getPartOffset("liner", t);
      if (liner.row > 0 && liner.row < 0.42) {
        expect(liner.axial).toBeLessThan(-0.79);
      }
      const grain = getPartOffset("grain-1", t);
      const gap = grain.row - liner.row;
      if (gap > 0 && gap < 0.42) {
        expect(grain.axial - liner.axial).toBeLessThan(-0.72);
      }
    }
  });
});

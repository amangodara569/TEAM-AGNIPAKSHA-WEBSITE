import type { ProjectModel } from "@/content/projects";

// Exploded 3D model of Lakshya A3. Sizes are measured from RocketAssembly.SLDASM.
// Each part id matches the node names in the .glb ("grain" covers grain-1 to grain-6).
export const lakshyaA3Model: ProjectModel = {
  layout: "rocket",
  src: "/models/lakshya-a3.glb",
  posterLandscape: "/models/lakshya-a3-landscape.webp",
  posterPortrait: "/models/lakshya-a3-portrait.webp",
  parts: [
    {
      id: "nose",
      name: "Nose cone",
      quantity: 1,
      size: "474 mm long, 92 mm wide",
      description:
        "Hollow nose cone with a bare metal tip and a 60 mm shoulder that plugs into the upper airframe.",
    },
    {
      id: "upper",
      name: "Upper airframe",
      quantity: 1,
      size: "530 mm long, 92 mm wide",
      material: "E-glass fibre",
      description:
        "Joins the nose cone to the lower airframe. A stepped 30 mm collar at its base slides into the tube below.",
    },
    {
      id: "lower",
      name: "Lower airframe",
      quantity: 1,
      size: "952 mm long, 92 mm wide",
      material: "E-glass fibre",
      description: "Houses the motor. Four slots at the aft end take the fins.",
    },
    {
      id: "fin",
      name: "Fins",
      quantity: 4,
      size: "152 mm root, 51 mm span, 3 mm thick",
      description:
        "Swept fins spaced 90° apart. A 3 mm tab on each one fits into the airframe wall.",
    },
    {
      id: "ring",
      name: "Centering rings",
      quantity: 3,
      size: "15 mm tall, 86 mm wide",
      description:
        "Fill the 1 mm gap between the motor casing and the airframe, so the motor sits exactly in the middle.",
    },
    {
      id: "casing",
      name: "Motor casing",
      quantity: 1,
      size: "830 mm long, 84 mm wide",
      material: "Aluminium",
      description:
        "Pressure vessel of the motor. The bulkhead closes the front and the nozzle closes the back.",
    },
    {
      id: "bulkhead",
      name: "Forward bulkhead",
      quantity: 1,
      size: "50 mm long, 78 mm wide",
      material: "Aluminium",
      description:
        "Seals the front of the casing. It has two grooves around its edge and a ring of radial holes for fasteners.",
    },
    {
      id: "liner",
      name: "Liner",
      quantity: 1,
      size: "730 mm long, 78 mm wide",
      material: "E-glass fibre",
      description:
        "Sleeve between the propellant and the casing that shields the metal from heat.",
    },
    {
      id: "grain",
      name: "Propellant grains",
      quantity: 6,
      size: "120 mm long, 74 mm wide each",
      description:
        "Six identical hollow cylinders stacked end to end inside the liner.",
    },
    {
      id: "nozzle",
      name: "Nozzle",
      quantity: 1,
      size: "112 mm long, 88 mm wide at the exit",
      material: "Graphite",
      description:
        "Narrows and then widens the exhaust to speed it up. The exit cone extends 20 mm past the airframe.",
    },
  ],
};

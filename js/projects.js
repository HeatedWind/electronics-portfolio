/*
  PROJECT DATABASE — THIS IS WHERE YOU ADD AND EDIT PROJECTS.

  To add a project:
  1. Copy one complete object (from { to }, including the comma if needed).
  2. Paste it as a new item inside the PROJECTS array.
  3. Give it a unique slug (lowercase words separated by hyphens).
  4. Put your images/files in the folders described in README.md.
  5. Update the image and resource paths below.

  Available categories: "Embedded Systems", "Power Electronics",
  "Instrumentation", "PCB Design", or any category you prefer.
*/
const PROJECTS = [
  {
    slug: "esp32-sensor-node",
    title: "ESP32 Sensor Node",
    category: "Embedded Systems",
    status: "Example entry",
    year: "20XX",
    summary: "An example project entry showing how to document a microcontroller-based sensor system.",
    cover: "assets/project-placeholder.svg",
    overview: "Replace this text with the purpose of your project. Explain the problem you wanted to solve, why you selected this approach and what the final system is designed to do. This is only demonstration content — it does not describe a tested circuit.",
    highlights: ["Explain the main design objective", "Describe the hardware architecture", "Document testing and observations"],
    components: ["Microcontroller board — add exact model", "Sensors — add part numbers", "Power supply — add voltage and current rating"],
    specifications: [
      { label: "Controller", value: "Add model" },
      { label: "Input voltage", value: "Add value" },
      { label: "Firmware", value: "Add language / platform" },
      { label: "Project status", value: "Replace with actual status" }
    ],
    images: {
      schematic: "assets/schematic-placeholder.svg",
      pcb: "assets/pcb-placeholder.svg",
      gallery: ["assets/project-placeholder.svg"]
    },
    resources: []
  },
  {
    slug: "portable-oscilloscope",
    title: "Portable Oscilloscope",
    category: "Instrumentation",
    status: "Example entry",
    year: "20XX",
    summary: "An example layout for documenting a measurement instrument, its signal chain and test results.",
    cover: "assets/project-placeholder-2.svg",
    overview: "Use this section to describe the measurement requirement, input signal range, sampling approach, analogue front end, display and any signal-processing features. Include measured results and limitations rather than claiming performance that has not been verified.",
    highlights: ["State the measurable input range", "Explain sampling and triggering", "Add screenshots of actual test results"],
    components: ["Controller / processor — add model", "Analogue input stage — add details", "Display — add model", "Protection and calibration components"],
    specifications: [
      { label: "Input range", value: "Add measured range" },
      { label: "Bandwidth", value: "Add measured value" },
      { label: "Sampling rate", value: "Add measured value" },
      { label: "Display", value: "Add model / resolution" }
    ],
    images: {
      schematic: "assets/schematic-placeholder.svg",
      pcb: "assets/pcb-placeholder.svg",
      gallery: ["assets/project-placeholder-2.svg"]
    },
    resources: []
  },
  {
    slug: "dc-dc-converter",
    title: "DC–DC Converter Design",
    category: "Power Electronics",
    status: "Example entry",
    year: "20XX",
    summary: "An example structure for presenting a power-converter design, calculations and validation.",
    cover: "assets/project-placeholder-3.svg",
    overview: "Document your converter topology, input and output requirements, operating mode, switching frequency, magnetic design, semiconductor selection, feedback loop and protection features. Clearly separate simulation results from measured hardware results.",
    highlights: ["Show design equations and assumptions", "Include magnetic-component calculations", "Compare simulation with laboratory measurements"],
    components: ["Switching device — add part number", "Magnetic component — add core and winding data", "Controller / gate driver — add part number", "Output rectifier and filter components"],
    specifications: [
      { label: "Topology", value: "Add topology" },
      { label: "Input range", value: "Add value" },
      { label: "Output", value: "Add voltage / current" },
      { label: "Switching frequency", value: "Add value" }
    ],
    images: {
      schematic: "assets/schematic-placeholder.svg",
      pcb: "assets/pcb-placeholder.svg",
      gallery: ["assets/project-placeholder-3.svg"]
    },
    resources: []
  }
];

/*
  PROJECT DATABASE
  The 24 W flyback SMPS entry is a documentation scaffold. Replace every
  "To be confirmed" field with information from the actual design files.
  Do not describe simulated or target values as measured hardware results.
*/
const PROJECTS = [
  {
    slug: "24w-smps-flyback",
    title: "24 W SMPS with Flyback Topology",
    category: "Power Electronics",
    status: "Documentation in progress",
    year: "To be added",
    summary: "A 24 W flyback switching power-supply design, documented from electrical requirements and power-stage calculations through magnetic design, schematic, PCB layout and validation.",
    cover: "assets/24w-smps-flyback/cover.svg",
    overview: "This project documents the design of a nominal 24 W switching-mode power supply based on the flyback converter topology. The case study is intended to capture the complete engineering workflow: defining the input and output requirements, selecting the operating mode and controller, calculating the transformer, selecting the switching and rectification devices, designing the clamp/snubber and feedback network, laying out the PCB, and validating the converter. Only the 24 W project rating is currently known from the project title. The input range, output voltage/current, switching frequency, controller, transformer parameters, operating mode and measured performance must be filled from the actual design files before this page is treated as a complete technical record.",
    highlights: [
      "Nominal project rating: 24 W (confirm whether this is a design target or a measured rating).",
      "Flyback converter power stage with transformer-based energy transfer.",
      "Document primary switch, secondary rectifier, output filter, feedback and clamp/snubber design.",
      "Record transformer core, turns ratio, magnetising inductance, air gap and winding construction.",
      "Publish the actual schematic, PCB renders, fabrication files, calculations and test evidence when available."
    ],
    components: [
      "PWM controller / control IC — exact part number to be added",
      "Primary switching MOSFET — exact part number and ratings to be added",
      "Flyback transformer — core, turns ratio, inductance and winding details to be added",
      "Secondary rectifier — exact part number and ratings to be added",
      "Output capacitors and input bulk capacitor — values and ratings to be added",
      "Feedback, optocoupler / reference and compensation components — actual implementation to be added",
      "Clamp / snubber components — actual topology and values to be added"
    ],
    specifications: [
      { label: "Rated output power", value: "24 W — confirm target / measured" },
      { label: "Input voltage", value: "To be confirmed" },
      { label: "Output voltage / current", value: "To be confirmed" },
      { label: "Operating mode", value: "To be confirmed (CCM / DCM / transition)" },
      { label: "Switching frequency", value: "To be confirmed" },
      { label: "Controller IC", value: "To be confirmed" },
      { label: "Transformer core", value: "To be confirmed" },
      { label: "Validation status", value: "To be confirmed" }
    ],
    images: {
      schematic: "assets/schematic-placeholder.svg",
      schematicCaption: "Placeholder — replace with an export of the actual circuit schematic.",
      pcb: "assets/pcb-placeholder.svg",
      pcbCaption: "Placeholder — replace with the actual PCB layout or 3D render.",
      gallery: []
    },
    sections: [
      {
        title: "Design requirements and scope",
        paragraphs: [
          "The starting point for a power-supply design is a clear specification. In addition to the 24 W nominal project rating, document the permitted input-voltage range, output voltage, maximum output current, ripple/noise target, line and load regulation, isolation requirement, efficiency target, ambient temperature and applicable safety requirements.",
          "Distinguish requirements from achieved results. A value calculated during design is a design target; a value obtained in simulation is a simulation result; a value measured on hardware is a measured result. Label each one accordingly."
        ],
        bullets: [
          "Input supply and frequency: add the actual specification.",
          "Output rail(s), current limit and load range: add the actual specification.",
          "Efficiency, ripple, regulation, hold-up time and protection requirements: add targets and test methods.",
          "Project status: identify whether this is a calculation, simulation, PCB-only or assembled-and-tested build."
        ]
      },
      {
        title: "Flyback topology and operating principle",
        paragraphs: [
          "A flyback converter stores energy in the transformer’s magnetising inductance while the primary switch is on, then transfers that stored energy to the secondary side when the switch turns off. The transformer provides the turns ratio and, in an isolated implementation, galvanic separation between primary and secondary circuits.",
          "During the switch-on interval, the primary magnetising current rises and the secondary rectifier is reverse-biased by the winding polarity. During the switch-off interval, the winding voltage reverses, the secondary rectifier conducts, and energy is delivered to the output capacitor and load. The controller adjusts the switching process to regulate the output. The exact current waveforms and equations depend on whether the converter operates in continuous conduction mode (CCM), discontinuous conduction mode (DCM) or near the boundary between them."
        ],
        bullets: [
          "Add a labelled power-stage block diagram showing input rectification, primary switch, transformer, secondary rectifier, output filter and feedback path.",
          "State the confirmed operating mode and include representative primary/secondary current waveforms if available.",
          "Explain the actual controller’s startup, current-sense, feedback and protection functions."
        ]
      },
      {
        title: "First-order design relationships",
        paragraphs: [
          "The following relationships are useful for organising the calculation section. They are idealised starting points, not a substitute for the selected controller’s design procedure, device data sheets, transformer limits or verification under worst-case input and load conditions."
        ],
        formulas: [
          { label: "Output power", expression: "P_OUT = V_OUT × I_OUT ≈ 24 W (nominal project rating)" },
          { label: "Ideal CCM conversion ratio", expression: "V_OUT / V_IN,DC ≈ (N_S / N_P) × D / (1 − D)" },
          { label: "Reflected output voltage", expression: "V_REF ≈ (N_P / N_S) × (V_OUT + V_D)" },
          { label: "Primary switch voltage stress (idealised)", expression: "V_DS ≈ V_BUS,max + V_REF, plus leakage-inductance spike and transient margin" },
          { label: "Stored magnetising energy per cycle", expression: "E_MAG = ½ × L_M × I_PK²" }
        ],
        bullets: [
          "Define every symbol, including whether input voltage means AC input or rectified DC bus voltage.",
          "Use the controller data sheet’s equations for duty-cycle limits, current sensing, slope compensation and protection thresholds.",
          "Use the magnetising-energy expression with the correct energy-transfer assumptions for the confirmed conduction mode; do not apply a DCM power equation to a CCM design without qualification."
        ]
      },
      {
        title: "Transformer and magnetic design",
        paragraphs: [
          "The flyback transformer is an energy-storage magnetic component. Document the selected core material and geometry, effective core area, bobbin, primary and secondary turns, auxiliary winding (if present), magnetising inductance, air gap, winding resistance, wire construction and insulation system. Record the calculation assumptions and the source of core-loss and copper-loss data.",
          "The turns ratio affects the reflected output voltage and therefore the primary switch voltage stress, duty-cycle range and secondary rectifier stress. The air gap and core selection determine the achievable magnetising inductance and energy-storage capability. Winding arrangement and insulation construction must satisfy the design’s isolation and safety requirements."
        ],
        bullets: [
          "Core manufacturer, part number, material and dimensions: to be added.",
          "Primary / secondary / auxiliary turns and turns ratio: to be added.",
          "Target and measured magnetising inductance, air gap and tolerance: to be added.",
          "Wire gauge, strands, winding order, insulation tape / margin and hipot test details (if performed): to be added."
        ]
      },
      {
        title: "Power stage, feedback and protection",
        paragraphs: [
          "Document the actual controller and switching device, gate-drive arrangement, current-sense network, secondary rectifier, output filter, feedback path and compensation network. For each semiconductor, include the relevant voltage, current, switching, thermal and safe-operating-area considerations.",
          "A flyback switch can experience a voltage spike from transformer leakage inductance when it turns off. Describe the clamp or snubber actually used (for example, RCD, TVS-based or active-clamp, if applicable), show its location in the schematic and provide the component-selection calculation. Do not label the circuit as a particular snubber type until it has been confirmed from the actual schematic."
        ],
        bullets: [
          "Controller and MOSFET selection rationale, including worst-case voltage/current stress.",
          "Secondary rectifier reverse-voltage and current ratings, output-capacitor ripple current and temperature rating.",
          "Feedback isolation and regulation implementation, where applicable.",
          "Over-current, over-voltage, over-temperature, short-circuit and input protection: list only features actually implemented."
        ]
      },
      {
        title: "Schematic and PCB implementation",
        paragraphs: [
          "The schematic image on this page should be exported from the real CAD project and remain readable when enlarged. Include reference designators and values, and provide the original editable project and a PDF export as downloads.",
          "The PCB documentation should show the actual component placement and copper routing. For an isolated mains-powered design, clearly identify the primary and secondary domains and document the applicable creepage, clearance, insulation, slotting, earthing and enclosure decisions. These requirements depend on the input category, working voltage, pollution degree, material group, altitude and governing standard; do not publish generic spacing values as a verified safety design."
        ],
        bullets: [
          "Add top and bottom copper views, silkscreen view and 3D renders from the final PCB revision.",
          "Identify high-current loops, switching-node copper, gate-drive loop, input/output return paths and thermal paths.",
          "Add board revision, layer count, copper thickness, board material and design-rule summary.",
          "Publish Gerber and drill files only after checking that they match the final approved PCB revision."
        ]
      },
      {
        title: "Simulation, prototype and validation",
        paragraphs: [
          "Use this section to compare calculations, simulation and measured hardware performance. Add the simulation tool and model assumptions, then record test equipment, probe method, input condition, load, ambient temperature and measurement uncertainty for each hardware test.",
          "No hardware test results are currently entered in this starter page. Add actual oscilloscope captures and tabulated measurements when available; do not present illustrative waveforms or calculated values as measurements."
        ],
        bullets: [
          "Startup and shutdown behaviour across the specified input range.",
          "Output regulation at no load, nominal load and full load; line and load regulation.",
          "Output ripple/noise with the measurement bandwidth and probe setup stated.",
          "Efficiency versus load, temperature rise and relevant component waveforms.",
          "Protection response and abnormal-condition tests performed under a documented safe procedure."
        ]
      },
      {
        title: "Safety and engineering notes",
        paragraphs: [
          "If this converter is connected to mains or another hazardous voltage source, it must be treated as a potentially lethal power-electronics assembly. Do not operate an exposed prototype or publish photographs that invite replication without the required protection, insulation, enclosure and safe test setup. Use suitably rated isolated test equipment and qualified supervision for hazardous-voltage testing.",
          "This portfolio page is technical documentation, not a construction or safety certification. State the applicable standard and test evidence only when they have genuinely been assessed."
        ]
      }
    ],
    resources: []
  }
];

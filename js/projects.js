/*
 * PROJECT DATABASE — sourced from SMPS_REPORT_FINAL.pdf (uploaded by Sudip Saha).
 * Values are labelled as design, simulation or hardware measurements where possible.
 * The report contains unresolved specification inconsistencies; see the final section
 * of the project page before treating any values as a single approved design baseline.
 */
const PROJECTS = [
  {
    slug: "24w-smps-flyback",
    title: "24 W SMPS with Flyback Topology",
    category: "Power Electronics",
    status: "Hardware prototype built and tested",
    year: "2025–2026",
    summary: "Development of an isolated 24 W battery charger using a discontinuous-conduction flyback converter, with a Raspberry Pi Pico 2W-based CC–CV control system.",
    cover: "assets/24w-smps-flyback/cover.jpg",
    overview: "This team project developed an isolated flyback battery-charger prototype. The report specifies an 80 V AC ±10%, 50 Hz converter input and a nominal 12 V DC, 2 A output (24 W), operating at 20 kHz in discontinuous conduction mode (DCM). The work covers flyback power-stage design, a hand-wound EE4215 transformer, switch-voltage clamping, secondary rectification and C-L-C output filtering, Raspberry Pi Pico 2W-based CC–CV regulation, PSIM simulation, PCB fabrication and laboratory testing. The prototype was tested from an 80 V AC Variac output derived from a nominal 230 V laboratory supply; the Variac is an autotransformer and does not provide mains isolation. The report is the source for the project data and figures on this page.",
    highlights: [
      "24 W nominal design rating, based on 12 V DC × 2 A maximum output (as specified in the report).",
      "80 V AC ±10%, 50 Hz converter input; 20 kHz switching; DCM operation (design specification).",
      "EE4215 ferrite core transformer; 77-turn primary and approximately 15-turn secondary in the design calculation.",
      "Raspberry Pi Pico 2W, INA219 current/power monitor and TLP350 isolated gate driver in the control implementation.",
      "PSIM CC–CV simulation and hardware oscilloscope captures are included, with simulated and measured results kept separate.",
      "Single-layer FR4 PCB artwork and the assembled flyback charger prototype are shown in the report."
    ],
    components: [
      "Primary switch: STMicroelectronics W21NM60N, 600 V N-channel MOSFET (as listed).",
      "Flyback transformer: EE4215 core; primary winding 26 AWG; secondary winding made from three parallel twisted 22 AWG wires.",
      "Primary bulk capacitor: 470 µF, 400 V electrolytic.",
      "Output rectifier: MBR10150CT-G1 dual Schottky rectifier, 150 V (as listed).",
      "Input rectifier: 1N5408RL standard rectifier diode (as listed).",
      "Clamp/snubber parts: P6KE150CA TVS, 22 Ω series resistor, and an added 10 Ω + 1 nF RC snubber across the MOSFET (reported revisions).",
      "Output filter: 220 µH, 2.4 A toroidal inductor and 100 µF, 50 V electrolytic capacitors (as listed).",
      "Control and sensing: Raspberry Pi Pico 2W, INA219 module, TLP350 isolated gate driver and 0.22 Ω current-sense resistor.",
      "Other implementation items include a heatsink, 5 V USB supply module, headers, wiring and screw terminals."
    ],
    specifications: [
      { label: "Converter input", value: "80 V AC ±10%, 50 Hz" },
      { label: "Laboratory source", value: "230 V AC nominal → Variac → 80 V AC" },
      { label: "Nominal output", value: "12 V DC" },
      { label: "Maximum output current", value: "2 A" },
      { label: "Nominal power rating", value: "24 W (12 V × 2 A)" },
      { label: "Switching frequency", value: "20 kHz design; ~20.05–20.06 kHz measured" },
      { label: "Operating mode", value: "DCM (reported design mode)" },
      { label: "Efficiency", value: "80% estimated target; no measured efficiency result tabulated" },
      { label: "Transformer core", value: "EE4215" },
      { label: "Primary inductance", value: "2.16 mH calculated; 2.07 mH measured" },
      { label: "Turns", value: "77:15 calculated; simulation diagram/text also says 77:14" },
      { label: "Control platform", value: "Raspberry Pi Pico 2W / RP2350" },
      { label: "PCB process", value: "EasyEDA design; single-layer FR4, toner-transfer etching" }
    ],
    images: {
      schematic: "assets/24w-smps-flyback/design/flyback-schematic.jpg",
      schematicCaption: "Flyback power-stage schematic reproduced from Figure 3.4 of the project report. The embedded raster is an image from the report, not the original editable CAD source.",
      pcb: "assets/24w-smps-flyback/design/pcb-layout.jpg",
      pcbCaption: "Schematic and PCB routing artwork reproduced from Figure 6.5. The report identifies EasyEDA as the design tool; the editable EasyEDA project and Gerbers were not included in the uploaded PDF.",
      gallery: [
        { src: "assets/24w-smps-flyback/hardware/assembled-flyback-prototype.jpg", caption: "Assembled flyback charger prototype — report Figure 6.12" },
        { src: "assets/24w-smps-flyback/transformer/primary-winding.jpg", caption: "Hand-wound transformer primary — report Figure 6.1" },
        { src: "assets/24w-smps-flyback/transformer/insulation-between-windings.jpg", caption: "Insulation between transformer windings — report Figure 6.2" },
        { src: "assets/24w-smps-flyback/transformer/lcr-primary-inductance.jpg", caption: "LCR measurement of primary inductance — report Figure 6.3" },
        { src: "assets/24w-smps-flyback/transformer/lcr-secondary-inductance.jpg", caption: "LCR measurement of secondary inductance — report Figure 6.4" },
        { src: "assets/24w-smps-flyback/pcb/glossy-paper-artwork.jpg", caption: "Printed PCB artwork for toner transfer — report Figure 6.6" },
        { src: "assets/24w-smps-flyback/pcb/toner-transfer.jpg", caption: "Toner-transfer process — report Figure 6.7" },
        { src: "assets/24w-smps-flyback/pcb/etching.jpg", caption: "Copper-clad PCB etching — report Figure 6.8" },
        { src: "assets/24w-smps-flyback/testing/laboratory-test-setup.jpg", caption: "Laboratory test setup — report Figure 7.1" },
        { src: "assets/24w-smps-flyback/waveforms/psim-cc-cv-simulation.jpg", caption: "PSIM flyback battery-charger simulation — report Figure 5.3" },
        { src: "assets/24w-smps-flyback/waveforms/microcontroller-pwm.jpg", caption: "Microcontroller PWM waveform — report Figure 7.5" },
        { src: "assets/24w-smps-flyback/waveforms/mosfet-gate-source.jpg", caption: "MOSFET gate-to-source waveform — report Figure 7.6" },
        { src: "assets/24w-smps-flyback/waveforms/mosfet-drain-source.jpg", caption: "MOSFET drain-to-source waveform — report Figure 7.7" },
        { src: "assets/24w-smps-flyback/waveforms/transformer-secondary-voltage.jpg", caption: "Transformer secondary voltage waveform — report Figure 7.8" },
        { src: "assets/24w-smps-flyback/waveforms/dc-output-voltage.jpg", caption: "DC output voltage waveform — report Figure 7.9" },
        { src: "assets/24w-smps-flyback/waveforms/gate-drive-and-secondary-voltage.jpg", caption: "MOSFET gate drive and transformer secondary voltage — report Figure 7.10" },
        { src: "assets/24w-smps-flyback/waveforms/cc-mode-serial-plotter.jpg", caption: "Battery constant-current mode plotter capture — report Figure 7.12" },
        { src: "assets/24w-smps-flyback/waveforms/cv-mode-serial-plotter.jpg", caption: "Battery constant-voltage mode plotter capture — report Figure 7.13" }
      ]
    },
    sections: [
      {
        title: "Project brief and design requirements",
        paragraphs: [
          "The report presents the work as the development of an isolated battery charger using a flyback SMPS. Its Chapter 3 design table specifies 80 V AC ±10% at 50 Hz, a nominal 12 V DC output, 2 A maximum output current, 24 W output power, 20 kHz switching, DCM operation and an 80% estimated efficiency target. The 80% figure is an estimate/target in the report, not a measured efficiency result.",
          "The laboratory section explains that the converter was fed from a Variac set to approximately 80 V AC, with the Variac supplied from nominal 230 V AC. An autotransformer shares a winding and is not an isolation transformer; therefore the primary-side circuit must be treated as hazardous and live with respect to earth. The flyback transformer is the intended galvanic isolation boundary within the converter."
        ],
        bullets: [
          "Converter-side input specification: 80 V AC ±10%, 50 Hz.",
          "Output specification: 12 V DC nominal, up to 2 A; 24 W from the stated nominal pair.",
          "Switching specification: 20 kHz; report identifies DCM as the design mode.",
          "Efficiency: 80% estimated target only; no verified hardware efficiency figure is tabulated."
        ],
        formulas: [
          { label: "Nominal output power", expression: "P_OUT = V_OUT × I_OUT = 12 V × 2 A = 24 W" },
          { label: "Estimated input power at 80% efficiency", expression: "P_IN ≈ P_OUT / η = 24 W / 0.80 = 30 W (design estimate)" }
        ]
      },
      {
        title: "Flyback operating principle and DCM",
        paragraphs: [
          "The report describes the flyback magnetic component as a coupled inductor that stores energy in its magnetising inductance during the MOSFET ON interval. During this interval, primary current rises and the secondary rectifier is reverse-biased. When the MOSFET turns OFF, winding polarity reverses, the secondary rectifier conducts, and the stored energy is delivered to the output capacitor and load.",
          "The design is stated to operate in discontinuous conduction mode (DCM). In the report’s three-interval explanation, the primary switch first conducts, then the secondary conducts while the stored energy is transferred, and finally both switch and secondary diode are off after the transformer has demagnetised. The output capacitor supports the load during this dead interval."
        ],
        bullets: [
          "ON interval: primary magnetising current ramps up; secondary diode is OFF.",
          "OFF interval: stored magnetic energy transfers through the secondary winding and rectifier.",
          "DCM interval: primary and secondary currents return to zero before the next switching cycle."
        ],
        formulas: [
          { label: "Primary current ramp (idealised, DCM)", expression: "I_PK = V_IN × D × T_S / L_M" },
          { label: "Stored magnetic energy at peak current", expression: "E_MAG = ½ × L_M × I_PK²" }
        ]
      },
      {
        title: "Transformer design and measured magnetic parameters",
        paragraphs: [
          "The report selects an EE4215 core available in the laboratory. The listed core dimensions are B = 30.7 mm, D = 15.5 mm and E = 12.5 mm; the report gives an effective core area Aₑ of 181 mm² and a window area Aᵥ/ Aᵥ (window) of 141 mm². Its design calculation gives approximately 77 primary turns and 14.4 secondary turns, rounded to 15 turns. A simulation schematic/text elsewhere labels the winding ratio 77:14, so the ratio should be checked against the final physical winding and CAD model.",
          "For the windings, the report describes a single 26 AWG primary conductor and a secondary made from three parallel, twisted 22 AWG conductors. An insulating layer is placed between primary and secondary. A thin plastic insulating plate is inserted in the core gap to adjust the air gap and measured magnetising inductance.",
          "The transformer fabrication section records measured Lp = 2.07 mH and Ls = 0.069 mH. Using series-aiding and series-opposing measurements, the report calculates mutual inductance M ≈ 0.36 mH and coupling coefficient K ≈ 0.94. The component-list page separately prints Ls = 69.56 mH and K = 0.95; that secondary-inductance unit conflicts with the winding-measurement text and needs verification before being treated as final data."
        ],
        bullets: [
          "Core: EE4215; Ae = 181 mm²; window area = 141 mm² (report values).",
          "Calculated turns: Np ≈ 77; Ns ≈ 15. The simulation labels a 77:14 ratio.",
          "Primary wire: 26 AWG; secondary: three parallel twisted 22 AWG strands.",
          "Calculated primary inductance: approximately 2.16 mH; physically measured primary inductance: 2.07 mH.",
          "Winding measurement text: Ls = 0.069 mH, M = 0.36 mH and K = 0.94. The component table's Ls = 69.56 mH / K = 0.95 entry conflicts and should be checked."
        ]
      },
      {
        title: "Primary switch, snubber and secondary output stage",
        paragraphs: [
          "The component list identifies an STMicroelectronics W21NM60N 600 V N-channel MOSFET as the primary switch, with a 470 µF, 400 V electrolytic input bulk capacitor. The report discusses MOSFET blocking stress as the rectified bus voltage plus reflected secondary voltage and leakage-inductance spike, and notes the need to clamp turn-off transients.",
          "The report shows an initial RCD clamp calculation using 20 kΩ, 4.7 nF and a fast-recovery diode. It later states that the practical implementation used a 150 V TVS (named PKE150C / P6KE150CA in different locations), with a 22 Ω series resistor, and that a 10 Ω + 1 nF RC snubber was added across the MOSFET during testing. A later waveform explanation refers to an RCD snubber. The final as-tested clamp topology should therefore be checked against the final schematic before a definitive circuit description is published.",
          "On the secondary side, the report lists an MBR10150CT-G1 dual Schottky rectifier and a C-L-C Pi-filter. Its parts list gives a 220 µH, 2.4 A toroidal inductor and 100 µF, 50 V electrolytic filter capacitors."
        ],
        bullets: [
          "Primary MOSFET: W21NM60N, 600 V N-channel (report parts list).",
          "Input bulk capacitor: 470 µF / 400 V.",
          "Secondary rectifier: MBR10150CT-G1 dual Schottky, 150 V (report parts list).",
          "Output filter: C-L-C Pi-filter; 220 µH / 2.4 A inductor and 100 µF / 50 V capacitors listed.",
          "Clamp revisions described: initial RCD (20 kΩ, 4.7 nF, fast diode); practical 150 V TVS with 22 Ω series resistor; additional 10 Ω + 1 nF RC across MOSFET. Confirm final wiring from the master schematic."
        ],
        formulas: [
          { label: "Primary MOSFET turn-off stress (conceptual)", expression: "V_DS ≈ V_BUS + V_REFLECTED + V_LEAKAGE-SPIKE" }
        ]
      },
      {
        title: "Digital sensing and CC–CV control",
        paragraphs: [
          "The report identifies a Raspberry Pi Pico 2W as the digital controller, an INA219 module for output current/voltage monitoring, and a TLP350 optically isolated MOSFET gate driver. The control description uses current and voltage feedback to regulate the flyback stage. It describes CC operation at a 2 A reference, followed by CV operation when the battery/output voltage reaches a threshold. The report also describes a 0.22 Ω current-sense resistor and a 250 Ω series resistor at the optocoupler/PWM input; a 15 Ω gate resistor is also mentioned for the TLP350 output.",
          "The simulation chapter describes two PI loops and a mode-selection multiplexer. The firmware appendix is labelled PID control; it sets PWM pin 15, a 20 kHz frequency, 10-bit resolution, I²C SDA pin 4 and SCL pin 5, uses INA219 readings, and updates the control calculation every 50 ms. Its source code sets a 2,000 mA current target and a 14.0 V voltage target. These are recorded as printed in the appendix; the output-voltage discrepancy with the 12 V design rating is highlighted below."
        ],
        bullets: [
          "Controller: Raspberry Pi Pico 2W (RP2350).",
          "Gate-drive isolation: TLP350; 250 Ω series input resistor and 15 Ω gate resistor are described.",
          "Measurement: INA219; 0.22 Ω current-sense resistor is listed in the sensing chapter.",
          "Firmware: 20 kHz PWM, 10-bit resolution, PWM GPIO 15; I²C SDA 4 / SCL 5; 50 ms control-loop interval.",
          "Firmware targets printed in Appendix B: 2.0 A CC and 14.0 V CV. Verify these against the approved battery chemistry and intended output-voltage limit before operation."
        ],
        formulas: [
          { label: "Discrete PID form shown in report", expression: "u(k) = Kp·e(k) + Ki·Σe(k) + Kd·[e(k) − e(k−1)]" },
          { label: "PWM period at 20 kHz", expression: "T_S = 1 / f_S = 1 / 20,000 ≈ 50 µs" }
        ]
      },
      {
        title: "Schematic, PCB fabrication and prototype assembly",
        paragraphs: [
          "The report states that the schematic and PCB layout were designed in EasyEDA. It documents a single-layer FR4 copper-clad board and a toner-transfer fabrication workflow: mirrored artwork printed on glossy paper using a laser printer, thermal transfer to copper, ferric-chloride etching, track cleaning, drilling, tinning, component placement and soldering. The project progressed from an initial Veroboard prototype to a PCB implementation.",
          "The images shown on this page are crops from the submitted report: the power-stage schematic and PCB routing artwork are report figures, not original editable EasyEDA files. The uploaded PDF does not include the native EasyEDA project, Gerbers or drill files, so those downloads are not represented as available."
        ],
        bullets: [
          "EDA tool stated in report: EasyEDA.",
          "PCB: single-layer FR4 copper clad; manual toner-transfer and ferric-chloride etching process documented.",
          "Prototype progression: Veroboard for initial testing, then a PCB implementation.",
          "Available here: report-derived schematic/layout images and fabrication photographs. Native EasyEDA source and Gerber/drill exports still need to be supplied separately."
        ]
      },
      {
        title: "PSIM simulation results — not hardware measurements",
        paragraphs: [
          "The report uses PSIM to model the flyback charger and its CC/CV control system. The simulation uses a time-varying nonlinear resistance as a simplified battery-load model. The described CC interval holds the simulated output current at 2.0 A while load voltage rises. At approximately 2.6 s the control transitions to CV; the report states that the output settles around 12 V and that current then falls from approximately 2 A to around 1.5 A before continuing to taper.",
          "The simulation chapter reports average voltage of 12.0013 V with 1.224 mV peak-to-peak voltage ripple, and average current of 2.0171 A with 0.155 mA peak-to-peak current ripple. These figures are the report's PSIM simulation results, not measured hardware ripple values. The simulation text and controller description do not consistently state the voltage transition/target; see the discrepancy note."
        ],
        bullets: [
          "Simulation tool: PSIM.",
          "CC simulation: 2.0 A reference; described for 0–2.6 s.",
          "CV simulation: transition at approximately 2.6 s; report says voltage settles at 12 V and current tapers.",
          "Simulated average output voltage: 12.0013 V; simulated voltage ripple: 1.224 mV peak-to-peak.",
          "Simulated average current: 2.0171 A; simulated current ripple: 0.155 mA peak-to-peak."
        ]
      },
      {
        title: "Hardware test setup and measured waveforms",
        paragraphs: [
          "The experimental chapter shows a Variac, oscilloscope, rheostat, meters and the assembled prototype. The stated test setup used an 80 V AC converter input derived from nominal 230 V AC through a variable autotransformer. The report explicitly notes that the Variac does not provide galvanic isolation. The following switching values are taken from the report's oscilloscope waveform descriptions and should be understood as the reported capture readings, not as a complete line/load characterisation.",
          "The microcontroller PWM is reported at 20.06 kHz, 49.84 µs period, approximately 42% duty and 3.3 V peak-to-peak. The MOSFET gate-to-source waveform is reported at approximately 13 V peak-to-peak. The drain-to-source and transformer-secondary waveforms are also shown. The output voltage capture is described as a stable DC rail; the scope image annotation indicates a mean near 12.3 V and approximately 0.02 V peak-to-peak on that capture."
        ],
        bullets: [
          "Measured PWM capture: 20.06 kHz, 49.84 µs period, ~42% duty, 3.3 V p-p.",
          "Measured MOSFET VGS capture: approximately 13 V p-p; minor ringing/overshoot is described.",
          "Measured MOSFET VDS and transformer-secondary switching waveforms are included in the gallery.",
          "Output-voltage scope capture: report image annotation indicates mean around 12.3 V and about 0.02 V p-p; this is one capture, not a full regulation test matrix.",
          "No measured efficiency figure is presented in the report."
        ]
      },
      {
        title: "Hardware revisions recorded during testing",
        paragraphs: [
          "The report records several changes made between the initial design and practical implementation. The clamp arrangement was modified to use a TVS-based clamp with a series resistor and an additional RC network across the MOSFET. It also records adding a series resistor at the microcontroller/optocoupler input, changing the input rectifier arrangement from full bridge to half bridge after excessive heating associated with a ground-loop issue in the Variac test arrangement, and moving from open-loop operation to closed-loop CC–CV control.",
          "These changes are part of the engineering history and should not be collapsed into one unqualified final schematic description. The uploaded report includes a schematic image but does not include the original editable CAD project to resolve all implementation revisions."
        ],
        bullets: [
          "TVS clamp with 22 Ω series resistor was added/reported; 10 Ω + 1 nF RC network was added across the MOSFET.",
          "250 Ω series resistor was added to limit optocoupler/PWM input current.",
          "Input bridge arrangement was changed from full bridge to half bridge in response to rectifier heating/ground-loop observations with the autotransformer setup.",
          "Control evolved from open loop to closed-loop CC–CV operation."
        ]
      },
      {
        title: "Items to reconcile before calling the design final",
        paragraphs: [
          "The source report contains internal differences between the abstract, design chapter, control description, simulation and firmware appendix. The website preserves the source values and flags these points for confirmation rather than silently selecting one version. Ask the project team to verify them against the final schematic, firmware and test record before presenting this as a fully reconciled design specification."
        ],
        bullets: [
          "Output setpoint: the design table and nominal rating say 12 V × 2 A = 24 W. The CC/CV logic uses a 14 V transition threshold; Appendix B sets TARGET_VOLTAGE = 14.0 V; another control passage says the CV loop locks at 12 V. A simultaneous 14 V × 2 A operating point would be 28 W, not 24 W.",
          "Transformer ratio: calculated turns are approximately 77:15, while simulation text/labels refer to 77:14.",
          "Secondary inductance: transformer-measurement text says 0.069 mH; the component-list page prints 69.56 mH. The unit/value needs checking.",
          "Coupling coefficient: winding measurement text gives K = 0.94; the table gives K = 0.95.",
          "Snubber: the report describes an initial RCD network, practical TVS + 22 Ω and RC + 10 Ω / 1 nF additions, while a later waveform description still calls the clamp an RCD snubber.",
          "Input: design table says 80 V AC ±10%; the Variac test source is nominal 230 V AC stepped down to 80 V AC. This is not a claim that the converter was tested directly from 230 V AC.",
          "Charging profile: the report does not clearly identify the battery chemistry, cell count and final approved charge/float settings. Do not infer these from the generic CC–CV discussion."
        ]
      },
      {
        title: "Safety, scope and project credit",
        paragraphs: [
          "This page documents a student engineering project; it is not a construction guide, safety certification or approval to connect a battery. The Variac/autotransformer used in the test setup is non-isolating, and the primary-side circuit must be treated as hazardous with respect to earth. No exposed prototype should be operated. Any further testing requires an appropriately rated and isolated test arrangement, correctly rated differential probes/instruments, protective enclosure and supervision by a suitably qualified person.",
          "The report identifies this as a team project by Sudip Saha, Saptarshi Sinha, Soumili Sahu and Juin Trivedi, under the guidance of Prof. Shib Sankar Saha, Department of Electrical Engineering, Kalyani Government Engineering College."
        ],
        bullets: [
          "Project report: Development of an Isolated Battery Charger (2025–2026).",
          "Team: Sudip Saha, Saptarshi Sinha, Soumili Sahu and Juin Trivedi.",
          "Guide: Prof. Shib Sankar Saha; Department of Electrical Engineering, Kalyani Government Engineering College.",
          "Personal roll numbers, registration numbers and signature pages are not included in the public technical-report download."
        ]
      }
    ],
    resources: [
      { type: "PDF", label: "Technical project report (technical pages only)", path: "files/24w-smps-flyback/SMPS_TECHNICAL_REPORT.pdf" },
      { type: "INO", label: "CC–CV controller firmware transcribed from Appendix B", path: "files/24w-smps-flyback/AppendixB_CC_CV_Flyback_Charger.ino" },
      { type: "CSV", label: "Bill of materials — as listed in the report", path: "files/24w-smps-flyback/BOM_as_reported.csv" }
    ]
  }
];

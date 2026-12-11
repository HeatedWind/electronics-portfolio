# 24 W Flyback SMPS — downloadable project files

Put only files that you have permission to publish in this folder. Suggested names:

- `design-report.pdf` — technical report with requirements, calculations and design decisions.
- `schematic.pdf` — readable PDF export of the final schematic.
- `bom.csv` or `bom.xlsx` — bill of materials with manufacturer part numbers and ratings.
- `magnetic-design.xlsx` — transformer/core/turns/inductance calculations.
- `simulation-files.zip` — simulation project and models, if publishable.
- `eda-source.zip` — editable KiCad / EasyEDA / other EDA project files.
- `gerbers.zip` — final checked Gerber and drill outputs.
- `firmware-source.zip` — controller firmware or auxiliary code, if the project uses it.
- `test-results.pdf` — actual test procedure, equipment, conditions and measured results.

Do not put passwords, private keys, confidential files or third-party datasheets that you do not have permission to redistribute here.

After adding files, add them to the matching project's `resources` array in `js/projects.js`. Example:

```js
resources: [
  { label: "Design report", type: "PDF", path: "files/24w-smps-flyback/design-report.pdf" },
  { label: "Schematic PDF", type: "PDF", path: "files/24w-smps-flyback/schematic.pdf" },
  { label: "Bill of materials", type: "XLSX", path: "files/24w-smps-flyback/bom.xlsx" },
  { label: "Editable EDA project", type: "ZIP", path: "files/24w-smps-flyback/eda-source.zip" },
  { label: "Gerber and drill files", type: "ZIP", path: "files/24w-smps-flyback/gerbers.zip" }
]
```

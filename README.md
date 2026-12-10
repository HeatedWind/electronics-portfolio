# Electronics Project Portfolio — Starter Website

A static, responsive portfolio for electronics projects. It uses only HTML, CSS and vanilla JavaScript. There is no paid theme, framework, database, server or subscription.

## 1. Preview the website on your computer

1. Extract the ZIP file.
2. Open the extracted `electronics-portfolio-starter` folder.
3. Double-click `index.html` to open the homepage in your browser.
4. Select a project card to open its details page.

You can edit the files with Visual Studio Code (VS Code). No programming framework is required.

## 2. Personalise the homepage

Open `js/site-config.js` in VS Code. Change the example values:

- `name`: your display name.
- `intro`: the short sentence below the main heading.
- `about`: your introduction.
- `designSkills` and `hardwareSkills`: your actual skills and tools.
- `github`: your GitHub profile URL.
- `email`: your preferred public contact email.

Save the file and refresh `index.html` in your browser.

## 3. Add your own projects

Open `js/projects.js`. The file contains three clearly labelled example entries. They are demonstration content, not claims about completed or tested projects.

For each real project:

1. Replace an example entry or copy one complete object inside the `PROJECTS` array.
2. Give the project a unique `slug`, using lowercase letters and hyphens. Example: `esp32-smart-energy-meter`.
3. Edit its title, category, summary, overview, highlights, components and specifications.
4. Replace the image paths with your own image paths.
5. Add downloadable resources using the format shown below.

The homepage creates a project card automatically. Clicking that card opens a full project documentation page. You do not need to create an individual HTML page for every project.

### Recommended project categories

Use consistent category names so the filters remain tidy:

- Embedded Systems
- Power Electronics
- Instrumentation
- PCB Design
- Robotics & Control
- Digital Electronics

### How to add images

1. Create a folder inside `assets` for your project, for example `assets/esp32-smart-meter/`.
2. Put your images in that folder. Useful images include a final hardware photograph, a circuit schematic, PCB top/bottom views, a 3D PCB render, and test setup photographs.
3. Update the corresponding fields in `js/projects.js`:
   - `cover`: image shown on the homepage and at the top of the detail page.
   - `images.schematic`: schematic image (PNG, JPG or SVG).
   - `images.pcb`: PCB image or 3D render.
   - `images.gallery`: an array of additional image paths.

Example paths:

```js
cover: "assets/esp32-smart-meter/finished-board.jpg",
images: {
  schematic: "assets/esp32-smart-meter/schematic.svg",
  pcb: "assets/esp32-smart-meter/pcb-3d.png",
  gallery: [
    "assets/esp32-smart-meter/breadboard-test.jpg",
    "assets/esp32-smart-meter/final-prototype.jpg"
  ]
},
```

Use image files you created or have permission to publish. Crop images neatly and compress large photographs before uploading. For a portfolio, JPEG or WebP photographs around 150–500 KB each are a useful target; keep detailed diagrams sharp and legible.

### How to add code, schematic PDFs and PCB files for download

1. Create a folder such as `files/esp32-smart-meter/`.
2. Put your files there. Examples: `firmware.zip`, `schematic.pdf`, `bill-of-materials.xlsx`, `gerber-files.zip`, `kicad-project.zip`, or `technical-report.pdf`.
3. Add resource objects to that project's `resources` array in `js/projects.js`:

```js
resources: [
  { label: "Firmware source code", type: "CODE", path: "files/esp32-smart-meter/firmware.zip" },
  { label: "Circuit schematic", type: "PDF", path: "files/esp32-smart-meter/schematic.pdf" },
  { label: "PCB design files", type: "PCB", path: "files/esp32-smart-meter/kicad-project.zip" },
  { label: "Gerber manufacturing files", type: "ZIP", path: "files/esp32-smart-meter/gerber-files.zip" }
]
```

Use paths relative to the website's main folder. The resource buttons appear automatically on that project's detail page. If `resources` is empty, the downloads panel explains where to add files.

For very large design archives, consider linking to a GitHub Release instead of putting many large binaries in the website repository. The source files and site are public when hosted this way.

## 4. Suggested structure for a good electronics project page

A strong project page should tell the reader:

1. **Problem / objective:** What were you trying to build or measure?
2. **Design approach:** Why did you choose this topology, controller, sensor or method?
3. **Circuit explanation:** Explain the important blocks and component choices.
4. **Calculations:** Include design equations, assumptions and component sizing.
5. **PCB design:** Show the layout, 3D render, design rules and manufacturing files.
6. **Firmware / software:** Explain the code structure and provide the source.
7. **Testing:** Describe the instruments, test conditions and measured results.
8. **Limitations and future improvements:** State what did not work or what you would change.

Clearly label simulated results and measured hardware results. Do not publish specifications you have not verified.

## 5. Publish the website for free with GitHub Pages

GitHub Pages can host this type of static website free of charge using a public GitHub repository. A user website uses a repository named exactly `YOUR-GITHUB-USERNAME.github.io`.

### Step A — Create the accounts / install the app

1. Create a free account at [GitHub](https://github.com/), if you do not already have one.
2. Install [GitHub Desktop](https://desktop.github.com/).
3. Open GitHub Desktop and sign in to your GitHub account.

GitHub Desktop gives you buttons for uploading updates; you do not need to learn terminal commands to publish this site.

### Step B — Create your website repository

1. In GitHub Desktop, choose **File → New repository**.
2. For the repository name, enter `YOUR-GITHUB-USERNAME.github.io`. Replace the words with your actual GitHub username. Example: if your username is `circuit-maker`, the repository name must be `circuit-maker.github.io`.
3. Choose a local folder location that you can find easily.
4. Select **Initialize this repository with a README** if that option is shown.
5. Click **Create repository**.

### Step C — Put the website files in the repository

1. Open the repository folder on your computer. GitHub Desktop has an option to show it in Finder / File Explorer.
2. Copy everything inside the extracted `electronics-portfolio-starter` folder into the repository folder. Copy the contents, not an extra enclosing folder.
3. Confirm that `index.html` is directly inside the repository folder, alongside `styles.css`, `project.html`, `assets`, and `js`.
4. Return to GitHub Desktop. You should see the website files listed as changes.
5. Enter a summary such as `Add electronics portfolio website`, then click **Commit to main**.
6. Click **Publish repository**.
7. For a free GitHub Pages user site, the repository must be public on GitHub Free. Leave **Keep this code private** unchecked, then publish.

### Step D — Switch on GitHub Pages

1. Open the new repository on GitHub.com.
2. Open **Settings** → **Pages**.
3. Under **Build and deployment**, choose **Deploy from a branch** as the source.
4. Select branch **main** and folder **/(root)**.
5. Click **Save**.
6. After GitHub finishes publishing, the site will be available at `https://YOUR-GITHUB-USERNAME.github.io`.

The first deployment can take a few minutes. The Pages settings screen will show the published website link when it is ready.

## 6. Update the live website later

Whenever you edit text, add a new project, or add images/files:

1. Save the changes in VS Code.
2. Open GitHub Desktop.
3. Review the changed files.
4. Enter a summary such as `Add ESP32 sensor project`.
5. Click **Commit to main**.
6. Click **Push origin**.

GitHub Pages will publish the updated website after the push.

## 7. Important privacy and size notes

- A public repository means your source code, project documents, images and downloadable files are visible to anyone. Only upload material you are comfortable making public.
- Do not upload passwords, API keys, private contact details, confidential workplace information, or designs you do not have permission to disclose.
- The default `github.io` address is free. A custom domain such as `.com` is optional and normally costs money.
- GitHub Pages is static hosting. This website does not include a server-side login, database or contact form. The email button opens the visitor's mail application.
- GitHub publishes limits for Pages, including a 1 GB published-site size and a soft 100 GB/month bandwidth limit. Compress photos and avoid committing unnecessary large files.

## 8. Folder map

```text
electronics-portfolio-starter/
├── index.html                 Homepage
├── project.html               Reusable project detail page
├── styles.css                 All website styling
├── README.md                  This guide
├── js/
│   ├── site-config.js         Your name, introduction and links
│   ├── projects.js            Project descriptions and file paths
│   ├── main.js                Homepage search and category filters
│   └── project-page.js        Project detail page rendering
├── assets/                    Images, diagrams and favicon
├── files/                     Downloadable code / PDFs / PCB archives
└── projects/                  Optional notes or working project folders
```

You can keep this website completely free with the default GitHub Pages address and free tools.

# Ilyan Allana — engineering portfolio

The website is a set of ordinary web pages. The homepage lives in `index.html`, and each project has its own folder in `projects/`. Netlify can serve these files directly. There is no new hosting configuration or publishing script.

## The easiest way to make an update

Tell Codex what you want changed. For example:

> On a development branch, update my GPA in content.mjs, rebuild the site with node build.mjs, and check the result on mobile and desktop. Show me a preview before publishing anything.

To edit the site yourself:

1. Use a development branch. Open **content.mjs** in a text editor. Change the text between the double quotes. Keep the commas and brackets. A quote inside a sentence needs a backslash, like `\"`.
2. Save. In a terminal at the top of the website folder, run `node build.mjs` (Node.js 20 or newer). This refreshes the homepage and every project page. **Avoid editing the HTML by hand** because the next refresh will replace those edits. No npm install is needed for content updates.
3. To preview, run `python3 -m http.server 3000 --bind 127.0.0.1` in the same folder and open the site on port 3000 in a browser on that computer. If a server is already running, just refresh it. Press Ctrl+C in its terminal to stop it. Use a web server because the site uses paths starting at the website root.
4. Review the desktop and mobile layouts. Open each changed link, including the relevant project page directly. Save the content, assets and regenerated HTML together on your branch. Building locally does not update Netlify. Keep changes off the production branch until you are ready for them to go live.

## Quick reference

| What you want to change | Where to edit in content.mjs |
| --- | --- |
| Internship plans | `profile.availability`. Use an empty string to hide the indicator. |
| Heading, school, introduction and interests | `profile`, including `about`, `interests`, `gpa` and `graduation` |
| Contact information | `profile.email` and `profile.linkedin` |
| Résumé | Replace `assets/ResumePortfolio.pdf` with the new PDF, or change `profile.resume` and rebuild. The header opens it and the other buttons download it. |
| Featured project | Set `featured` to the project's slug. Also update the status text on the old and new projects. |
| Internship or leadership role | Add an entry at the top of `experience`. Include dates, role, organization and description. Optional `project` links to a project slug. |
| Skills | `toolkit` and `developing`. Put introductory skills under `developing`. |
| Credentials | Each row in `certificates` holds a display title, issuer and file path or HTTPS verification link. Leave the third value as `""` until you have the file. |

### Add a project

Copy an existing entry inside the `projects` list, including its opening and closing braces. Separate entries with commas. Give it a unique `slug` such as `fixture-design` using lowercase letters, digits and dashes. This creates the address `/projects/fixture-design/`. Keep the slug stable once you have shared the link.

Change the title, status, role, organization, overview, development, contribution and tags. Use `team` for the team size **including you**. Optional fields include `secondPhase`, `result`, `document` plus `documentTitle`, and `model`. Omit unused fields. Keep team outcomes and personal contributions separate.

Place approved photos and CAD renders in a folder such as `assets/fixture-design/`. Use clear filenames and match capitalization exactly. Use paths relative to the website folder, with spaces written normally. The first image is the card and cover. Additional images become the gallery. For example:

```js
images: [
  { src: "assets/fixture-design/front.webp", alt: "Front of the assembled fixture" },
  { src: "assets/fixture-design/side.jpg", alt: "Side view showing the clamp" }
],
model: "assets/fixture-design/assembly.glb"
```

Use optimized WebP or JPEG images, typically about 1400–1800 pixels along the longest side. If a local file cannot be found, the builder warns you and omits it. An `illustration` is only used while there are no photos or renders. It always receives a concept label. Self-contained GLB files are easiest. For glTF, include related textures and binary files in their original folder layout. The model viewer loads on demand from unpkg.com only on pages with a model. Drag to rotate and use the wheel or pinch to zoom. A download link remains available without 3D support.

To remove a project, remove its entry, update `featured` if necessary, and remove related experience links. Rebuild. Then remove that specific project's old folder from `projects/` if you also want its direct URL retired. The builder intentionally does not delete folders.

## Before approving the redesign

- Replace the existing résumé. It still lists the wearable robotic thumb and an older Netlify address. The redesigned pages omit the thumb. Confirm the preferred portfolio URL before updating the PDF.
- Replace the labeled concept illustrations for Valor Rocket and Mechanical Linkage Toy with approved project photos or CAD renders. The badge holder uses the existing NASA HUNCH photos and master sheet. No matching interactive models have been supplied for these projects.
- Add certificate files or credential URLs for Introduction to Geometric Dimensioning and Tolerancing, Learning 3D Printing, and Additive Manufacturing: Optimizing 3D Prints. Their titles already appear without links.
- Confirm internship availability, current roles, GPA and target graduation when publishing. Review all images and PDFs for permission to share publicly.

## For maintainers

- `build.mjs` contains the shared templates. `style.css` controls appearance and layout. `script.js` handles navigation, the gallery, lazy loading and motion preferences.
- `tools/gearbox.js` is the editable source of the illustrative planetary gearbox. `assets/gearbox.js` is the ready-to-serve bundle with Three.js. `assets/planetary.webp` is a still rendered from that same geometry for mobile, reduced motion and unavailable WebGL. Slow renderers pause automatically. The figure is separate from student projects.
- Only if changing the 3D implementation, install Three.js 0.180.0 and esbuild 0.25.11 in a temporary directory outside the repository and rebuild from the website root. For example, on macOS/Linux with npm:

```sh
tools=$(mktemp -d)
npm install --prefix "$tools" three@0.180.0 esbuild@0.25.11
NODE_PATH="$tools/node_modules" "$tools/node_modules/.bin/esbuild" tools/gearbox.js --bundle --minify --format=esm --outfile=assets/gearbox.js
```

- Self-hosted Latin fonts are Space Grotesk, Inter and IBM Plex Mono from Fontsource. Licenses are in `assets/fonts/` and `assets/three-LICENSE.txt`.
- Check `node --check script.js`, rebuild, and inspect `git diff` before sharing. Test keyboard navigation, Escape in menus and galleries, 3D controls, reduced motion, résumé downloads, PDF destinations and the direct project URLs. Keep `CNAME` and hosting settings unchanged unless explicitly requested.

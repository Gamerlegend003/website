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

Set the title, status, role, organization and optional timeline. Use `team` for the team size including you. Write a short `summary` for the card and page metadata, then a longer `overview` for the project page. The card displays the first three `tags` by default. Set `cardOrganization` or `cardTags` if the card needs different wording.

- Use `development` for the design process and `contribution` for your role. Each accepts one string or a list of paragraphs. For a comparison, copy the toy’s `phases` list, with a title and description for each phase.
- Copy HIRO’s `highlights` or the toy’s `constraints` for short label/value pairs. To update HIRO’s progress, edit each status in `milestones` using `"Completed"`, `"In Progress"` or `"Upcoming"`. Keep the narrative consistent with the current stage.
- Use `result` for a short distinction shown on both the card and project page. Use `achievement` and optional `iterations` for the details on the project page. Omit unused fields.

### Add photos, models, video and documents

Place approved files in a folder such as `assets/fixture-design/`. Use paths relative to the website folder, matching capitalization and spaces exactly. The first project image normally appears on both the card and the detail page. Additional images form the project gallery.

- Use `cardCover` with `src` and `alt` for a separate CAD card image. The toy uses its Phase 2 CAD cover on the card and its front prototype photograph on the detail page.
- Add a `model` with a `poster` object to put the interactive viewer in the project header. The poster also becomes the default card image, and all entries in `images` go into the gallery. See HIRO for an example.
- Each phase can have its own model and poster. A visitor must select **View in 3D** to load that assembly. Use `orbit` to frame the starting camera and optional `orientation` to set the model’s roll, pitch and yaw. Leave both out for the viewer defaults.

Add any of these fields to a project or to an individual entry in `phases`. Inside a phase, all images appear together under the phase heading. Replace the example filenames and descriptions with your own.

```js
images: [
  { src: "assets/fixture-design/front.webp", alt: "Front of the assembled fixture",
    caption: "Assembled fixture before testing." },
  { src: "assets/fixture-design/side.jpg", alt: "Side view showing the clamp" }
],
galleries: [
  { title: "Testing", images: [
    { src: "assets/fixture-design/test.jpg", alt: "Fixture mounted to the test bench" }
  ] }
],
videos: [
  { title: "Assembly demonstration", src: "assets/fixture-design/demo.mp4",
    poster: "assets/fixture-design/front.webp", captions: "assets/fixture-design/demo.vtt" }
],
model: "assets/fixture-design/assembly.glb",
poster: { src: "assets/fixture-design/cad.webp", alt: "CAD assembly of the fixture" },
orbit: "20deg 75deg 105%",
documents: [
  { title: "Engineering drawings (PDF)", src: "assets/fixture-design/drawings.pdf" }
]
```

Use descriptive `alt` text for each image. A `caption` appears in the lightbox and below gallery thumbnails. Repeat gallery, video or document entries as needed. Video posters and WebVTT caption files are optional. Include captions for spoken audio. For certificates, add the PDF path in the third field of the existing row.

Use optimized WebP or JPEG images, typically about 1400–1800 pixels along the longest side. Self-contained GLB files are easiest. For glTF, preserve the relative paths to textures and binary files. The site hosts its own viewer. Each project model has a download link and keeps its still image if 3D is unavailable. The toy videos are silent 4∶3 clips with native controls. Their poster paths are strings, separate from the model poster objects.

Leave unavailable media blank or omit the field. The builder warns about missing local files and skips them. It cannot check external links or the contents of a model. Keep confidential files outside the repository, even if they are unlinked.

To remove a project, remove its entry, update `featured` if necessary, and remove related experience links. Rebuild. Then remove that specific project's old folder from `projects/` if you also want its direct URL retired. The builder intentionally does not delete folders.

## Before approving the redesign

- The current résumé remains unchanged. It still lists the wearable robotic thumb and an older Netlify address. Wait for the replacement PDF before updating those links.
- Confirm internship availability, current roles, GPA and target graduation. Review all new media and PDFs for permission to share publicly. All six certificates currently link to their original PDFs.

## For maintainers

- `build.mjs` contains the shared templates. `style.css` controls layout. `script.js` handles navigation, the gallery, model loading and motion preferences.
- Edit `heroGear` in `content.mjs` to change the homepage model, poster, associated project or initial camera. The 24-second clip **Gear drive - 2 to 1** is embedded in the GLB. The 30-tooth pinion makes two turns opposite the 60-tooth gear’s single turn. The camera stays fixed until the visitor moves it. Reduced motion and data saver start with the poster. With reduced motion, explicit playback runs one cycle.
- `assets/model-viewer.min.js` is the prebuilt `dist/model-viewer.min.js` from `@google/model-viewer@4.4.0`. If upgrading, copy the distribution and accompanying licenses from the npm package, then retest the animation, keyboard focus, dragging, zoom and fallback. The project assemblies are static. Their demonstrations show physical motion.
- Space Grotesk, Inter and IBM Plex Mono are served locally. Font licenses are in `assets/fonts/`. Viewer and dependency licenses are in `assets/*-LICENSE.txt`.
- Run `node --check script.js` and `node build.mjs`. Inspect `git diff`, review mobile and desktop layouts, and check navigation, galleries, video playback, reduced motion and all PDF links. Keep `CNAME` and hosting settings unchanged unless explicitly requested.

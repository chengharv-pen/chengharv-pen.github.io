# Personal website

Chengharv Pen's portfolio: a single-page React + Vite site in English and French, deployed to GitHub Pages at https://chengharv-pen.github.io/.

## Run it locally

**Requirements:** Node.js 20.19+ or 22.12+ (Vite 8 needs one of these) and npm.

```bash
git clone <this-repo-url>
cd personal-website
npm install
npm run dev
```

Open the URL Vite prints (usually http://localhost:5173). Edits reload in the browser automatically.

## Other scripts

| Command           | What it does                                                 |
|-------------------|--------------------------------------------------------------|
| `npm run build`   | Builds the production site into `dist/`                      |
| `npm run preview` | Serves `dist/` locally (http://localhost:4173) to check the build |
| `npm run lint`    | Runs ESLint                                                  |

## Editing content

All text, projects, skills, education and links are in [`src/content.js`](src/content.js), with English and French side by side.

- **Add a project:** add an entry to `projects`. Set `kind` to `"github"`, `"colab"`, or `"report"`. Add showcase visuals in `public/res/projects/` and reference them in `media` (`type: "image"` or `"video"`).
- **Add a skill:** add an item to one of the `skills` groups, using a [Devicon](https://devicon.dev/) (or Font Awesome) class name for `icon`.
- **Education:** edit the `education` list.
- **Photo:** replace `public/res/pic_cropped.png`, keeping the same name.
- **CVs:** edit the LaTeX sources and rebuild the PDFs (next section).

## Building the CVs

The CV sources are [`latex/en.tex`](latex/en.tex) and [`latex/fr.tex`](latex/fr.tex). The site links to the compiled PDFs in `public/res/`:

| Source          | PDF the site serves                      |
|-----------------|------------------------------------------|
| `latex/en.tex`  | `public/res/ChengharvPen_CV_EN.pdf`      |
| `latex/fr.tex`  | `public/res/ChengharvPen_CV_FR.pdf`      |

**Requirements:** `pdflatex` from a TeX Live install that includes the packages loaded at the top of the `.tex` files (`titlesec`, `enumitem`, `fullpage`, `marvosym`, `fancyhdr`, `hyperref`, `babel`). On Fedora, `sudo dnf install texlive-scheme-medium` covers them.

From the repository root:

```bash
mkdir -p latex/build
pdflatex -interaction=nonstopmode -output-directory=latex/build latex/en.tex
pdflatex -interaction=nonstopmode -output-directory=latex/build latex/fr.tex
cp latex/build/en.pdf public/res/ChengharvPen_CV_EN.pdf
cp latex/build/fr.pdf public/res/ChengharvPen_CV_FR.pdf
```

The site's "View CV" links include a version tag (`ChengharvPen_CV_EN.pdf?v=…`) computed from each PDF's contents in [`vite.config.js`](vite.config.js). It changes automatically when a PDF changes, so visitors never get a cached or previously downloaded old copy. There's nothing to update by hand. In `npm run dev`, restart the server after replacing a PDF to pick up the new tag.

`latex/build/` holds pdflatex's working files (`.aux`, `.log`, …) and is ignored by git. Only the copied PDFs in `public/res/` are committed.

Before copying, check that:

- **The build succeeded.** If pdflatex fails, the reason is near the end of `latex/build/en.log` or `latex/build/fr.log`, on lines starting with `!`.
- **Each CV is still one page.** Run `pdfinfo latex/build/fr.pdf | grep Pages`. The French version runs longer than the English one, so check it after every edit.

Text pasted from a PDF can contain hidden accent characters that pdflatex rejects, with an error like `Unicode character ̂ (U+0302)`. Retype the accented letter (e.g. `î`) to fix it.

## Deployment

Every push to `main` triggers [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml), which runs `npm ci`, `npm run lint` and `npm run build`, then publishes `dist/` to GitHub Pages.

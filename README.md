# Huy Phan – Portfolio / CV site (Astro)

A static one-page CV site: Hero, About, Skills, Experience (timeline), Projects (cards with a detail popup), Credentials and Contact.

## Edit the content

All text lives in `src/data/`. You do not need to touch the code.

| File | What it holds |
| --- | --- |
| `site.json` | Name, headline, intro, stats, about text, email, phone, links |
| `skills.json` | Skill groups (Proficient, Familiar, AI / LLM) |
| `experience.json` | Jobs on the timeline. `projects` lists project ids that open the popup |
| `projects.json` | Project cards and the text in each popup |
| `certs.json` | Certifications |
| `education.json` | Education |

Tips:

- An empty value hides that item. For example `"phone": ""` hides the phone button, `"resume": ""` hides the resume button.
- Resume PDF: put the file in `public/` (for example `public/Huy-Phan-Resume.pdf`) and set `"resume": "Huy-Phan-Resume.pdf"` in `site.json`.
- Photo: `public/avatar.jpg`. Set `"photo": ""` to hide it.
- New project: add an object to `projects.json` with a new `id`, then add that `id` to the `projects` list of the job in `experience.json`.
- Color: change `--accent` at the top of `src/styles/global.css`.

## Run on your machine

```bash
npm install
npm run dev      # open http://localhost:4321
npm run build    # check that the build works
```

## Deploy to GitHub Pages

1. Create a repo on GitHub and push this folder to the `main` branch.
2. On GitHub: **Settings → Pages → Build and deployment → Source: GitHub Actions**.
3. Each push to `main` runs `.github/workflows/deploy.yml`, which builds and deploys the site. Watch it in the **Actions** tab.

You do not need to edit `astro.config.mjs`. It reads the repo name during the build:

- Repo `huy-pnk-cv` → `https://huy-pnk.github.io/huy-pnk-cv/`
- Repo `huy-pnk.github.io` → `https://huy-pnk.github.io/`

import { defineConfig } from 'astro/config';

// GitHub Pages: the site URL and base path are worked out from the repo name.
// GitHub Actions sets GITHUB_REPOSITORY to "<owner>/<repo>" during the build.
//   repo "huy-pnk.github.io" -> https://huy-pnk.github.io/
//   repo "huy-pnk-cv"        -> https://huy-pnk.github.io/huy-pnk-cv/
// On your own machine the variable is not set, so the site runs at "/".
const [owner = 'huy-pnk', repo = ''] = (process.env.GITHUB_REPOSITORY || 'huy-pnk/').split('/');
const isUserSite = !repo || repo.toLowerCase() === `${owner.toLowerCase()}.github.io`;

export default defineConfig({
  site: `https://${owner.toLowerCase()}.github.io`,
  base: isUserSite ? '/' : `/${repo}`,
});

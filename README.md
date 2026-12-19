# Amay Babel

Personal blog at [amaybabel.github.io](https://amaybabel.github.io).

## Preview locally

Use Node.js 24 with npm.

```sh
npm ci
npm run dev
```

Run `npm run build` to generate the static site in `dist/`, and `npm run preview` to check that build locally.

## Publish a post

Copy [the post template](src/content/posts/post-template.md) to a new file such as `src/content/posts/my-first-post.md` and edit its title, description, date, and body. The filename becomes the URL, so keep it stable after publishing.

Set `draft: false` when ready, run the build, and push to `main`. The GitHub Actions workflow deploys to Pages automatically. Drafts are omitted from the site, RSS, and sitemap. Keep private drafts outside the public repository.

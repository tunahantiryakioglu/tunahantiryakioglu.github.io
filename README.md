# Security portfolio

A static personal site (HTML/CSS/JS, no build step) for sharing projects, events, CTFs and write-ups.

## Folders

```
index.html        main page
post.html         write-up reader (renders Markdown from /posts)
content/data.js   ALL site content: profile, projects, events, posts, certs, skills
posts/*.md        write-up files
assets/           styles and scripts
```

## Adding content

Everything lives in `content/data.js`. Copy an existing entry and edit it.

- **Project:** add an item to `projects`. Tag it `appsec` or `cloud` so it gets the coloured tag and filter.
- **Event / CTF:** add an item to `events` (`type`: `ctf`, `conference`, `workshop`, ...).
- **Write-up:** create `posts/my-post.md`, then add `{ slug: "my-post", title, date, tags, summary }` to `posts`.
- **Certification:** add to `certifications` with `status`: `earned`, `in-progress` or `planned`.

Remove the placeholder entries marked `example: true` once you have real ones, and set your GitHub/LinkedIn links in `profile.links`.

## Running locally

Write-ups are loaded with `fetch`, which does not work when opening the file directly. Start a local server:

```bash
python3 -m http.server 8000
```

then open http://localhost:8000.

## Publishing (GitHub Pages, free)

1. Create a GitHub repository named `<your-username>.github.io`.
2. Push this folder to it.
3. Repository → Settings → Pages → Source: *Deploy from a branch*, branch `main`, folder `/`.
4. The site will be live at `https://<your-username>.github.io`.

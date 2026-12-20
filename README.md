# Pookie's birthday scrapbook

A small, personal Svelte site for a very special birthday.

## Run locally

Install Node.js 20.19+ or 22+, then run:

```sh
npm install
npm run dev
```

Open the address printed by Vite. Run `npm run check` for Svelte diagnostics and `npm run build` for a production build.

## Make it yours

Edit `src/content.js` to change the messages, signature, artwork, photo captions, cat thoughts, and Pinterest links. The current text is a starting point, so replace it with your own memories and words.

Put images in `public/photos/` and enter their paths without a leading slash. For example:

```js
heroPhoto: { src: 'photos/us.jpg', alt: 'The two of us at the beach' }
```

Use the same format for `artworks` and `memories`, and write an accurate `alt` description for each image. Blank image paths display placeholders; populated memory photos open in a gallery. Optimized WebP or JPEG images keep the page fast.

To add Pinterest posts, use links to the original posts, for example:

```js
pinterestLinks: [
  { label: 'A cat that reminded me of you', url: 'https://www.pinterest.com/pin/...' }
]
```

Leave the array empty until you have real links. The site uses Google Fonts, which requires a connection; fallback fonts work offline.

## Deploy to GitHub Pages

Push this project to a GitHub repository with `main` as its default branch. In the repository's **Settings > Pages**, set the source to **GitHub Actions**. The included workflow builds and deploys on pushes to `main`, or can be run manually from the Actions tab. Vite uses relative asset paths so the build works for a repository site as well as a root site.

GitHub Pages is publicly accessible. Only publish photos, artwork, and personal details you have permission to share.
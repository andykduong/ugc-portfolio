# Andy — UGC Portfolio

A one-page portfolio for brands reviewing my UGC work. Live at
**https://andykduong.github.io/ugc-portfolio/**

Plain HTML/CSS/JS, no build step. GitHub Pages serves `main` from the repo root, so every push to `main` goes live in about a minute.

## Files

| File | What it is |
|---|---|
| `index.html` | All page content (hero, work, niches, contact) |
| `css/styles.css` | Dark theme. Colors are CSS variables at the top. |
| `js/main.js` | Builds the video grid, hover previews, video player |
| `assets/data/videos.js` | **The list of videos.** Edit this to add/remove/reorder. |
| `assets/video/web/` | Compressed videos used on the site |
| `assets/posters/` | Thumbnail image for each video |
| `assets/video/full/` | Your original full-size exports. **Not uploaded** (git-ignored; too large). |

## Preview locally

```powershell
python -m http.server 8080
```

Then open http://localhost:8080.

## Add a new video

1. Drop the original export in `assets/video/full/` (e.g. `MyVideo.mp4`).
2. Make the web copy and poster (needs ffmpeg — `winget install Gyan.FFmpeg`):

```powershell
ffmpeg -i assets/video/full/MyVideo.mp4 -vf scale=720:1280 -c:v libx264 -preset slow -crf 27 -pix_fmt yuv420p -c:a aac -b:a 96k -movflags +faststart assets/video/web/MyVideo.mp4
```

```powershell
ffmpeg -ss 1.5 -i assets/video/full/MyVideo.mp4 -frames:v 1 -vf scale=540:-2 -q:v 4 assets/posters/MyVideo.jpg
```

3. Add an entry to `assets/data/videos.js`:

```js
{
  title: "Protein powder",
  category: "Supplements",
  hook: "“I tried this for 30 days”",
  src: "assets/video/web/MyVideo.mp4",
  poster: "assets/posters/MyVideo.jpg"
}
```

4. Commit and push.

## Contact

The contact email (`andyduong.ugc@gmail.com`) is in the Contact section of `index.html`. There are no social links yet; add a `<div class="socials">` with links under the email button if you want them later (styles already exist).

## Planning docs

`docs/planning/` has the original brainstorm and design spec. The current site is a deliberately simpler, dark version of that plan.

# Digital Birthday Love Note 🎂❤️

An interactive digital birthday scrapbook website inspired by the video — opens with an animated envelope, camera, and rose bouquet, and unfolds into a scrollable scrapbook with a 3-ring binder, love letters, taped Polaroids, a 35mm filmstrip gallery, a postage-stamp closing letter with teddy bears, and an interactive cassette tape music player.

## Customize in 2 Minutes

1. **Add your photos** inside `public/photos/` (for example `favorite.jpg`, `envelope.jpg`, `polaroid.jpg`, `film-1.jpg` ... `film-5.jpg`, `closing.jpg`).
2. **Edit your text, age, photos, and song** in [`src/config/birthday.ts`](src/config/birthday.ts):
   - Change `age`, `notebookGreeting`, `envelopeSection.message`, `tapedSection.message`, and `closingSection.message`.
   - Update each photo `src` to `/photos/your-photo.jpg`.
   - Optional: drop an `.mp3` song in `public/music/song.mp3` and set `cassette.audioUrl: '/music/song.mp3'` (otherwise clicking the cassette plays a gentle built-in music-box "Happy Birthday" melody!).

## Run Locally

```bash
npm install
npm run dev
```

## Deploy to Vercel

### Option 1: One-command CLI deploy
```bash
npx vercel
```
Follow the prompts to sign in and deploy. To deploy to production:
```bash
npx vercel --prod
```

### Option 2: GitHub + Vercel Dashboard
1. Push this folder to a GitHub repository.
2. Go to [vercel.com/new](https://vercel.com/new), import the repository, and click **Deploy** (Vite settings are auto-detected via `vercel.json`).

# Only For You, Saranya ❤️

A romantic digital love gift crafted by **Sasikumar** for **Saranya** celebrating their First Month Proposal Anniversary (`03 December 2026`).

## Customizing Everything in One File

All names, dates, IST start time, Tanglish messages, timeline milestones, gallery slots, optional passcode protection, and audio settings live in:

- `src/config/loveConfig.ts`

### Optional Password Protection
Open `src/config/loveConfig.ts` and set:
```ts
security: {
  enabled: true,
  passcode: "0311",
  hint: "The day I proposed to you (DDMM)",
}
```

### Adding Background Music
1. Place an `.mp3` / `.m4a` file at `public/music/our-song.mp3` (or update `audio.src` in `loveConfig.ts`).
2. Or upload any song directly in the browser from the floating music player! If no audio file is present, a gentle built-in ambient piano melody plays automatically.

### Adding Real Photos
- Upload photos directly inside the **Namma Azhagana Ninaivugal ❤️** gallery in the browser (persisted in `localStorage`), **or**
- Place real photos inside `public/photos/` and set their paths in `loveConfig.ts` (`gallery.initialSlots`).

## Running Locally

```bash
npm install
npm run dev
```

## Deploying to Vercel or Netlify

- **Vercel**: Import `only-for-you-saranya` (`vercel.json` is already included).
- **Netlify**: Connect the folder (`netlify.toml` is already included with `npm run build` -> `dist`).

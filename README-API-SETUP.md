# YouTube music search setup

This project uses the YouTube Data API v3 to search for videos and the official YouTube embedded player to play the selected video. It does not download or extract MP3 audio.

## 1. Create a free API key

1. Open https://console.cloud.google.com/ and create/select a Google Cloud project.
2. Open APIs & Services > Library and enable **YouTube Data API v3**.
3. Open APIs & Services > Credentials > Create credentials > API key.
4. Restrict the key to YouTube Data API v3. For a deployed site, add HTTP referrer restrictions for your domain. For local development, allow your localhost origin.

## 2. Configure the project

1. Copy `.env.example` to `.env` in the project root (the same folder as `package.json`).
2. Set `VITE_YOUTUBE_API_KEY` to your API key.
3. Run `npm install` and `npm run dev`.

Vite variables prefixed with `VITE_` are visible in browser code. Restrict this API key in Google Cloud Console; never put private credentials in a frontend app.

## 3. Use it

The home page loads a starter search for Hindi hit songs. Enter a query such as `Kannada songs`, `Telugu melodies`, or an artist name and press Search. Select a result to load it in the embedded YouTube player at the bottom. Use the controls inside the YouTube player for play/pause and seek; the adjacent buttons change tracks in the current search results.

## Notes

- YouTube Data API search consumes quota (the `search.list` endpoint costs 100 quota units per request). Avoid repeated unnecessary searches.
- Only videos available for embedding can be returned by the search filter, but individual videos can still become unavailable or have playback restrictions.
- YouTube playback must remain in the official embedded player and follow YouTube's terms and branding requirements. This is not a direct MP3/audio-stream API.

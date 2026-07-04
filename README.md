# US & Chennai Time

A simple web app that displays the current time in the United States and Chennai, India.

## Features

- Live clocks that update every second
- US Eastern Time as the primary display, plus all four continental US time zones
- Chennai time (India Standard Time, UTC+5:30)
- Automatic daylight saving time handling via the browser's `Intl` API

## Run locally

Open `index.html` directly in a browser, or serve the folder with any static file server:

```bash
python3 -m http.server 8080
```

Then visit [http://localhost:8080](http://localhost:8080).

## Files

- `index.html` — page structure
- `styles.css` — layout and styling
- `app.js` — timezone logic and live updates

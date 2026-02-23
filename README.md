# Caribbean Nomads – Nomads.com-style site for the Caribbean

This is a single-page, static prototype of a **Nomads.com-style website focused exclusively on Caribbean destinations** for remote workers and digital nomads.

It includes:

- **Cinematic hero** with a full-bleed Caribbean video background and glassmorphism search card
- **Caribbean-only filters** for cost, internet, vibes, and practical constraints (e.g. hurricane belt)
- **Destination grid** with cards for many key Caribbean islands and hubs
- **Community & tools sections** mirroring the idea of meetups, chat, and utilities like climate / visa helpers

You can open it directly in the browser (no build step required) or integrate it into a larger framework later.

---

## Files

- `index.html` – Main page, structure and layout
- `styles.css` – Styling, layout, and responsive behavior
- `app.js` – Client-side data for Caribbean destinations and filtering logic
- `assets/caribbean-hero.mp4` – **You add this**: cinematic hero video file

---

## Running locally

You can simply open `index.html` in your browser, or serve it from a tiny static server:

```bash
cd "C:\Users\yannick\cursor proj"

# Option 1: VS Code / Cursor built-in Live Server
#  - Right-click index.html → "Open with Live Server"

# Option 2: npx serve (Node.js installed)
npx serve .
```

Then open the printed `http://localhost:XXXX` URL.

---

## Customizing the cinematic hero

1. Create a folder `assets` next to `index.html`.
2. Place your Caribbean hero video there, e.g. `caribbean-hero.mp4` (short looping drone of beaches / islands works best).
3. Make sure the path in `index.html` matches:

```html
<video
  class="hero-video"
  src="./assets/caribbean-hero.mp4"
  autoplay
  muted
  loop
  playsinline
></video>
```

You can also:

- Replace the video with a **poster image** (keep layout but use a static background).
- Add a `poster="./assets/hero-poster.jpg"` attribute for a crisp first frame.

---

## Editing Caribbean destination data

All destination data lives in `app.js` in the `destinations` array.

Each entry looks like:

```js
{
  id: "curacao-willemstad",
  name: "Willemstad",
  country: "Curaçao",
  region: "ABC islands",
  score: 4.4,
  heroImage: "linear-gradient(135deg, #0ea5e9, #6366f1)", // card header background
  tags: ["best-overall", "internet", "midrange", "hurricane-safe"],
  cost: 2200,
  costLabel: "$2,200 / mo (nomad)",
  internetMbps: 150,
  safetyLevel: "Higher",
  status: "Stable weather, solid base",
  highlight: "Outside main hurricane belt",
}
```

- **`tags`** drive the filters. Examples in use:
  - `best-overall`, `budget`, `midrange`, `premium`
  - `internet`, `cowork`, `quiet`
  - `nightlife`, `nature`, `dive`, `surf`
  - `easy-visa`, `safety`, `hurricane-safe`
- **`heroImage`** is a CSS gradient fallback. Replace with per-card image URLs in your real app.

To add more islands:

1. Add a new object to `destinations` in `app.js`.
2. Make sure to use a unique `id`.
3. Optionally extend filters (add new chips and tags).

---

## How the filters work

- The **top hero chips** (e.g. “Best overall”, “Budget friendly”) set a **primary preference** (`state.activePreference`).
- The **section filter chips** (cost / internet & work / vibes / practical) can be toggled on/off and act as **AND-filters**.
- Filtering is done purely in the browser on the `destinations` array:
  - First by main preference tag.
  - Then by requiring all active filter tags to be present.
  - Finally sorted by `score` (desc) then `cost` (asc).

This is intentionally simple so you can later:

- Replace the static array with an API call.
- Move the filtering to a backend or search index.

---

## Taking this closer to Nomads.com

Nomads.com (`https://nomads.com`) has a lot of deeper functionality. To grow this prototype in that direction, you might:

- Add **authentication & membership tiers** (Lite / Full like Nomads.com).
- Store full **metrics per destination** (cost breakdowns, ratings, air quality, etc.).
- Build **destination detail pages** per island (routing).
- Implement **meetup listings** and RSVPs for Caribbean cities.
- Add **residency / visa calculators** tuned specifically for Caribbean states.

For now, this repo gives you:

- A **Caribbean-only Nomads.com-style landing page**.
- A nice starting point to plug into a React/Next.js/Vue app if you want a full product later.


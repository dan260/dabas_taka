# Nature Trails of Latvia (Dabas takas Latvijā)

A static website that lists nature trails in Latvia. The catalogue includes the **100 trails
from the book “100 pastaigu takas”** (Zvaigzne ABC, 2025) — the printed
overview map in the book (the screenshot used as the source for this site)
shows all 100, numbered 1–100 — plus **14 additional famous Latvian nature
places** (Venta Rapid, Vaidava Waterfall, Lake Lubāns, Lake Rāzna, Lake
Burtnieks, Āraiši Castle Hill, Sigulda Caves, Cēsis Caves, Strautiņi
Waterfall, Mērsrags, Pāvilosta, Saunags Cape, Lake Drīdzis, Lake Usma).

The site is fully trilingual: **Latvian, English and Russian**. Every place
has a name, region and description in all three languages.

## Run locally

```bash
python3 -m http.server 8000
# open http://localhost:8000
```

Opening `index.html` via `file://` will not work: the data is loaded with
`fetch`, which requires HTTP.

## Deploy on GitHub Pages

1. Push the repository to GitHub.
2. Settings → Pages → Source: **Deploy from a branch**, branch `main`,
   folder `/ (root)`.
3. The site will be available at `https://<username>.github.io/<repository>/`.

## Pages

- **`index.html` — Map.** Filters and a user point, markers for all places.
  Clicking a marker opens a place card with the photo, description,
  coordinates and trail characteristics.
- **`places.html` — All places.** A grid of all place cards with the same
  filters.
- **`place.html?id=<id>` — Place page.** Full card: photo, description,
  rating, difficulty, seasons, coordinates, distance from the user point
  (only when a point is set) and, for the 100 book trails, the page range
  in the book “100 pastaigu takas”.

## Data

All places live in `data/places.json`. Each entry has:

- `id`, `name`, `type`, `region`, `description` — localized objects
  (`{lv, en, ru}`), `lat`, `lng`, `image`, `rating`, `difficulty`
  (`easy` / `medium` / `hard`), `trailLengthKm`, `elevationGainM`,
  `durationHours`, `bestSeasons`, and `bookPage` (page range in the book
  “100 pastaigu takas”, only for the 100 book trails).

Places are based on the book “100 pastaigu takas” (Zvaigzne ABC, 2025);
coordinates were checked against OpenStreetMap (Nominatim) and the book's
overview map. For a few very local trails (e.g. “Tak-U-gāle”, “Vakarbuļļu
taka”, “Tempļakalna parka dabas taka”) the coordinates are approximate —
the trail head area, not a surveyed GPS track. Trail routes are not drawn:
cards show the trail's length, elevation gain and duration only.

## Photos

Every place has a real photo of its locality, stored locally in
`assets/photos/` (one file per place, `assets/photos/<id>.jpg`), so the
site does not depend on external image hosts:

1. **The book itself** — the official sample of “100 pastaigu takas”
   (Zvaigzne ABC) contains photos only for the first trail, Ābuļa taka;
   those photos are stored locally in `assets/book/` and used for that
   place. The full book is a commercial publication and its photos are
   not freely redistributable.
2. **Google Maps** — for the other places, photos were taken from the
   Google Maps place pages for the trail (or, where a trail has no
   dedicated listing, for its locality) and downloaded locally.
3. **Thematic photos** — two trails (Marinzeja and Numernes) have no
   distinct Google Maps photos; for them a real photo of the same
   landscape type (lake / cliff) from Wikimedia Commons is used.

## Configuration

`config.js` is the single configuration point: languages, site title and
subtitle, map centre/zoom, tile source, travel speed estimate and theme
colours. Interface translations live in `js/i18n.js`.

## Structure

```
index.html        — map page: filters, user point, markers, place card
places.html       — "All places" grid with filters
place.html        — individual place page (place.html?id=...)
styles.css        — theme (CSS variables) and layout
config.js         — site, map, theme and language settings
data/places.json  — 114 places (100 book trails + 14 additional)
assets/book/      — photos of Ābuļa taka from the book sample
js/i18n.js        — interface dictionaries (lv / en / ru) and i18n engine
js/data.js        — data loading, filtering, distances, user point
js/place-card.js  — shared place-card rendering
js/map.js         — map page logic
js/list.js        — "All places" page logic
js/place.js       — place page logic
```

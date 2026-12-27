# Cafe Finder

Cafe Finder is a frontend cafe-discovery project for Kathmandu Valley. The
homepage and Explore page let visitors browse fictional sample cafes by location,
search by cafe name or neighbourhood, choose Study, Hangout, Budget, or Aesthetic
Mode, and combine mode filters with budget, facilities, and atmosphere.

All cafe listings and their details are fictional sample data for this project.
Prices, facilities, and atmospheres are illustrative and are not verified venue
information.

Favorites are saved in the browser's local storage on this device. They are
not synced between browsers or sent to a server.

The fictional Study Score gives five factors equal weight. Available sample
facilities count as 1, explicitly unavailable facilities as 0, and unknown
factors are excluded. Affordability means the upper end of the sample price
range is at or below NPR 800. Noise uses the sample Quiet seating status.
Scores and inputs are illustrative, not verified venue information.

## Map tiles

The Explore map uses OpenStreetMap's standard raster tile service with visible
attribution. It requests tiles for the map view only, does not prefetch for
offline use, and leaves normal browser caching enabled. Follow the
[OpenStreetMap tile usage policy](https://operations.osmfoundation.org/policies/tiles/);
use a dedicated tile provider if the project grows beyond modest portfolio use.

## Vercel routes

`vercel.json` rewrites client-side paths to the Vite entry page. This lets cafe
detail routes and the in-app not-found page load directly or after a refresh.

## Run locally

```powershell
npm.cmd install
npm.cmd run dev
```

Vite prints the local URL after starting the development server.

## Checks

```powershell
npm.cmd run build
npm.cmd run lint
```

# Launchpads Land

A small Next.js app for browsing SpaceX launchpads, built with data from the public [SpaceX API](https://github.com/r-spacex/SpaceX-API) (v4).

Live site: https://launchpads-land.vercel.app/

## Features

- Landing page with a link into the launchpad list
- List of all SpaceX launchpads (`/Launchpads`), fetched at build time from `https://api.spacexdata.com/v4/launchpads`
- A statically generated detail page per launchpad (`/Launchpads/[launchpad]`) showing name, full name, and details, with an expandable section for locality, longitude, time zone, status, and ID
- Client-side "favorite" toggle with a snackbar notification (not persisted)
- Breadcrumb navigation between pages

## Tech stack

- Next.js 10 (`getStaticProps` / `getStaticPaths`)
- React 17
- Material-UI v4 (`@material-ui/core`, `@material-ui/icons`, `@material-ui/lab`)
- axios

## Running locally

```bash
npm install
npm run dev      # development server on http://localhost:3000
npm run build    # production build (fetches launchpad data from the SpaceX API)
npm run start    # serve the production build
```

The dependencies are pinned to 2021-era versions (Next.js 10, React 17), so an older Node.js release may be needed.

## Project structure

```
pages/
  index.js                   # landing page
  Launchpads/index.js        # list of all launchpads
  Launchpads/[launchpad].js  # detail page for one launchpad
public/                      # favicon and static assets
```

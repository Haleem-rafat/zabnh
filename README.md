# Zabnh — landing page & admin dashboard

Zabnh is a Saudi booking app for chalets, rest houses, camps and farms. This repo
holds its public landing page and the admin panel the team used to run the
platform: reviewing new hosts and listings, managing cities / categories /
amenities, wallets and settlements, chat with hosts and user feedback.

**Live demo:** https://zabnh.framecasts.com — the dashboard runs on mock data,
so press *تسجيل الدخول* on the login screen (any credentials work).

| Landing | Dashboard |
| --- | --- |
| ![Landing page](docs/landing.jpg) | ![Overview](docs/overview.jpg) |

![Property details](docs/property.jpg)

## What's inside

- **Landing page** (`/`) — Arabic / English, services, about, contact form.
- **Admin panel** (`/admin`, Arabic RTL)
  - Overview: income, users, published units, pending requests, monthly
    bookings chart, units per city, top booked units, latest feedback
  - Requests: approve or reject host ID verification and new listings
  - Management: categories, cities, amenities, house rules, unit components,
    finance summary and platform fee
  - Users, properties, wallet & settlements, refunds, messages, feedback,
    settings

## Stack

React 17, React Router 5, Tailwind CSS, Semantic UI React, Formik + Yup, axios.

## Running locally

```bash
npm install
cp .env.example .env
npm start
```

Opens on http://localhost:3000.

### Mock API

By default every request is answered by `src/mocks/adapter.js`, an axios
adapter that serves data shaped exactly like the real backend responses
(`src/mocks/data.js`, generated from a fixed seed so it's the same on every
load). Paginated endpoints return the same `content-range` header the tables
read, and actions like approving a listing or sending a message update the
in-memory data, so the panel behaves like the real thing.

To point the panel at a real server:

```env
REACT_APP_USE_MOCKS=false
REACT_APP_DEV_URL=http://localhost:5000/api
REACT_APP_SERVER_URL=https://api.example.com/api
```

`REACT_APP_GOOGLE_MAPS_KEY` is optional; without it the property page shows
an OpenStreetMap embed.

## Deploying

The demo is a static build served by nginx in a container behind Caddy:

```bash
./deploy/deploy.sh
```

It builds locally, ships `build/` to the server, rebuilds the container and
publishes it on `zabnh.framecasts.com`. A regular multi-stage `Dockerfile` is
included too if you'd rather build on the server.

## Project layout

```
src/
  pages/            routes: overview, requests, management, users, ...
  pages/landing-page  public landing page and its translations
  Component/        page sections and shared UI (sidebar, tables, modals)
  mocks/            fake API used for the demo
  lib/              useAxios, useFilter, useQuery helpers
  api.js, routes.jsx  endpoint and route maps
```

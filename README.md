# Preschool Website & Dashboards

A multi-page preschool website with role-based dashboards for admins, teachers and parents. Built with React 19, Vite and Tailwind CSS v4.

> Frontend demo. Login and dashboard data come from mock data in `src/data/`. There is no backend yet, so do not use it for real student records.

## Features

**Public site:** Home, About, Programs, Admissions, Centres, Franchise, Blog and Contact pages, with an animated hero, stats counters, a testimonial slider and a partner marquee.

**Dashboards** (protected routes, one per role):

| Role | Pages |
|---|---|
| Admin | Overview, students, teachers, enquiries, messages, settings |
| Teacher | Overview, students, attendance, schedule, messages |
| Parent | Overview, child profile, attendance, progress, fees, messages |

## Stack

React 19 · React Router 7 · Vite · Tailwind CSS v4 · Framer Motion · Swiper · React Icons

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:5173.

```bash
npm run build     # production build to dist/
npm run preview   # serve the build
```

## Structure

```
src/
├── pages/        public site pages
├── components/   site sections (hero, programs, stats, testimonials…)
├── dashboard/    admin/, teacher/, parent/ dashboards + shared components
├── context/      AuthContext (mock auth)
└── data/         siteData.js, dashboardData.js
```

## Deploy

`render.yaml` deploys it as a Render static site with SPA rewrites to `index.html`.

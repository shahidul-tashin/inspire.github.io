# Prottasha Academy — Coaching Center Website

A coaching-center website built with **React + React Router**, styled with
**Tailwind CSS** and **daisyUI**. Theme: a chalkboard/notebook identity
(deep board green, chalk gold, hand-graded "mark sheet" cards) built around
an SSC/HSC/university-admission coaching center in Dhaka.

## Getting started

```bash
npm install
npm run dev
```

Then open the printed local URL (usually `http://localhost:5173`).

Build for production:

```bash
npm run build
npm run preview
```

## Project structure

```
src/
  routes/
    router.jsx      # createBrowserRouter config — the ONLY place routes are defined
    navLinks.js      # shared nav link list, used by Navbar and Footer
  layouts/
    MainLayout.jsx   # Navbar + <Outlet /> + Footer, wraps every route
  pages/
    Home.jsx
    About.jsx
    Courses.jsx
    Faculty.jsx
    Results.jsx
    Contact.jsx
    NotFound.jsx
  components/
    Navbar.jsx
    Footer.jsx
    ChalkUnderline.jsx  # signature hand-drawn underline SVG
    MarkCard.jsx        # "result slip" style stat card
  index.css          # Tailwind directives + chalkboard/notebook custom styles
  main.jsx           # mounts <RouterProvider router={router} />
```

Routing is kept in its own file (`src/routes/router.jsx`) separate from
layout and page components — add a new page by creating a file under
`src/pages/`, then registering its path in `router.jsx` and, if it should
appear in the nav, in `navLinks.js`.

## Customizing the theme

Colors, fonts and the daisyUI theme (`prottasha`) are defined in
`tailwind.config.js`. Swap the hex values there to re-skin the whole site.

# ReadMore

ReadMore is a React application built with Vite and TypeScript, styled by Tailwindcss.


## Getting started

```sh
npm install
npm run dev
```

Run `npm run build` to type-check the project and create a production build.
Run `npm run preview` to serve that build locally.

## Styling

The app uses Tailwind CSS v4 with its Vite plugin. Add styles to components
with Tailwind utility classes; the utilities are available through
`src/styles/global.css`.

## Project structure

```text
src/
  app/             Application composition
  features/        Feature-oriented pages and functionality
  styles/          Global styles
  main.tsx         Browser entry point
```

Components and pages are written as TypeScript functions. Add reusable UI to
`src/components/` and feature-specific UI alongside its feature.
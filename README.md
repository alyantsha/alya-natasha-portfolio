# Nur Alya Natasha Portfolio

A responsive personal portfolio built with React, TypeScript, and Vite.

## Features

- Portfolio sections for About, Experience, Projects, Skills, Education, Activities, and Contact.
- Featured projects carousel with timed rotation, clickable preview cards, and slide indicators.
- Activities carousel featuring project videos and personal photos.
- Downloadable résumé and responsive layouts for desktop and mobile.

## Local development

```bash
npm install
npm run dev
```

## Quality checks and production preview

```bash
npm run lint
npm run build
npm run preview
```

The production build is generated in `dist/`.

## Deployment

The Netlify build settings are in `netlify.toml`. To publish the site:

1. In Netlify, choose **Add new site → Import an existing project** and connect GitHub.
2. Select `alyantsha/alya-natasha-portfolio` and the `main` branch.
3. Deploy. Netlify uses `npm run build` and publishes `dist/`; future pushes to `main` deploy automatically.

For a local production preview, run `npm run build` followed by `npm run preview`.

## Assets

- Résumé: `public/resume/Nur_Alya_Natasha_Resume.pdf`
- Profile images: `public/profile/`
- Project previews: `public/project-images/<project>/`
- Activity photos: `public/activities/`

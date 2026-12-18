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

The GitHub Actions workflow in `.github/workflows/deploy.yml` runs lint and builds the site for the repository’s GitHub Pages path. Once GitHub Pages is enabled with **GitHub Actions** as the source, pushes to `main` deploy the `dist/` directory.

- Deployment target: <https://alyantsha.github.io/alya-natasha-portfolio/>
- For a local production preview, run `npm run build` followed by `npm run preview`.

## Assets

- Résumé: `public/resume/Nur_Alya_Natasha_Resume.pdf`
- Profile images: `public/profile/`
- Project previews: `public/project-images/<project>/`
- Activity photos: `public/activities/`

# portfolio

Personal portfolio website of **Chanuth Dias**, Software Engineer.

## Tech stack

- [Next.js](https://nextjs.org) (App Router, static export) + React
- TypeScript (strict mode)
- Tailwind CSS
- Framer Motion (animations)
- react-icons (Simple Icons for technology logos)
- ESLint + Prettier
- Hosted on [Netlify](https://www.netlify.com)

## Run it locally

Requirements: [Node.js](https://nodejs.org) 20.9 or newer.

```bash
git clone https://github.com/chanuthdias/portfolio.git
cd portfolio
npm install
npm run dev
```

Open <http://localhost:3000>.

## Scripts

| Command          | What it does                                 |
| ---------------- | -------------------------------------------- |
| `npm run dev`    | Start the development server                 |
| `npm run build`  | Build the static site into `out/`            |
| `npm run lint`   | Run ESLint                                   |
| `npm run format` | Format all files with Prettier               |

## Editing content

All text lives in typed data files in `src/data/`, so you can change projects,
education, skills and links without touching the components.

## Branches

- `deployed`: production (the live site)
- `development`: day-to-day work (gets preview deploys)

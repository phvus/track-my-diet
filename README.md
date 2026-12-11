# Track my diet

A focused nutrition-tracking MVP with a calm editorial UI and local persistence, migrated to Next.js App Router, TypeScript, and Tailwind CSS v4.

## What is included

- Dashboard with mathematically consistent calories and macros.
- Plate visualization whose food layers reflect consumed calories.
- Fast food search and portion calculation.
- Vietnamese sample foods including phở, bánh mì, cơm tấm, bún bò Huế and cơm gà.
- Food diary with previous/next day, Today shortcut, edit and delete.
- Searchable food database.
- Meaningful calorie and macro insights.
- Responsive desktop, tablet and mobile layouts.

## Local setup

Use Node 20 from `.nvmrc`. Dependencies stay in this project’s local `node_modules` directory.

```powershell
nvm use
npm ci
npm run dev
```

Run the standalone type check with `npm run typecheck`.

For a production build:

```powershell
npm run build
npm run start
```

The MVP uses local sample data and stores diary entries under `track-my-diet:entries` in localStorage. Nutrition values are estimates and should be replaced with a reviewed data source before production. Tailwind v4 is wired through `postcss.config.mjs` and `src/app/globals.css`; the existing editorial CSS remains as the product design layer during migration.

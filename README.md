# South Bay Grading Estimating

First usable estimating app for South Bay Grading. Company rate tables are imported from the captured CSV files in `data/rates`. Blank cells stay blank. The shared view is read-only: screens and rates can be opened, and the app rejects adds, edits, deletes, and imports.

## Run

```bash
npm install
npm run dev
```

Open http://127.0.0.1:43123

Local data is stored in `.pglite/`. When `DATABASE_URL` is set, the app uses Postgres.

## What is loaded

Company tables: materials and vendor costs, labor and labor-area rates, equipment and equipment-area rates, subcontractor items, outside trucking and vendor costs, other items and vendor costs, joint venture, assemblies and details, crews and crew details, and owners.

Job 2606, WelbeHealth, San Jose - SBG Buyout, is loaded with the captured job information, the captured indirect line, and the captured job subcontractor prices. Bid-item lines were not captured as a rate file, so that grid starts empty.

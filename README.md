# Naif Alsalem · GRC Portfolio

Personal portfolio for governance, risk and compliance (GRC) roles, available in Arabic and English.

**Live site:** https://nkmalsalem.github.io

## What's inside

- **QIS case study.** An NCA ECC-2:2024 and NCNICC-1:2025 compliance program for Qayrawan Information Systems, a fictional Riyadh government IT vendor: company profile, asset register, risk methodology and register, gap assessment, cybersecurity charter, policies and procedures, incident response, business continuity and a KPI dashboard. Each document is written in Arabic first and published in both languages, with its version history.
- **Document register** with in-page readers for PDFs and workbooks, downloads, and the version history of each document.
- **Company map** of people, systems and clients, with the gap assessment laid over it.
- Full right-to-left layout when switching to Arabic.

## Stack

- [Next.js 16](https://nextjs.org) (App Router, static export) with React 19 and TypeScript
- [Tailwind CSS](https://tailwindcss.com) with theme tokens for light and dark mode
- [Framer Motion](https://www.framer.com/motion/) for transitions
- [react-pdf](https://github.com/wojtekmaj/react-pdf) for the document reader
- Self-hosted fonts via Fontsource: Noto Sans, Noto Kufi Arabic and IBM Plex Mono
- Deployed to GitHub Pages with GitHub Actions

## Project structure

```
app/              layout, page and global styles
components/       page sections, company map, language provider, PDF and workbook viewers
content/copy.ts   all site text in English and Arabic
data/documents.ts the case study document register
data/gap.ts       gap assessment results per ECC subdomain
public/docs/      published documents, every listed version
scripts/          PDF worker copy, workbook export for the viewer
```

## Run locally

```bash
npm install      # Node 24 or later
npm run dev      # http://localhost:3000
npm run build    # static site in out/
```

## Publishing a new version

1. Export the document to PDF in both languages, or copy the workbook, into `public/docs/` (see the README there for file names).
2. For a workbook, run `npm run data` to write the JSON file the viewer reads. It needs LibreOffice and Python with openpyxl.
3. Add the version at the top of that document's `versions` list in `data/documents.ts`.
4. Push to `main`. The workflow builds and deploys the site.

## Note

Qayrawan Information Systems, its staff and its clients are fictional. The regulators and frameworks referenced are real.

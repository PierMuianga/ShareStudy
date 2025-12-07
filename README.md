# ShareStudy

Multilingual, AI-driven education and assessment platform with game mechanics and curriculum ingestion.

## Features (starter)
- React + Vite TypeScript frontend with i18next locale packs (EN, PT, FR, ES, SW, AR, ZH) and auto language detection.
- Screens scaffold: authentication gate, game mode grid, dashboard snapshot, and curriculum matrix uploader.
- Glassmorphism-inspired styling ready for Tailwind integration.
- Documentation for XP/rank system, AI question engine, and matrix extraction pipeline in `docs/architecture.md`.
- Supabase-ready schema in `supabase/schema.sql` covering users, roles, subjects, topics, templates, leaderboards, matches, and i18n packs.

## Getting started
1. Install dependencies: `npm install`
2. Run dev server: `npm run dev`
3. Build for production: `npm run build`

## Roadmap highlights
- Wire AI endpoints for question generation, answer validation, and explanations per locale.
- Implement OCR + LLM matrix extraction and subject/topic auto-mapping.
- Add offline-first caching, service worker, and Solo Mode progression with XP ledger.
- Integrate Supabase/Firebase for auth, storage, leaderboards, and analytics streams.
- Expand UI flows: live quiz screen, scratchpad, leaderboards, teacher/admin dashboards, matchmaking, and anti-cheat exam mode.

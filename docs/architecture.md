# ShareStudy platform architecture

## Mission
A multilingual, AI-first education and assessment platform designed for solo learners, schools, and exam candidates with game mechanics, curriculum ingestion, and adaptive tutoring.

## High-level capabilities
- Global i18n for every UI string with JSON locale packs (English, Portuguese, French, Spanish, Arabic, Swahili, Chinese, extensible).
- Solo mode with AI tutor, weak-topic detection, daily challenges, and offline-first caching (to be implemented with service workers and persisted stores).
- Game modes: practice, exam (90m), survival, speed, AI battle, multiplayer, daily challenge, marathon.
- Matrix upload pipeline (PDF, DOC, TXT, images) with OCR + LLM extraction to subjects/topics/subtopics/weights.
- XP + rank engine with configurable multipliers and streak logic.
- Teacher/admin controls for assignments, leaderboards, anti-cheat exam mode, and reporting exports.
- Supabase/Firebase backend for auth, storage, and realtime leaderboards.

## Frontend layers
- **Design system**: React + Vite + Tailwind-ready styles (currently vanilla CSS) with glassmorphism cards and neon gradients.
- **State**: Zustand store for future session/auth/game state.
- **i18n**: `i18next` with locale packs in `src/i18n/locales/*.json`; auto-detects browser language or stored preference.
- **Feature slices**: auth gate, game mode grid, dashboard overview, matrix upload starter.

## AI and data flows (planned)
1. **Question generation engine**
   - 600+ templates per subject stored in `QUESTION_TEMPLATES` with variables for numbers, names, symbols, and difficulty weights.
   - Runtime LLM fills templates, validates answers, and returns rationales per locale.
   - Supports MCQ, T/F, fill-in, numeric calc, matching, drag/drop, essay, diagram labeling, graph analysis, and audio prompts.
2. **Matrix extraction**
   - Upload file → OCR → LLM structured parse → subjects/topics/subtopics/weights → persisted to `SUBJECTS`, `TOPICS`, `MATRICES`.
   - Auto-generates study plans, simulators, and remediation paths per learner.
3. **Solo tutoring**
   - Learner profile analyzed for weak topics; recommendations drive daily challenges and XP boosts.
   - Shadow AI rival for practice pressure with adaptive difficulty.
4. **Multiplayer + leaderboards**
   - Realtime matches stored in `MATCHES`; leaderboards scoped to global/country/school/class/subject/solo.
5. **Offline-friendly**
   - Planned service worker caching of templates, recent questions, and progress; sync once online.

## XP and rank system
- Base XP = difficulty × 10
- Speed bonus = +5
- Streak bonus = streak × 3
- Exam mode multiplier = ×1.5
- Survival mode multiplier = ×2

Ranks:
- Rookie (0 XP)
- Learner (500 XP)
- Scholar (1500 XP)
- Analyst (3500 XP)
- Expert (7000 XP)
- Master (15000 XP)
- World Champion (30000 XP)

## Database schema (Supabase/Postgres)
See `supabase/schema.sql` for DDL.

## Deployment/readiness
- Vite build (`npm run build`) produces production assets.
- Tailwind or design-system integration can be layered on top without structural changes.
- Backend endpoints should expose: auth, question generation, matrix extraction, leaderboard updates, XP ledger, and dashboards.

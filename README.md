# GreenOps

A small React + TypeScript app for tracking and scheduling emissions-related resources and actions. Built with Vite.

**Tech Stack:** React, TypeScript, Vite

**Quick Links:**
- **Files:** `App.tsx`, `index.tsx`, `index.html`, `vite.config.ts`, `tsconfig.json`, `package.json`
- **Components:** `components/EmissionCard.tsx`, `components/Icons.tsx`, `components/ResourceForm.tsx`, `components/Scheduler.tsx`
- **Services:** `services/geminiService.ts`

**Prerequisites**
- Node.js (recommended LTS) and `npm` or `pnpm` installed locally.

**Getting Started**
1. Install dependencies:

```
npm install
```

2. Start the dev server:

```
npm run dev
```

3. Open the app in your browser at the URL printed by Vite (usually `http://localhost:5173`).

**Build**

```
npm run build
npm run preview
```

**Environment variables**
- If you integrate with external APIs (e.g., Gemini), add keys as Vite environment variables in a `.env` file at the project root. Example:

```
VITE_GEMINI_API_KEY=your_api_key_here
```

Access these in code via `import.meta.env.VITE_GEMINI_API_KEY`.

**Project Structure (high level)**
- `App.tsx` : Root application component and routes.
- `index.tsx` / `index.html` : App entry and HTML shell.
- `components/` : Reusable UI components:
	- `EmissionCard.tsx` — displays emission metrics and details.
	- `Icons.tsx` — shared SVG/icon components.
	- `ResourceForm.tsx` — form for creating/updating resources.
	- `Scheduler.tsx` — UI for scheduling tasks or events.
- `services/geminiService.ts` : Service module (AI / external API integration helper).
- `types.ts` : Shared TypeScript types and interfaces.

**Usage notes**
- The UI exposes forms and scheduler controls for creating and managing resources related to emissions tracking. Inspect the components in `components/` to customize behavior.
- If `services/geminiService.ts` communicates with an external AI or API, ensure you have the appropriate credentials and rate limits configured.

**Development tips**
- Add components under `components/` and export them from index files if you want grouped imports.
- Keep shared types in `types.ts` to reuse across components and services.

**Contributing**
- Fork, create a feature branch, add changes, and open a pull request. Keep PRs focused and describe changes clearly.

**Contact / Support**
- For questions about this codebase, open an issue or contact the repository owner.

**License**
- Add or confirm a license file for the project. If none is present, choose an appropriate open-source license.

---

If you'd like, I can also:
- add a simple `README` badge (build/dev) or license file
- create a `.env.example` with recommended env vars
- run `npm install` and start the dev server for a quick smoke test

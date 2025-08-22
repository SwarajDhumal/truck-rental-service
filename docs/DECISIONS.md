### Budgeting App - Decisions (MVP)

- **Scope (lean)**: Pods, Safe-to-Spend, Quick Add, Rebalance, Bills, Daily Check-in, Export (CSV later).
- **Platform**: Enhance existing CRA React app for speed; keep offline-first, no server.
- **Storage**: Dexie (IndexedDB). Tables: `pods`, `transactions`, `bills`.
- **Currency/Locale**: INR; date formatting `en-IN` where needed.
- **Pods cadence**: 10–15 days default; user prompts when creating pod (defaults 14 days).
- **Safe-to-Spend**: Time-proportional allowance minus spend within pod period.
- **Rebalancing**: Linear scaling of pod targets to meet a total budget.
- **Parsing**: SMS/UPI parsing planned as on-device (pending); paste flow first.
- **UX**: Calm, fast, shame-free; Quick Add negative outflow by default.
- **Testing**: Defer e2e to next pod; keep functions pure and small.

### Trade-offs
- Avoided Next.js migration for now to ship faster in existing CRA.
- Minimal UI (no tailwind/shadcn) to keep bundle simple.
- Stored ISO-8601 strings for dates for simplicity with date-fns.

### Security/Privacy
- Local-first only; no network sync. Future pods can add optional export/import.
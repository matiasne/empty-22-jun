# rr2

A production-ready boilerplate using **Next.js 14 (App Router)**, **TypeScript**, and **Tailwind CSS**, organised around **Clean Architecture**.

It ships with a small working example (a Task management API + UI) that demonstrates how each layer connects.

---

## Quick start

```bash
# 1. install dependencies
npm install

# 2. start the dev server
npm run dev

# 3. open
# http://localhost:3000
```

### Scripts

| Command             | Purpose                          |
| ------------------- | -------------------------------- |
| `npm run dev`       | Start Next.js in dev mode        |
| `npm run build`     | Production build                 |
| `npm run start`     | Run the production build         |
| `npm run lint`      | ESLint (with layer-import rules) |
| `npm run format`    | Prettier write                   |
| `npm run type-check`| `tsc --noEmit`                   |

### Try the API

```bash
# create
curl -X POST http://localhost:3000/api/tasks \
  -H "content-type: application/json" \
  -d '{"title":"Read the CLAUDE.md files"}'

# list
curl http://localhost:3000/api/tasks

# complete
curl -X POST http://localhost:3000/api/tasks/<id>/complete

# delete
curl -X DELETE http://localhost:3000/api/tasks/<id>
```

---

## Project structure

```
.
├── app/                            # Next.js App Router (framework-mandated)
│   ├── layout.tsx                  # root layout
│   ├── page.tsx                    # home — bootstraps a use case
│   ├── globals.css                 # tailwind entry
│   └── api/tasks/...               # route handlers — thin bootstrap into TaskController
│
├── src/
│   ├── domain/                     # Business core. Zero outside imports.
│   │   ├── entities/Task.ts
│   │   ├── value-objects/TaskId.ts
│   │   ├── value-objects/TaskTitle.ts
│   │   ├── repositories/TaskRepository.ts        # interface ONLY
│   │   └── errors/DomainError.ts
│   │
│   ├── application/                # Use cases. Imports domain only.
│   │   ├── dtos/TaskDTO.ts
│   │   ├── mappers/TaskMapper.ts
│   │   └── use-cases/
│   │       ├── CreateTaskUseCase.ts
│   │       ├── ListTasksUseCase.ts
│   │       ├── CompleteTaskUseCase.ts
│   │       └── DeleteTaskUseCase.ts
│   │
│   ├── infrastructure/             # I/O. Implements domain/application interfaces.
│   │   ├── config/env.ts
│   │   ├── repositories/InMemoryTaskRepository.ts
│   │   └── container.ts            # composition root (DI wiring)
│   │
│   └── interfaces/                 # Adapters. Translate external input ↔ use cases.
│       ├── http/controllers/TaskController.ts
│       └── web/components/TaskList.tsx
│
├── CLAUDE.md                       # global architecture contract
├── architecture.json               # machine-readable layer rules
├── tailwind.config.ts
├── tsconfig.json
└── package.json
```

The `src/<layer>/CLAUDE.md` files document each layer's specific rules.

---

## Clean Architecture — the layers

### 🟦 `src/domain/`
The **business core**. Pure TypeScript, zero third-party imports, no framework knowledge.
Contains entities, value objects, repository **interfaces** (not implementations) and domain errors.
Entities enforce their own invariants — e.g. `Task.markCompleted()` throws if already completed.

### 🟩 `src/application/`
**Use cases** — one class per user-facing operation, each with an `execute(input)` method.
Receives repository interfaces via constructor injection. Knows WHAT to do, not HOW.
Returns DTOs (never raw entities).

### 🟧 `src/infrastructure/`
Concrete **implementations** of interfaces declared in domain/application:
DB clients, HTTP clients, LLM clients, queues, etc. The composition root
(`container.ts`) is the single place where concrete classes are wired into use cases.
Also the **only** layer allowed to read `process.env`.

### 🟪 `src/interfaces/`
**Entry points**. HTTP controllers, React components, CLI commands, agent handlers.
Thin: validate input → call use case → serialise output. They depend only on
application use cases, never on infrastructure or domain entities directly.

### Dependency rule (ABSOLUTE)

```
interfaces ─────┐
                ├──► application ──► domain
infrastructure ─┘
```

- `domain/` imports **nothing** from outside itself.
- `application/` imports only from `domain/`.
- `infrastructure/` may import `domain/` + `application/` (it implements their interfaces).
- `interfaces/` imports only from `application/`.

These rules are enforced both by:
- `architecture.json` (machine-readable),
- per-layer `CLAUDE.md` files (for AI agents),
- and `no-restricted-imports` overrides in `.eslintrc.json`.

---

## A note on `app/` vs `src/interfaces/`

Next.js requires its router files at `./app/`. We treat those files as a
**framework-mandated thin bootstrap**:

```
app/api/tasks/route.ts        ← Next.js requires this exact path
        │
        ▼  imports & instantiates
src/interfaces/http/controllers/TaskController.ts    ← real adapter logic
        │
        ▼  calls
src/application/use-cases/*UseCase.ts                ← orchestration
        │
        ▼  uses
src/domain/...                                       ← business rules
```

Every route handler in `app/` does only three things: build the controller from the container, delegate, and serialise. All real adapter behaviour lives in `src/interfaces/`.

---

## Extending the boilerplate

| You want to add…                  | Where it goes                                                  |
| --------------------------------- | -------------------------------------------------------------- |
| A new business rule               | `src/domain/` (entity method or domain service)                |
| A new user-facing operation       | `src/application/use-cases/`                                   |
| A real database (Postgres, etc.)  | `src/infrastructure/repositories/` (implement domain interface)|
| A new API endpoint                | `src/interfaces/http/controllers/` + thin `app/api/.../route.ts` |
| An external API client / LLM SDK  | `src/infrastructure/` (behind an interface in `application/`)  |
| Env-var reads                     | `src/infrastructure/config/env.ts`                             |

If a piece of code doesn't fit cleanly in one layer, **stop and reconsider** — see `CLAUDE.md`.

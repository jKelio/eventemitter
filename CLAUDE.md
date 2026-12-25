# CLAUDE.md

## Project Overview

EventEmitter (`@jkelio/event-emitter`) is a TypeScript library for event-driven communication between application layers. It has no runtime dependencies and provides type-safe event subscription and emission via generics.

## Commands

- **Build**: `npm run build` — cleans `dist/` and compiles ESM (`dist/esm`) and CommonJS (`dist/cjs`)
- **Test**: `npm test` — runs Vitest
- **Typecheck**: `npm run typecheck`
- **Lint**: `npm run lint` — ESLint flat config
- **Format**: `npm run format` — Prettier

## Architecture

- `src/lib/event-emitter.ts` — core `EventEmitter<T>` class (subscribe, unsubscribe, emit)
- `src/lib/event-emitter.factory.ts` — factory for creating emitter instances
- `src/lib/event-observer.ts` — `EventObserver<T>`, holds the handlers of a single event (formerly `@jkelio/event-observer`)
- `src/lib/event-subject.ts` — interface implemented by `EventObserver`
- `src/lib/emitter-subject.ts` — interface mapping event names to observers
- `src/lib/utils.ts` — helper utilities (createName, hasOwnProperty)
- `src/index.ts` — public API exports

Tests live in `test/lib/` and mirror the source structure (`*.test.ts`).

## Conventions

- TypeScript with strict mode, targeting ES2020
- Relative imports need the `.js` extension, otherwise the ESM output breaks in Node
- Generic type parameter `<T>` for type-safe events
- camelCase for functions/methods
- CI via GitHub Actions

# Contributing

Thanks for helping build Optima Profiler.

This repository is a starter for Soroban static analysis work, so contributions
should stay focused, reviewable, and tied to a clear outcome.

## Setup

1. Install dependencies with `npm install`.
2. Run the app locally with `npm run dev`.
3. Validate the workspace with `npm run lint`, `npm run typecheck`, and
   `npm run build` before opening a pull request.

If you are touching Rust workspace code later, keep the same standard: add or
update tests and make sure the workspace still builds cleanly.

## Coding Expectations

- Keep changes scoped to one analysis, documentation, or UI concern.
- Prefer small heuristics that are easy to explain and test.
- Document assumptions around Soroban cost models, XDR encoding, and fee impact.
- Preserve the scaffold routes and sample flows unless the issue explicitly
  replaces them.

## Testing Expectations

- Add or update tests for every new heuristic or regression fix.
- Include fixture coverage for Wasm inputs when analysis behavior changes.
- Verify that the homepage and explorer routes still render after UI edits.
- Call out any intentionally untested gaps in the pull request description.

## Scoped Issue Categories

Use the Wave format to keep work organized:

- `bug-report` for wrong output, broken flows, or regressions
- `feature-proposal` for new Wasm heuristics, scoring, or report formats
- `maintenance-task` for docs, cleanup, dependency bumps, and test maintenance

Each issue should answer:

- What problem are we solving?
- What files or modules are in scope?
- How will we validate the change?
- What should be left for a follow-up issue?

## Pull Requests

Keep pull requests small enough to review in one sitting. If the work naturally
spans multiple concerns, split it into separate issues and PRs instead of
bundling them together.

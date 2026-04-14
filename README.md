# Optima Profiler

Optima Profiler is a contribution-ready starter for a Soroban static analysis
tool. The project focuses on compiled WebAssembly, XDR encoding efficiency, and
struct layout decisions that can affect fees.

The current repo keeps the Stellar scaffold UI functional while establishing the
docs, issue templates, and repo metadata needed for analysis work.

## Overview

Optima Profiler is intended to help contributors:

- inspect compiled Wasm artifacts for fee-heavy patterns
- flag inefficient XDR encoding paths
- recommend struct reordering opportunities
- document Soroban cost-model behavior with concrete examples

## Architecture

The scaffold is organized so the analysis work can grow in a few clear modules:

- `src/` contains the React shell, explorer routes, and project branding
- `contracts/` and `packages/` preserve the existing example contract workflow
- `WAVE.md` defines the issue shape we want for analysis, tests, and docs work
- `.github/ISSUE_TEMPLATE/` keeps incoming work scoped and reviewable

Planned analysis-side modules for future work:

- Wasm ingestion and artifact normalization
- heuristic runners for serialization and layout checks
- gas and fee regression test suites
- cost-model reference notes and documentation pages

## Getting Started

1. Install the usual Stellar and Node.js prerequisites from the Soroban docs.
2. Install dependencies with `npm install`.
3. Start the local frontend with `npm run dev`.
4. Use the debug and transaction explorers to confirm the scaffold is healthy
   before adding new analysis heuristics.

Useful commands:

```bash
npm run dev
npm run lint
npm run typecheck
npm run build
```

## Roadmap

The first contribution waves should focus on:

- Wasm analysis heuristics with small, testable outputs
- gas-optimization fixtures that prove the heuristics matter
- documentation for Soroban cost models, fee drivers, and assumptions
- richer reporting for inefficient XDR encoding and struct layout suggestions

Later work can add:

- CLI and CI integration for batch analysis
- SARIF or JSON export formats
- regression baselines for optimization findings
- project-specific dashboards or comparison views

## Wave Issue Strategy

Use `WAVE.md` as the canonical copy-paste format for issue creation. The
expected issue types are:

- `bug-report` for incorrect findings, broken analysis, or UI regressions
- `feature-proposal` for new heuristics, reports, or scoring logic
- `maintenance-task` for docs, dependency updates, and test hygiene

Keep each issue scoped to one outcome:

- one heuristic or one fixture set
- one documentation gap or one cost-model topic
- one maintenance goal with a clear validation step

When in doubt, prefer the smallest version of the work that can be reviewed and
merged independently.

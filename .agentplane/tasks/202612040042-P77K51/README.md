---
id: "202612040042-P77K51"
title: "Port Calc structural formula and group updates"
result_summary: "Ported native shared and singleton structural formula reference updates, original undo and listener sequencing, and delayed recalculation. CALC-1001 documents the upstream stationary-group listener offset."
status: "DONE"
priority: "med"
owner: "CODER"
revision: 10
origin:
  system: "manual"
depends_on:
  - "202612040032-TSPRKW"
tags:
  - "calc"
  - "core"
task_kind: "code"
mutation_scope: "code"
verify: []
plan_approval:
  state: "approved"
  updated_at: "2026-12-04T00:43:09.935Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-12-04T00:54:07.481Z"
  updated_by: "CODER"
  note: "68 focused tests passed with application typecheck, lint, formatting, JSDoc, size, module boundaries, and canonical provenance."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-12-04T00:54:08.280Z"
  updated_by: "EVALUATOR"
  note: "The native formula and group structural reference phase is implemented and independently verified."
  evaluated_sha: "8f5c766eba7d569b1b7fb736d90ffa6a059c35d0"
  blueprint_digest: "a0f0b773f23bfc8dd145ec7fc35996c478670a1792a741b440726cd37de30035"
  evidence_refs:
    - ".agentplane/tasks/202612040042-P77K51/README.md"
    - ".agentplane/tasks/202612040042-P77K51/quality/20261204-005408280-recovery-context/quality-report.json"
    - ".agentplane/tasks/202612040042-P77K51/quality/20261204-005408280-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202612040042-P77K51/quality/20261204-005408280-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202612040042-P77K51/blueprint/resolved-snapshot.json"
    - "output/calc-next/group-verified-tests.log"
    - "output/calc-next/group-provenance.log"
    - "8f5c766eba7d"
  findings:
    - "Actual stored formulas and groups retain the native order for token mutation, position movement, undo snapshots, listener teardown and deferred dirtying."
commit:
  hash: "8f5c766eba7d569b1b7fb736d90ffa6a059c35d0"
  message: "✨ P77K51 calc: port structural formula and group updates"
comments:
  -
    author: "CODER"
    body: "Start: continue direct-mode task in current checkout."
  -
    author: "CODER"
    body: "Verified: 68 focused tests, application types, scoped quality checks, runtime boundaries and pinned provenance passed."
events:
  -
    type: "status"
    at: "2026-12-04T00:43:19.857Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: continue direct-mode task in current checkout."
  -
    type: "verify"
    at: "2026-12-04T00:54:07.481Z"
    author: "CODER"
    state: "ok"
    note: "68 focused tests passed with application typecheck, lint, formatting, JSDoc, size, module boundaries, and canonical provenance."
  -
    type: "status"
    at: "2026-12-04T00:55:32.871Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: 68 focused tests, application types, scoped quality checks, runtime boundaries and pinned provenance passed."
doc_version: 3
doc_updated_at: "2026-12-04T00:55:32.871Z"
doc_updated_by: "CODER"
description: "Bind native structural reference shift to ScFormulaCell and ScColumn, including group boundary checks, undo token snapshots, deferred dirtiness and listener preparation. Preserve native group behavior and distinguish document-level range orchestration as its own owner."
sections:
  Summary: |-
    Port Calc structural formula and group updates

    Bind native structural reference shift to ScFormulaCell and ScColumn, including group boundary checks, undo token snapshots, deferred dirtiness and listener preparation. Preserve native group behavior and distinguish document-level range orchestration as its own owner.
  Scope: "Cover ScFormulaCell shift and deferred recalculation, ScTokenArray group reference-bound checks, SharedFormulaUtil ordered splitting, ScColumn shared group traversal and snapshots, and their native reference-phase tests and provenance. Keep the document-level shift, storage relocation, and end-to-end UI orchestration at their existing owners. Record suspicious upstream listener behavior and preserve the source ordering."
  Plan: "Port the original token-bound algorithms, single-cell reference state and deferred recalculation, then wire group traversal and split/rebuild metadata before storage shifts. Verify Calc pinned fixtures within this operation phase and audit the group snapshot/listening contract."
  Verify Steps: |-
    1. Run focused structural reference, shared formula, listener context and vertical storage tests, including native scenarios for deletion, insertion with expanded references, grouped formulas and undo snapshots.
    2. Run application typecheck, scoped lint, formatting, JSDoc, source provenance, module boundaries, size and diff checks.
    3. Compare production paths and recorded findings with pinned LibreOffice formulacell.cxx, column.cxx, token.cxx and sharedformula.cxx.
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-12-04T00:54:07.481Z — VERIFY — ok

    By: CODER

    Note: 68 focused tests passed with application typecheck, lint, formatting, JSDoc, size, module boundaries, and canonical provenance.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-04T00:54:06.758Z, excerpt_hash=sha256:ea04988de86925ddf19638bd73cca980f7fac69be9bf37fb5cd9b93ed088d1ba

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office-calc/.agentplane/tasks/202612040042-P77K51/blueprint/resolved-snapshot.json
    - old_digest: a0f0b773f23bfc8dd145ec7fc35996c478670a1792a741b440726cd37de30035
    - current_digest: a0f0b773f23bfc8dd145ec7fc35996c478670a1792a741b440726cd37de30035
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202612040042-P77K51

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202612040042-P77K51
    - diagnostic_command: none
    - source_of_truth: route=task_next_action diagnostic=task_next_action remote=not_checked
    - freshness: route=computed_local remote=remote_skipped
    - repeat_allowed: false
    - repeat_stop_condition: do not repeat task verify-show; complete the approved semantic work and verification before recomputing the route
    - risks: none

    <!-- END VERIFICATION RESULTS -->
  Rollback Plan: |-
    - Revert task-related commit(s).
    - Re-run required checks to confirm rollback safety.
  Findings: |-
    The implementation follows the pinned Calc token-boundary, formula-cell and column group owners. The column checks physical and relative-reference split points before changing shared code. Undo snapshots keep the original formula positions. Position-sensitive formulas defer recalculation until storage moves and listeners restart. The change-track scope retains the native deletion-undo distinction.

    CALC-1001 records the original inverse shift offset used for end-listening even when the shared formula group stays stationary. The regression observes the actual listener context and preserves the original offset.

    Caller preconditions: the operation supplies an admitted shifted rectangle, updates the document's broadcast areas in native order and passes a real undo document when requesting snapshots. The shared snapshot path implements the undo-column batch adoption branch. Vertical storage is already available. Document/table execution, named-range updates at their owning scope, horizontal storage transfer and linked-area resizing remain open.

    The first related run passed 66 cases and found two legacy expectations that still required the previous unsupported-mode exceptions. Updated both expectations to cover supported no-op shifts while retaining the unrelated unsupported-mode and shared compilation guards.

    - Command: `cd apps/office && ../../node_modules/.bin/vitest run --config ../../output/calc-next/XDPBX1-vitest.config.ts src/sc/source/core/data/column.shift.test.ts src/sc/source/core/data/column.structural.test.ts src/sc/source/core/tool/token.shift.test.ts src/sc/source/core/tool/shared-formula.test.ts src/sc/source/core/data/listener-context.test.ts src/sc/source/core/data/clipboard-reference.test.ts --maxWorkers=1 --testTimeout=90000 --reporter=verbose`.
    - Result: pass.
    - Evidence: 68 related tests in six files in `output/calc-next/group-verified-tests.log`.
    - Scope: native insertion/deletion formula scenarios, shared group boundaries and positions, undo history, relative-name and listener contracts, column storage and unchanged clipboard operations.

    - Command: `cd apps/office && npm run typecheck`. Scoped ESLint, Prettier and JSDoc followed the changed source paths. `npm run check:file-size`, `node scripts/check-module-boundaries.mjs` and `git diff --check` ran from the repository root.
    - Result: pass.
    - Evidence: `output/calc-next/group-typecheck-final.log`, `group-lint-final.log`, `group-format.log`, `group-jsdoc.log`, `group-size.log` and `group-boundaries.log`.
    - Scope: application types and changed source, docs and registry records, authored size and runtime boundary rules.

    - Command: `./node_modules/.bin/tsx output/calc-next/group-provenance.ts`.
    - Result: pass.
    - Evidence: eight mapped runtime modules, zero semantic violations and 27 resolved markers.
    - Scope: canonical registry and pinned source evidence for this phase.

    The verification scope follows the user's instruction to run related suites and avoid a full test run on this host.
id_source: "generated"
---
## Summary

Port Calc structural formula and group updates

Bind native structural reference shift to ScFormulaCell and ScColumn, including group boundary checks, undo token snapshots, deferred dirtiness and listener preparation. Preserve native group behavior and distinguish document-level range orchestration as its own owner.

## Scope

Cover ScFormulaCell shift and deferred recalculation, ScTokenArray group reference-bound checks, SharedFormulaUtil ordered splitting, ScColumn shared group traversal and snapshots, and their native reference-phase tests and provenance. Keep the document-level shift, storage relocation, and end-to-end UI orchestration at their existing owners. Record suspicious upstream listener behavior and preserve the source ordering.

## Plan

Port the original token-bound algorithms, single-cell reference state and deferred recalculation, then wire group traversal and split/rebuild metadata before storage shifts. Verify Calc pinned fixtures within this operation phase and audit the group snapshot/listening contract.

## Verify Steps

1. Run focused structural reference, shared formula, listener context and vertical storage tests, including native scenarios for deletion, insertion with expanded references, grouped formulas and undo snapshots.
2. Run application typecheck, scoped lint, formatting, JSDoc, source provenance, module boundaries, size and diff checks.
3. Compare production paths and recorded findings with pinned LibreOffice formulacell.cxx, column.cxx, token.cxx and sharedformula.cxx.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-12-04T00:54:07.481Z — VERIFY — ok

By: CODER

Note: 68 focused tests passed with application typecheck, lint, formatting, JSDoc, size, module boundaries, and canonical provenance.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-04T00:54:06.758Z, excerpt_hash=sha256:ea04988de86925ddf19638bd73cca980f7fac69be9bf37fb5cd9b93ed088d1ba

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office-calc/.agentplane/tasks/202612040042-P77K51/blueprint/resolved-snapshot.json
- old_digest: a0f0b773f23bfc8dd145ec7fc35996c478670a1792a741b440726cd37de30035
- current_digest: a0f0b773f23bfc8dd145ec7fc35996c478670a1792a741b440726cd37de30035
- route_changed: no
- safe_command: agentplane blueprint snapshot 202612040042-P77K51

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202612040042-P77K51
- diagnostic_command: none
- source_of_truth: route=task_next_action diagnostic=task_next_action remote=not_checked
- freshness: route=computed_local remote=remote_skipped
- repeat_allowed: false
- repeat_stop_condition: do not repeat task verify-show; complete the approved semantic work and verification before recomputing the route
- risks: none

<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings

The implementation follows the pinned Calc token-boundary, formula-cell and column group owners. The column checks physical and relative-reference split points before changing shared code. Undo snapshots keep the original formula positions. Position-sensitive formulas defer recalculation until storage moves and listeners restart. The change-track scope retains the native deletion-undo distinction.

CALC-1001 records the original inverse shift offset used for end-listening even when the shared formula group stays stationary. The regression observes the actual listener context and preserves the original offset.

Caller preconditions: the operation supplies an admitted shifted rectangle, updates the document's broadcast areas in native order and passes a real undo document when requesting snapshots. The shared snapshot path implements the undo-column batch adoption branch. Vertical storage is already available. Document/table execution, named-range updates at their owning scope, horizontal storage transfer and linked-area resizing remain open.

The first related run passed 66 cases and found two legacy expectations that still required the previous unsupported-mode exceptions. Updated both expectations to cover supported no-op shifts while retaining the unrelated unsupported-mode and shared compilation guards.

- Command: `cd apps/office && ../../node_modules/.bin/vitest run --config ../../output/calc-next/XDPBX1-vitest.config.ts src/sc/source/core/data/column.shift.test.ts src/sc/source/core/data/column.structural.test.ts src/sc/source/core/tool/token.shift.test.ts src/sc/source/core/tool/shared-formula.test.ts src/sc/source/core/data/listener-context.test.ts src/sc/source/core/data/clipboard-reference.test.ts --maxWorkers=1 --testTimeout=90000 --reporter=verbose`.
- Result: pass.
- Evidence: 68 related tests in six files in `output/calc-next/group-verified-tests.log`.
- Scope: native insertion/deletion formula scenarios, shared group boundaries and positions, undo history, relative-name and listener contracts, column storage and unchanged clipboard operations.

- Command: `cd apps/office && npm run typecheck`. Scoped ESLint, Prettier and JSDoc followed the changed source paths. `npm run check:file-size`, `node scripts/check-module-boundaries.mjs` and `git diff --check` ran from the repository root.
- Result: pass.
- Evidence: `output/calc-next/group-typecheck-final.log`, `group-lint-final.log`, `group-format.log`, `group-jsdoc.log`, `group-size.log` and `group-boundaries.log`.
- Scope: application types and changed source, docs and registry records, authored size and runtime boundary rules.

- Command: `./node_modules/.bin/tsx output/calc-next/group-provenance.ts`.
- Result: pass.
- Evidence: eight mapped runtime modules, zero semantic violations and 27 resolved markers.
- Scope: canonical registry and pinned source evidence for this phase.

The verification scope follows the user's instruction to run related suites and avoid a full test run on this host.

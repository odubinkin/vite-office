---
id: "202612040032-TSPRKW"
title: "Port Calc column storage for vertical structural edits"
result_summary: "Ported native vertical column storage shifts and canonical attribute inheritance. Verified formula positions and group seam after deletion."
status: "DONE"
priority: "med"
owner: "CODER"
revision: 10
origin:
  system: "manual"
depends_on:
  - "202612040022-5DFMKD"
tags:
  - "calc"
  - "core"
task_kind: "code"
mutation_scope: "code"
verify: []
plan_approval:
  state: "approved"
  updated_at: "2026-12-04T00:33:20.172Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-12-04T00:39:49.689Z"
  updated_by: "CODER"
  note: "42 targeted Calc tests passed. Application typecheck, scoped lint and format, JSDoc, size, boundaries and canonical provenance passed."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-12-04T00:39:50.500Z"
  updated_by: "EVALUATOR"
  note: "Pinned vertical column storage responsibilities are implemented and verified at the admitted storage boundary."
  evaluated_sha: "b07fd5e4bfff1d3b1e173f34ddc688c095aa895c"
  blueprint_digest: "32fa827512fc1630239cfcef70580b79550da57fc92b7571a9938e14a4129d33"
  evidence_refs:
    - ".agentplane/tasks/202612040032-TSPRKW/README.md"
    - ".agentplane/tasks/202612040032-TSPRKW/quality/20261204-003950500-recovery-context/quality-report.json"
    - ".agentplane/tasks/202612040032-TSPRKW/quality/20261204-003950500-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202612040032-TSPRKW/quality/20261204-003950500-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202612040032-TSPRKW/blueprint/resolved-snapshot.json"
    - "output/calc-next/shift-verified-tests.log"
    - "output/calc-next/shift-provenance.log"
    - "b07fd5e4b"
  findings:
    - "Native predecessor and tail formatting, store ownership and row capacity, and deletion group rejoining are covered."
commit:
  hash: "b07fd5e4bfff1d3b1e173f34ddc688c095aa895c"
  message: "✨ TSPRKW calc: port vertical column storage shifts"
comments:
  -
    author: "CODER"
    body: "Start: continue direct-mode task in current checkout."
  -
    author: "CODER"
    body: "Verified: 42 focused tests, application typecheck, lint, formatting, source provenance, and boundary checks passed."
events:
  -
    type: "status"
    at: "2026-12-04T00:33:28.321Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: continue direct-mode task in current checkout."
  -
    type: "verify"
    at: "2026-12-04T00:39:49.689Z"
    author: "CODER"
    state: "ok"
    note: "42 targeted Calc tests passed. Application typecheck, scoped lint and format, JSDoc, size, boundaries and canonical provenance passed."
  -
    type: "status"
    at: "2026-12-04T00:41:24.692Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: 42 focused tests, application typecheck, lint, formatting, source provenance, and boundary checks passed."
doc_version: 3
doc_updated_at: "2026-12-04T00:41:24.693Z"
doc_updated_by: "CODER"
description: "Port native attribute run inheritance and vertical row insertion and deletion across the Calc column block stores and refresh physical formula positions and groups at that ownership boundary. Establish the storage prerequisite for document reference orchestration and area-link resize."
sections:
  Summary: |-
    Port Calc column storage for vertical structural edits

    Port native attribute run inheritance and vertical row insertion and deletion across the Calc column block stores and refresh physical formula positions and groups at that ownership boundary. Establish the storage prerequisite for document reference orchestration and area-link resize.
  Scope: "Port ScAttrArray::InsertRow/DeleteRow and the storage bodies of ScColumn::InsertRow/DeleteRow for the represented stores. Preserve compressed canonical formatting runs, column ownership, moved notes and broadcaster identities, and the native deletion boundary for formula positions and group rejoining. Document reference updates, table geometry, horizontal transfer, and browser routing follow at their existing owners."
  Plan: "Port the pinned attribute endpoint transformations and merge-flag repair. Wire the canonical mdds stores with fixed row capacity and the native formula position and group contract. Verify owned stores, row-zero and bottom-edge formatting, and adjacent group boundaries with focused Calc tests. Record source provenance and any remaining integration preconditions."
  Verify Steps: |-
    1. Run focused Calc attribute, structural column, reference shift and shared formula tests. Cover row-zero inheritance, edge deletion, note/formula identity and text/broadcaster alignment, and native formula grouping at row deletion.
    2. Run application typecheck and scoped lint, formatting, provenance, module boundary and diff checks.
    3. Compare native ownership/order against attarray.cxx, column.cxx and column3.cxx, record represented stores and caller preconditions, and verify clean tracked state after closeout.
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-12-04T00:39:49.689Z — VERIFY — ok

    By: CODER

    Note: 42 targeted Calc tests passed. Application typecheck, scoped lint and format, JSDoc, size, boundaries and canonical provenance passed.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-04T00:39:48.945Z, excerpt_hash=sha256:101c9ec50be8cc37e9f708694ba04a219f43c29dc4a33c3c568b0d7ab522770b

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office-calc/.agentplane/tasks/202612040032-TSPRKW/blueprint/resolved-snapshot.json
    - old_digest: 32fa827512fc1630239cfcef70580b79550da57fc92b7571a9938e14a4129d33
    - current_digest: 32fa827512fc1630239cfcef70580b79550da57fc92b7571a9938e14a4129d33
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202612040032-TSPRKW

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202612040032-TSPRKW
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
    Pinned `sc/source/core/data/attarray.cxx` provides predecessor extension, row-zero default restoration, run removal and bottom flag cleanup. `sc/inc/column.hxx`, `column.cxx` and `column3.cxx` define the default-column forwarding and the order of store mutation, physical formula position updates and group joining. The tests exercise the formatting assertions of `testTdf140027` and the storage part of `testFormulaRefUpdate` without claiming their document or UI layers.

    The caller must provide admitted row bounds and prepare references, positions and formula groups before insertion. On deletion the column updates surviving positions from the store and returns the newly joined boundary so the document can rebuild listeners. Conditional-format ranges, table geometry, drawing captions, LOK comments, sparklines and the formula-group compute cache are outside this column slice. Document reference orchestration, horizontal transfer and linked-area resize remain open.

    - Command: `cd apps/office && ../../node_modules/.bin/vitest run --config ../../output/calc-next/XDPBX1-vitest.config.ts src/sc/source/core/data/column.structural.test.ts src/sc/source/core/data/attarray.test.ts src/sc/source/core/tool/token.shift.test.ts src/sc/source/core/tool/shared-formula.test.ts --maxWorkers=1 --testTimeout=90000 --reporter=verbose`.
    - Result: pass.
    - Evidence: 42 tests across four files in `output/calc-next/shift-verified-tests.log`.
    - Scope: canonical row runs, merge reset, row-zero and tail semantics, storage identities, formula group seam and existing reference behavior.

    - Command: `cd apps/office && npm run typecheck`. Scoped ESLint, Prettier and JSDoc followed the changed source paths. `npm run check:file-size`, `node scripts/check-module-boundaries.mjs` and `git diff --check` ran from the repository root.
    - Result: pass.
    - Evidence: `output/calc-next/shift-typecheck-final.log`, `shift-lint-final.log`, `shift-format.log`, `shift-jsdoc.log`, `shift-size.log` and `shift-boundaries.log`.
    - Scope: application types, six authored source paths, file limits and module dependency boundaries.

    - Command: `./node_modules/.bin/tsx output/calc-next/shift-provenance.ts`.
    - Result: pass.
    - Evidence: five mapped runtime modules, zero semantic violations and eighteen resolved evidence markers in `output/calc-next/shift-provenance.log`.
    - Scope: changed Calc registry records and pinned LibreOffice owners.

    The verification scope follows the user's instruction to run related suites and avoid a full test run on this host.
id_source: "generated"
---
## Summary

Port Calc column storage for vertical structural edits

Port native attribute run inheritance and vertical row insertion and deletion across the Calc column block stores and refresh physical formula positions and groups at that ownership boundary. Establish the storage prerequisite for document reference orchestration and area-link resize.

## Scope

Port ScAttrArray::InsertRow/DeleteRow and the storage bodies of ScColumn::InsertRow/DeleteRow for the represented stores. Preserve compressed canonical formatting runs, column ownership, moved notes and broadcaster identities, and the native deletion boundary for formula positions and group rejoining. Document reference updates, table geometry, horizontal transfer, and browser routing follow at their existing owners.

## Plan

Port the pinned attribute endpoint transformations and merge-flag repair. Wire the canonical mdds stores with fixed row capacity and the native formula position and group contract. Verify owned stores, row-zero and bottom-edge formatting, and adjacent group boundaries with focused Calc tests. Record source provenance and any remaining integration preconditions.

## Verify Steps

1. Run focused Calc attribute, structural column, reference shift and shared formula tests. Cover row-zero inheritance, edge deletion, note/formula identity and text/broadcaster alignment, and native formula grouping at row deletion.
2. Run application typecheck and scoped lint, formatting, provenance, module boundary and diff checks.
3. Compare native ownership/order against attarray.cxx, column.cxx and column3.cxx, record represented stores and caller preconditions, and verify clean tracked state after closeout.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-12-04T00:39:49.689Z — VERIFY — ok

By: CODER

Note: 42 targeted Calc tests passed. Application typecheck, scoped lint and format, JSDoc, size, boundaries and canonical provenance passed.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-04T00:39:48.945Z, excerpt_hash=sha256:101c9ec50be8cc37e9f708694ba04a219f43c29dc4a33c3c568b0d7ab522770b

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office-calc/.agentplane/tasks/202612040032-TSPRKW/blueprint/resolved-snapshot.json
- old_digest: 32fa827512fc1630239cfcef70580b79550da57fc92b7571a9938e14a4129d33
- current_digest: 32fa827512fc1630239cfcef70580b79550da57fc92b7571a9938e14a4129d33
- route_changed: no
- safe_command: agentplane blueprint snapshot 202612040032-TSPRKW

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202612040032-TSPRKW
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

Pinned `sc/source/core/data/attarray.cxx` provides predecessor extension, row-zero default restoration, run removal and bottom flag cleanup. `sc/inc/column.hxx`, `column.cxx` and `column3.cxx` define the default-column forwarding and the order of store mutation, physical formula position updates and group joining. The tests exercise the formatting assertions of `testTdf140027` and the storage part of `testFormulaRefUpdate` without claiming their document or UI layers.

The caller must provide admitted row bounds and prepare references, positions and formula groups before insertion. On deletion the column updates surviving positions from the store and returns the newly joined boundary so the document can rebuild listeners. Conditional-format ranges, table geometry, drawing captions, LOK comments, sparklines and the formula-group compute cache are outside this column slice. Document reference orchestration, horizontal transfer and linked-area resize remain open.

- Command: `cd apps/office && ../../node_modules/.bin/vitest run --config ../../output/calc-next/XDPBX1-vitest.config.ts src/sc/source/core/data/column.structural.test.ts src/sc/source/core/data/attarray.test.ts src/sc/source/core/tool/token.shift.test.ts src/sc/source/core/tool/shared-formula.test.ts --maxWorkers=1 --testTimeout=90000 --reporter=verbose`.
- Result: pass.
- Evidence: 42 tests across four files in `output/calc-next/shift-verified-tests.log`.
- Scope: canonical row runs, merge reset, row-zero and tail semantics, storage identities, formula group seam and existing reference behavior.

- Command: `cd apps/office && npm run typecheck`. Scoped ESLint, Prettier and JSDoc followed the changed source paths. `npm run check:file-size`, `node scripts/check-module-boundaries.mjs` and `git diff --check` ran from the repository root.
- Result: pass.
- Evidence: `output/calc-next/shift-typecheck-final.log`, `shift-lint-final.log`, `shift-format.log`, `shift-jsdoc.log`, `shift-size.log` and `shift-boundaries.log`.
- Scope: application types, six authored source paths, file limits and module dependency boundaries.

- Command: `./node_modules/.bin/tsx output/calc-next/shift-provenance.ts`.
- Result: pass.
- Evidence: five mapped runtime modules, zero semantic violations and eighteen resolved evidence markers in `output/calc-next/shift-provenance.log`.
- Scope: changed Calc registry records and pinned LibreOffice owners.

The verification scope follows the user's instruction to run related suites and avoid a full test run on this host.

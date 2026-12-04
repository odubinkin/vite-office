---
id: "202612040056-BSHF8T"
title: "Connect Calc workbook structural reference updates"
result_summary: "Connected native workbook structural reference updates across represented metadata owners and sheet formulas. Documented CALC-1002 through CALC-1004."
status: "DONE"
priority: "med"
owner: "CODER"
revision: 10
origin:
  system: "manual"
depends_on:
  - "202612040042-P77K51"
tags:
  - "calc"
  - "core"
task_kind: "code"
mutation_scope: "code"
verify: []
plan_approval:
  state: "approved"
  updated_at: "2026-12-04T00:57:11.088Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-12-04T01:07:10.402Z"
  updated_by: "CODER"
  note: "72 focused tests passed with application typecheck, scoped lint and formatting, JSDoc, size, boundaries and pinned provenance."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-12-04T01:07:11.105Z"
  updated_by: "EVALUATOR"
  note: "Workbook structural reference dispatch retains pinned ownership and passes document and browser regressions."
  evaluated_sha: "7c45ce71e35793067c30f55c3cdc249ffead2f88"
  blueprint_digest: "4a224913f1880360b6eefb4dedd7a0394139a732cf4385794af6302fb32f5b77"
  evidence_refs:
    - ".agentplane/tasks/202612040056-BSHF8T/README.md"
    - ".agentplane/tasks/202612040056-BSHF8T/quality/20261204-010711105-recovery-context/quality-report.json"
    - ".agentplane/tasks/202612040056-BSHF8T/quality/20261204-010711105-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202612040056-BSHF8T/quality/20261204-010711105-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202612040056-BSHF8T/blueprint/resolved-snapshot.json"
    - "output/calc-next/docshift-verified-tests.log"
    - "output/calc-next/docshift-provenance.log"
    - "7c45ce71e35793067c30f55c3cdc249ffead2f88"
  findings:
    - "Metadata updates reach existing workbook and table owners in native order, and named formulas recalculate using their relocated definitions."
commit:
  hash: "7c45ce71e35793067c30f55c3cdc249ffead2f88"
  message: "✨ BSHF8T calc: connect workbook structural reference updates"
comments:
  -
    author: "CODER"
    body: "Start: continue direct-mode task in current checkout."
  -
    author: "CODER"
    body: "Verified: 72 targeted Calc tests, application typecheck, scoped quality checks and pinned provenance passed."
events:
  -
    type: "status"
    at: "2026-12-04T00:57:25.663Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: continue direct-mode task in current checkout."
  -
    type: "verify"
    at: "2026-12-04T01:07:10.402Z"
    author: "CODER"
    state: "ok"
    note: "72 focused tests passed with application typecheck, scoped lint and formatting, JSDoc, size, boundaries and pinned provenance."
  -
    type: "status"
    at: "2026-12-04T01:08:24.028Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: 72 targeted Calc tests, application typecheck, scoped quality checks and pinned provenance passed."
doc_version: 3
doc_updated_at: "2026-12-04T01:08:24.029Z"
doc_updated_by: "CODER"
description: "Admit structural shifts at ScDocument and ScTable, preserving the upstream order for names, database ranges, linked-area destinations, validation, print ranges and live formula owners. Carry forward pinned reference tests and document source edge cases."
sections:
  Summary: |-
    Connect Calc workbook structural reference updates

    Admit structural shifts at ScDocument and ScTable, preserving the upstream order for names, database ranges, linked-area destinations, validation, print ranges and live formula owners. Carry forward pinned reference tests and document source edge cases.
  Scope: "Implement the structural reference phase at document and table owners. Port named token and database range adjustment, label and validation dispatch, area-link anchor updates, print/repeat ranges, and real all-sheet formula traversal. Keep physical row and column mutation, FitBlock and UI commands at their original follow-on owners. Capture related questionable upstream behavior in the Calc findings log."
  Plan: "Port the name and database update boundaries, then wire the proven range, reference and formula owners in native document order. Verify scoped names, actual cross-sheet formulas, virtual last-row deletion, database and linked destinations, and affected print/repeat descriptors."
  Verify Steps: |-
    1. Run focused reference, named formula, database, area-link and relevant conditional or validation suites. Verify document structural dispatch with native named insertion/deletion fixtures and actual sparse sheets.
    2. Run application typecheck, scoped lint, format, JSDoc, module boundaries, file-size, source provenance and diff checks.
    3. Record represented dispatch and native quirks, then close the verified task.
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-12-04T01:07:10.402Z — VERIFY — ok

    By: CODER

    Note: 72 focused tests passed with application typecheck, scoped lint and formatting, JSDoc, size, boundaries and pinned provenance.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-04T01:07:09.796Z, excerpt_hash=sha256:da29d244a7d2abf4930afdf8d14a3127cd604048cf550f1f152dc495519b2075

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office-calc/.agentplane/tasks/202612040056-BSHF8T/blueprint/resolved-snapshot.json
    - old_digest: 4a224913f1880360b6eefb4dedd7a0394139a732cf4385794af6302fb32f5b77
    - current_digest: 4a224913f1880360b6eefb4dedd7a0394139a732cf4385794af6302fb32f5b77
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202612040056-BSHF8T

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202612040056-BSHF8T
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
    The document admits native insert/delete updates, including the virtual terminal deletion strip, and routes represented workbook owners before populated sheets. The table updates local names before live formulas, recomputes print and repeat coordinates, and routes conditional and enhanced protection ranges. The named token operation preserves relative axes, sticky endpoints, named expansion and movement rules. Database ranges update their existing query, sort and subtotal ownership. Linked destinations retain the later registered link on anchor collisions.

    CALC-1002 covers default-column row formatting updates on a sheet outside the edited tab interval. CALC-1003 covers the missing perpendicular overlap check for adjacent named range expansion. CALC-1004 covers the per-criterion movement of the database filter boundary. The local regressions preserve the pinned behavior.

    The first new run found an incorrect test import for ScRangePair. The broader related run found one old conditional formula test expecting the anchor to shift without rebasing the relative reference. The native condition entry now adjusts its tokens at the old source position and the test keeps the reference to the unshifted original cell.

    The task covers the reference phase. Physical row and column edit operations, broadcast staging, relocation of nonrepresented drawing, pivot and chart services, FitBlock execution and linked range resize remain open. Calc already maintains the reference-expansion policy from its actual input options. The registered filter criteria represent active entries. Native empty/inactive query slots and unrepresented database table-column name caches are outside this slice.

    - Command: `cd apps/office && ../../node_modules/.bin/vitest run --config ../../output/calc-next/XDPBX1-vitest.config.ts src/sc/source/core/data/document.reference-shift.test.ts src/sc/source/core/data/column.shift.test.ts src/sc/source/core/data/clipboard-reference.test.ts src/sc/source/core/data/conditional-copy.test.ts src/sc/source/core/data/conditio.entry.test.ts src/sc/source/core/data/validation-input.test.ts src/sc/browser/presentation/calc-links.test.tsx src/sc/source/filter/oox/excelfilter.enhanced-protection.test.ts --maxWorkers=1 --testTimeout=90000 --reporter=verbose`.
    - Result: pass.
    - Evidence: 72 tests across eight related suites in `output/calc-next/docshift-verified-tests.log`.
    - Scope: workbook names and formula dependencies, virtual strips, table metadata, conditional and validation operands, linked destinations and protection.

    - Command: `cd apps/office && npm run typecheck`. Scoped ESLint, Prettier and JSDoc followed the changed source paths. `npm run check:file-size`, `node scripts/check-module-boundaries.mjs` and `git diff --check` ran from the repository root.
    - Result: pass.
    - Evidence: `output/calc-next/docshift-typecheck-final.log`, `docshift-lint.log`, `docshift-format.log`, `docshift-jsdoc.log`, `docshift-size.log` and `docshift-boundaries.log`.
    - Scope: application types, twelve changed authored source modules, changed docs and registry files, file limits and dependency boundaries.

    - Command: `./node_modules/.bin/tsx output/calc-next/docshift-provenance.ts`.
    - Result: pass.
    - Evidence: ten mapped runtime modules, zero semantic violations and 31 resolved evidence markers.
    - Scope: canonical registry and pinned LibreOffice source evidence.

    Only related suites ran, following the user instruction for this host.
id_source: "generated"
---
## Summary

Connect Calc workbook structural reference updates

Admit structural shifts at ScDocument and ScTable, preserving the upstream order for names, database ranges, linked-area destinations, validation, print ranges and live formula owners. Carry forward pinned reference tests and document source edge cases.

## Scope

Implement the structural reference phase at document and table owners. Port named token and database range adjustment, label and validation dispatch, area-link anchor updates, print/repeat ranges, and real all-sheet formula traversal. Keep physical row and column mutation, FitBlock and UI commands at their original follow-on owners. Capture related questionable upstream behavior in the Calc findings log.

## Plan

Port the name and database update boundaries, then wire the proven range, reference and formula owners in native document order. Verify scoped names, actual cross-sheet formulas, virtual last-row deletion, database and linked destinations, and affected print/repeat descriptors.

## Verify Steps

1. Run focused reference, named formula, database, area-link and relevant conditional or validation suites. Verify document structural dispatch with native named insertion/deletion fixtures and actual sparse sheets.
2. Run application typecheck, scoped lint, format, JSDoc, module boundaries, file-size, source provenance and diff checks.
3. Record represented dispatch and native quirks, then close the verified task.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-12-04T01:07:10.402Z — VERIFY — ok

By: CODER

Note: 72 focused tests passed with application typecheck, scoped lint and formatting, JSDoc, size, boundaries and pinned provenance.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-04T01:07:09.796Z, excerpt_hash=sha256:da29d244a7d2abf4930afdf8d14a3127cd604048cf550f1f152dc495519b2075

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office-calc/.agentplane/tasks/202612040056-BSHF8T/blueprint/resolved-snapshot.json
- old_digest: 4a224913f1880360b6eefb4dedd7a0394139a732cf4385794af6302fb32f5b77
- current_digest: 4a224913f1880360b6eefb4dedd7a0394139a732cf4385794af6302fb32f5b77
- route_changed: no
- safe_command: agentplane blueprint snapshot 202612040056-BSHF8T

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202612040056-BSHF8T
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

The document admits native insert/delete updates, including the virtual terminal deletion strip, and routes represented workbook owners before populated sheets. The table updates local names before live formulas, recomputes print and repeat coordinates, and routes conditional and enhanced protection ranges. The named token operation preserves relative axes, sticky endpoints, named expansion and movement rules. Database ranges update their existing query, sort and subtotal ownership. Linked destinations retain the later registered link on anchor collisions.

CALC-1002 covers default-column row formatting updates on a sheet outside the edited tab interval. CALC-1003 covers the missing perpendicular overlap check for adjacent named range expansion. CALC-1004 covers the per-criterion movement of the database filter boundary. The local regressions preserve the pinned behavior.

The first new run found an incorrect test import for ScRangePair. The broader related run found one old conditional formula test expecting the anchor to shift without rebasing the relative reference. The native condition entry now adjusts its tokens at the old source position and the test keeps the reference to the unshifted original cell.

The task covers the reference phase. Physical row and column edit operations, broadcast staging, relocation of nonrepresented drawing, pivot and chart services, FitBlock execution and linked range resize remain open. Calc already maintains the reference-expansion policy from its actual input options. The registered filter criteria represent active entries. Native empty/inactive query slots and unrepresented database table-column name caches are outside this slice.

- Command: `cd apps/office && ../../node_modules/.bin/vitest run --config ../../output/calc-next/XDPBX1-vitest.config.ts src/sc/source/core/data/document.reference-shift.test.ts src/sc/source/core/data/column.shift.test.ts src/sc/source/core/data/clipboard-reference.test.ts src/sc/source/core/data/conditional-copy.test.ts src/sc/source/core/data/conditio.entry.test.ts src/sc/source/core/data/validation-input.test.ts src/sc/browser/presentation/calc-links.test.tsx src/sc/source/filter/oox/excelfilter.enhanced-protection.test.ts --maxWorkers=1 --testTimeout=90000 --reporter=verbose`.
- Result: pass.
- Evidence: 72 tests across eight related suites in `output/calc-next/docshift-verified-tests.log`.
- Scope: workbook names and formula dependencies, virtual strips, table metadata, conditional and validation operands, linked destinations and protection.

- Command: `cd apps/office && npm run typecheck`. Scoped ESLint, Prettier and JSDoc followed the changed source paths. `npm run check:file-size`, `node scripts/check-module-boundaries.mjs` and `git diff --check` ran from the repository root.
- Result: pass.
- Evidence: `output/calc-next/docshift-typecheck-final.log`, `docshift-lint.log`, `docshift-format.log`, `docshift-jsdoc.log`, `docshift-size.log` and `docshift-boundaries.log`.
- Scope: application types, twelve changed authored source modules, changed docs and registry files, file limits and dependency boundaries.

- Command: `./node_modules/.bin/tsx output/calc-next/docshift-provenance.ts`.
- Result: pass.
- Evidence: ten mapped runtime modules, zero semantic violations and 31 resolved evidence markers.
- Scope: canonical registry and pinned LibreOffice source evidence.

Only related suites ran, following the user instruction for this host.

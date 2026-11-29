---
id: "202611290525-CH1VHQ"
title: "Connect Calc Detective invalid-data circles and removal"
result_summary: "Connected Calc Detective invalid-cell circles, their worksheet history, and persistence through ODS and Worker transfer."
status: "DONE"
priority: "med"
owner: "CODER"
revision: 9
origin:
  system: "manual"
depends_on: []
tags:
  - "calc"
  - "code"
verify: []
plan_approval:
  state: "approved"
  updated_at: "2026-11-29T05:25:14.658Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-11-29T05:35:45.896Z"
  updated_by: "CODER"
  note: "25 one-worker tests passed in ten affected modules. Office types, scoped ESLint, formatting and JSDoc, Calc inventory and provenance, file size, module boundaries and routing passed."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-11-29T05:35:47.344Z"
  updated_by: "EVALUATOR"
  note: "The represented native Detective marking, clearing, and persistence paths pass focused verification."
  evaluated_sha: "93dc64bc452982724f71198dcaafa5c3c47f261d"
  blueprint_digest: "05cf6a03d183efd0a6ad8939ceba95775c0e2e778cf95598ad62fdaacaf561b6"
  evidence_refs:
    - ".agentplane/tasks/202611290525-CH1VHQ/README.md"
    - ".agentplane/tasks/202611290525-CH1VHQ/quality/20261129-053547344-recovery-context/quality-report.json"
    - ".agentplane/tasks/202611290525-CH1VHQ/quality/20261129-053547344-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202611290525-CH1VHQ/quality/20261129-053547344-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202611290525-CH1VHQ/blueprint/resolved-snapshot.json"
    - "apps/office/src/sc/browser/presentation/calc-detective.test.tsx"
    - "apps/office/src/sc/source/core/tool/detfunc.test.ts"
    - "docs/program/calc-upstream-suspected-issues.md"
  findings:
    - "Active-sheet scan, covered-cell limit, grid projection and the tdf138134 recalculation behavior are verified with the actual model."
    - "Drawing-only cells survive Worker and ODS transfer. Native removal history restores and replays circle snapshots."
commit:
  hash: "93dc64bc452982724f71198dcaafa5c3c47f261d"
  message: "🧩 CH1VHQ code: connect Calc Detective validity circles"
comments:
  -
    author: "CODER"
    body: "Start: connect Calc Detective invalid data circles and their worksheet ownership."
  -
    author: "CODER"
    body: "Verified: 25 focused tests in ten affected modules and all declared static and provenance checks passed."
events:
  -
    type: "status"
    at: "2026-11-29T05:25:15.066Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: connect Calc Detective invalid data circles and their worksheet ownership."
  -
    type: "verify"
    at: "2026-11-29T05:35:45.896Z"
    author: "CODER"
    state: "ok"
    note: "25 one-worker tests passed in ten affected modules. Office types, scoped ESLint, formatting and JSDoc, Calc inventory and provenance, file size, module boundaries and routing passed."
  -
    type: "status"
    at: "2026-11-29T05:37:08.554Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: 25 focused tests in ten affected modules and all declared static and provenance checks passed."
doc_version: 3
doc_updated_at: "2026-11-29T05:37:08.555Z"
doc_updated_by: "CODER"
description: "Connect native ShowInvalid and ClearArrows for represented validation circles. Retain worksheet ownership and original validation scan, merged-cell and overflow behavior, native undo, formula and scalar refresh, ODS highlighted ranges and browser Worker transfer."
sections:
  Summary: |-
    Connect Calc Detective invalid-data circles and removal

    Connect native ShowInvalid and ClearArrows for represented validation circles. Retain worksheet ownership and original validation scan, merged-cell and overflow behavior, native undo, formula and scalar refresh, ODS highlighted ranges and browser Worker transfer.
  Scope: |-
    - In scope: Connect native ShowInvalid and ClearArrows for represented validation circles. Retain worksheet ownership and original validation scan, merged-cell and overflow behavior, native undo, formula and scalar refresh, ODS highlighted ranges and browser Worker transfer.
    - Out of scope: unrelated refactors not required for "Connect Calc Detective invalid-data circles and removal".
  Plan: "Port the pinned Detective circle scan, clearing, draw-page ownership and validation-result refresh. Bind Tools Detective commands and undo, project merged anchors in the grid, and preserve ODS highlighted-range objects through import, export and Worker transfer. Exercise the pinned formula circle regression and targeted validations."
  Verify Steps: |-
    Trace pinned detfunc, docfunc, drawing-related input refresh, XMLDetectiveContext and LibreOffice tdf138134.
    Run only affected Calc Detective, validation, grid and ODS modules with one worker. Cover blanks, limit, merges, rule corrections, formula recalculation, removal, Undo/Redo, and ODS and Worker transfer.
    Verify Office types, scoped lint, format and JSDoc, file size, boundaries, routing, Calc registry and provenance.
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-11-29T05:35:45.896Z — VERIFY — ok

    By: CODER

    Note: 25 one-worker tests passed in ten affected modules. Office types, scoped ESLint, formatting and JSDoc, Calc inventory and provenance, file size, module boundaries and routing passed.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-11-29T05:35:26.792Z, excerpt_hash=sha256:b7e60a3ec42c917e7472612669875b6d72990052a426504c709ea6fa1323d9a8

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office-calc/.agentplane/tasks/202611290525-CH1VHQ/blueprint/resolved-snapshot.json
    - old_digest: 05cf6a03d183efd0a6ad8939ceba95775c0e2e778cf95598ad62fdaacaf561b6
    - current_digest: 05cf6a03d183efd0a6ad8939ceba95775c0e2e778cf95598ad62fdaacaf561b6
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202611290525-CH1VHQ

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202611290525-CH1VHQ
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
    - **Command:** Office Vitest via the pinned-vendor config with `--maxWorkers=1`. **Result:** pass. **Evidence:** 25 tests in ten affected modules. **Scope:** native Detective menu and stored rules, formula correction, capped scan of sparse pattern runs and covered cells, drawing-only Worker and ODS transfer, clear and undo/redo, existing permissions, grid panes and note exports.
    - **Command:** `npm run typecheck --workspace @vite-office/office -- --singleThreaded`, scoped ESLint, Prettier and JSDoc, Calc registry and provenance, file size, module boundaries and routing. **Result:** pass. **Scope:** affected code, ownership and repository boundaries.
    - **Source finding:** CALC-902 documents covered-cell counting and overflow at the native limit.
    - **Boundary:** The current drawing page represents Detective validation circles. Remove All Traces covers these represented objects and the distinct arrow objects remain outside this slice.
id_source: "generated"
---
## Summary

Connect Calc Detective invalid-data circles and removal

Connect native ShowInvalid and ClearArrows for represented validation circles. Retain worksheet ownership and original validation scan, merged-cell and overflow behavior, native undo, formula and scalar refresh, ODS highlighted ranges and browser Worker transfer.

## Scope

- In scope: Connect native ShowInvalid and ClearArrows for represented validation circles. Retain worksheet ownership and original validation scan, merged-cell and overflow behavior, native undo, formula and scalar refresh, ODS highlighted ranges and browser Worker transfer.
- Out of scope: unrelated refactors not required for "Connect Calc Detective invalid-data circles and removal".

## Plan

Port the pinned Detective circle scan, clearing, draw-page ownership and validation-result refresh. Bind Tools Detective commands and undo, project merged anchors in the grid, and preserve ODS highlighted-range objects through import, export and Worker transfer. Exercise the pinned formula circle regression and targeted validations.

## Verify Steps

Trace pinned detfunc, docfunc, drawing-related input refresh, XMLDetectiveContext and LibreOffice tdf138134.
Run only affected Calc Detective, validation, grid and ODS modules with one worker. Cover blanks, limit, merges, rule corrections, formula recalculation, removal, Undo/Redo, and ODS and Worker transfer.
Verify Office types, scoped lint, format and JSDoc, file size, boundaries, routing, Calc registry and provenance.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-11-29T05:35:45.896Z — VERIFY — ok

By: CODER

Note: 25 one-worker tests passed in ten affected modules. Office types, scoped ESLint, formatting and JSDoc, Calc inventory and provenance, file size, module boundaries and routing passed.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-11-29T05:35:26.792Z, excerpt_hash=sha256:b7e60a3ec42c917e7472612669875b6d72990052a426504c709ea6fa1323d9a8

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office-calc/.agentplane/tasks/202611290525-CH1VHQ/blueprint/resolved-snapshot.json
- old_digest: 05cf6a03d183efd0a6ad8939ceba95775c0e2e778cf95598ad62fdaacaf561b6
- current_digest: 05cf6a03d183efd0a6ad8939ceba95775c0e2e778cf95598ad62fdaacaf561b6
- route_changed: no
- safe_command: agentplane blueprint snapshot 202611290525-CH1VHQ

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202611290525-CH1VHQ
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

- **Command:** Office Vitest via the pinned-vendor config with `--maxWorkers=1`. **Result:** pass. **Evidence:** 25 tests in ten affected modules. **Scope:** native Detective menu and stored rules, formula correction, capped scan of sparse pattern runs and covered cells, drawing-only Worker and ODS transfer, clear and undo/redo, existing permissions, grid panes and note exports.
- **Command:** `npm run typecheck --workspace @vite-office/office -- --singleThreaded`, scoped ESLint, Prettier and JSDoc, Calc registry and provenance, file size, module boundaries and routing. **Result:** pass. **Scope:** affected code, ownership and repository boundaries.
- **Source finding:** CALC-902 documents covered-cell counting and overflow at the native limit.
- **Boundary:** The current drawing page represents Detective validation circles. Remove All Traces covers these represented objects and the distinct arrow objects remain outside this slice.

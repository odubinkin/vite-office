---
id: "202612021138-9ZSVTD"
title: "Connect Calc page and visible-screen cursor navigation"
result_summary: "Connected Calc page and screen cursor navigation with measured pane following"
status: "DONE"
priority: "med"
owner: "CODER"
revision: 9
origin:
  system: "manual"
depends_on:
  - "202612021125-CCTTZT"
tags:
  - "code"
verify: []
plan_approval:
  state: "approved"
  updated_at: "2026-12-02T11:38:50.218Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-12-02T11:46:17.187Z"
  updated_by: "CODER"
  note: "41 targeted scenarios passed across 11 Calc files; typecheck, scoped source, static, resource and parity gates passed. Confirmed actual pane scroll origins and preserved selected RTL behavior."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-12-02T11:46:29.847Z"
  updated_by: "EVALUATOR"
  note: "Desktop Calc page and screen movement match the approved source and browser slice."
  evaluated_sha: "66de0b01ba288ceb8726a03d9d1e9ce79c745976"
  blueprint_digest: "f99fe007cf8fcf64b07e15d93ddd240023021919d8afa6d4b7b5deb3226f488c"
  evidence_refs:
    - ".agentplane/tasks/202612021138-9ZSVTD/README.md"
    - ".agentplane/tasks/202612021138-9ZSVTD/quality/20261202-114629847-recovery-context/quality-report.json"
    - ".agentplane/tasks/202612021138-9ZSVTD/quality/20261202-114629847-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202612021138-9ZSVTD/quality/20261202-114629847-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202612021138-9ZSVTD/blueprint/resolved-snapshot.json"
    - "apps/office/src/sc/browser/presentation/calc-page-cursor.test.tsx"
    - "apps/office/src/sc/source/ui/view/viewdata.page.test.ts"
    - "41 targeted scenarios and zero Calc runtime semantic violations"
  findings:
    - "Measured normal/frozen panes, geometry edge cases, typed arguments, selected RTL direction, and mounted page repaint all have passing checks."
commit:
  hash: "66de0b01ba288ceb8726a03d9d1e9ce79c745976"
  message: "🧩 9ZSVTD code: connect Calc page and screen cursor movement"
comments:
  -
    author: "CODER"
    body: "Start: connect native viewport-sized cursor commands and their selection and scroll behavior."
  -
    author: "CODER"
    body: "Verified: connected vertical and horizontal page keys, visible-screen commands, and active-pane scrolling. Passed 41 targeted Calc scenarios."
events:
  -
    type: "status"
    at: "2026-12-02T11:38:50.580Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: connect native viewport-sized cursor commands and their selection and scroll behavior."
  -
    type: "verify"
    at: "2026-12-02T11:46:17.187Z"
    author: "CODER"
    state: "ok"
    note: "41 targeted scenarios passed across 11 Calc files; typecheck, scoped source, static, resource and parity gates passed. Confirmed actual pane scroll origins and preserved selected RTL behavior."
  -
    type: "status"
    at: "2026-12-02T11:47:25.759Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: connected vertical and horizontal page keys, visible-screen commands, and active-pane scrolling. Passed 41 targeted Calc scenarios."
doc_version: 3
doc_updated_at: "2026-12-02T11:47:25.760Z"
doc_updated_by: "CODER"
description: "Connect native Page Up, Page Down, horizontal Alt+Page keys, selected variants and viewport-edge Sfx commands. Use the actual active split/frozen pane dimensions and native directional geometry; preserve cursor-relative page scrolling, typed repetition, selection locks and sheet accelerators. Port relevant test behavior and document the pinned selected RTL direction asymmetry."
sections:
  Summary: |-
    Connect Calc page and visible-screen cursor navigation

    Connect native Page Up, Page Down, horizontal Alt+Page keys, selected variants and viewport-edge Sfx commands. Use the actual active split/frozen pane dimensions and native directional geometry; preserve cursor-relative page scrolling, typed repetition, selection locks and sheet accelerators. Port relevant test behavior and document the pinned selected RTL direction asymmetry.
  Scope: |-
    - In scope: Connect native Page Up, Page Down, horizontal Alt+Page keys, selected variants and viewport-edge Sfx commands. Use the actual active split/frozen pane dimensions and native directional geometry; preserve cursor-relative page scrolling, typed repetition, selection locks and sheet accelerators. Port relevant test behavior and document the pinned selected RTL direction asymmetry.
    - Out of scope: unrelated refactors not required for "Connect Calc page and visible-screen cursor navigation".
  Plan: "Port ScViewData directional fit, ScTabView page/screen movement and fixed follow policy. Supply the active pane through the existing viewport projection. Register native cell-shell slots and original keyboard combinations through the mounted worksheet, including typed arguments and locks. Reuse browser scroll tracks, record the pinned horizontal RTL asymmetry and verify targeted Calc behavior."
  Verify Steps: "Run focused Calc page geometry, mounted page and split navigation, cursor boundaries, selection locks, workbench and grid tests with a single worker. Verify exact and clipped fits, hidden geometry, modified row/column sizes, active fixed/normal panes, page scroll origins, selected RTL direction and source UNO slots. Run office typecheck, scoped code and source provenance checks, Calc resource and parity checks, routing, dependency and file-size gates."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-12-02T11:46:17.187Z — VERIFY — ok

    By: CODER

    Note: 41 targeted scenarios passed across 11 Calc files; typecheck, scoped source, static, resource and parity gates passed. Confirmed actual pane scroll origins and preserved selected RTL behavior.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-02T11:46:16.554Z, excerpt_hash=sha256:175b0bfee6b8d78408bbcf1f08f6798519e7cb855636667064e0e27418294fe4

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office-calc/.agentplane/tasks/202612021138-9ZSVTD/blueprint/resolved-snapshot.json
    - old_digest: f99fe007cf8fcf64b07e15d93ddd240023021919d8afa6d4b7b5deb3226f488c
    - current_digest: f99fe007cf8fcf64b07e15d93ddd240023021919d8afa6d4b7b5deb3226f488c
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202612021138-9ZSVTD

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202612021138-9ZSVTD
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
    - Command: `cd apps/office && ../../node_modules/.bin/vitest run -c ../../output/calc-next/vitest.GE34WV.config.ts --project calc --maxWorkers 1 src/sc/source/ui/view/viewdata.page.test.ts src/sc/browser/presentation/calc-{page-cursor,pane-commands,cursor-commands,selection-mode,workbench,sheet-commands,presenters}.test.tsx src/sc/browser/presentation/{row-visibility,column-geometry}.test.ts src/sc/browser/controller/calc-view-controller.test.ts`
    - Result: pass, 41 scenarios in 11 files. Includes page-key viewport repaint, typed repeat, exact and partial cell fits, hidden row/column spans, normal and frozen origins on both sides of the split, selected RTL, visible-screen UNO endpoints, and the existing Ctrl+Page sheet accelerators.
    - Scope: page cursor and selection movement, live viewport geometry, original worksheet and selection command interactions.
    - Command: office typecheck; scoped ESLint, Prettier and JSDoc; module boundaries, file size, Calc resources, policy routing, scoped provenance and runtime semantics, Calc parity inventory, and `git diff --check`.
    - Result: pass. Nine source owners include four mapped to pinned sources; Calc inventory reports zero semantic violations.
    - CALC-944 records the preserved selected/ordinary horizontal RTL asymmetry. The native tile repaint fixture is represented by updated browser cell painting and scroll position. Tiled callbacks, host Scroll Lock indicator and reference dialog key routing are outside this task.
    - Skipped: Full workspace test run under the active goal instruction.
id_source: "generated"
---
## Summary

Connect Calc page and visible-screen cursor navigation

Connect native Page Up, Page Down, horizontal Alt+Page keys, selected variants and viewport-edge Sfx commands. Use the actual active split/frozen pane dimensions and native directional geometry; preserve cursor-relative page scrolling, typed repetition, selection locks and sheet accelerators. Port relevant test behavior and document the pinned selected RTL direction asymmetry.

## Scope

- In scope: Connect native Page Up, Page Down, horizontal Alt+Page keys, selected variants and viewport-edge Sfx commands. Use the actual active split/frozen pane dimensions and native directional geometry; preserve cursor-relative page scrolling, typed repetition, selection locks and sheet accelerators. Port relevant test behavior and document the pinned selected RTL direction asymmetry.
- Out of scope: unrelated refactors not required for "Connect Calc page and visible-screen cursor navigation".

## Plan

Port ScViewData directional fit, ScTabView page/screen movement and fixed follow policy. Supply the active pane through the existing viewport projection. Register native cell-shell slots and original keyboard combinations through the mounted worksheet, including typed arguments and locks. Reuse browser scroll tracks, record the pinned horizontal RTL asymmetry and verify targeted Calc behavior.

## Verify Steps

Run focused Calc page geometry, mounted page and split navigation, cursor boundaries, selection locks, workbench and grid tests with a single worker. Verify exact and clipped fits, hidden geometry, modified row/column sizes, active fixed/normal panes, page scroll origins, selected RTL direction and source UNO slots. Run office typecheck, scoped code and source provenance checks, Calc resource and parity checks, routing, dependency and file-size gates.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-12-02T11:46:17.187Z — VERIFY — ok

By: CODER

Note: 41 targeted scenarios passed across 11 Calc files; typecheck, scoped source, static, resource and parity gates passed. Confirmed actual pane scroll origins and preserved selected RTL behavior.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-02T11:46:16.554Z, excerpt_hash=sha256:175b0bfee6b8d78408bbcf1f08f6798519e7cb855636667064e0e27418294fe4

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office-calc/.agentplane/tasks/202612021138-9ZSVTD/blueprint/resolved-snapshot.json
- old_digest: f99fe007cf8fcf64b07e15d93ddd240023021919d8afa6d4b7b5deb3226f488c
- current_digest: f99fe007cf8fcf64b07e15d93ddd240023021919d8afa6d4b7b5deb3226f488c
- route_changed: no
- safe_command: agentplane blueprint snapshot 202612021138-9ZSVTD

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202612021138-9ZSVTD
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

- Command: `cd apps/office && ../../node_modules/.bin/vitest run -c ../../output/calc-next/vitest.GE34WV.config.ts --project calc --maxWorkers 1 src/sc/source/ui/view/viewdata.page.test.ts src/sc/browser/presentation/calc-{page-cursor,pane-commands,cursor-commands,selection-mode,workbench,sheet-commands,presenters}.test.tsx src/sc/browser/presentation/{row-visibility,column-geometry}.test.ts src/sc/browser/controller/calc-view-controller.test.ts`
- Result: pass, 41 scenarios in 11 files. Includes page-key viewport repaint, typed repeat, exact and partial cell fits, hidden row/column spans, normal and frozen origins on both sides of the split, selected RTL, visible-screen UNO endpoints, and the existing Ctrl+Page sheet accelerators.
- Scope: page cursor and selection movement, live viewport geometry, original worksheet and selection command interactions.
- Command: office typecheck; scoped ESLint, Prettier and JSDoc; module boundaries, file size, Calc resources, policy routing, scoped provenance and runtime semantics, Calc parity inventory, and `git diff --check`.
- Result: pass. Nine source owners include four mapped to pinned sources; Calc inventory reports zero semantic violations.
- CALC-944 records the preserved selected/ordinary horizontal RTL asymmetry. The native tile repaint fixture is represented by updated browser cell painting and scroll position. Tiled callbacks, host Scroll Lock indicator and reference dialog key routing are outside this task.
- Skipped: Full workspace test run under the active goal instruction.

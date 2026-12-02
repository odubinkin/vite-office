---
id: "202612021125-CCTTZT"
title: "Connect Calc cursor boundary commands to the cell shell and grid"
result_summary: "Connected Calc native cursor boundary commands, hidden data spans and fixed origins"
status: "DONE"
priority: "med"
owner: "CODER"
revision: 9
origin:
  system: "manual"
depends_on:
  - "202612021113-FBNVT3"
tags:
  - "code"
verify: []
plan_approval:
  state: "approved"
  updated_at: "2026-12-02T11:25:42.762Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-12-02T11:35:31.625Z"
  updated_by: "CODER"
  note: "38 focused scenarios passed; five direct scenarios passed after the final Shift+End behavior change. Office typecheck, scoped static checks, pinned provenance and Calc inventory passed."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-12-02T11:35:45.292Z"
  updated_by: "EVALUATOR"
  note: "Source cursor boundary commands and data/print endpoints meet the approved worksheet scope."
  evaluated_sha: "09172a701c0f51e9157e27f94ebab3632b6f534b"
  blueprint_digest: "cc05193c45475637498fcb0ae90c6f154b7d1fd68d5cfe135c0712969bb84954"
  evidence_refs:
    - ".agentplane/tasks/202612021125-CCTTZT/README.md"
    - ".agentplane/tasks/202612021125-CCTTZT/quality/20261202-113545292-recovery-context/quality-report.json"
    - ".agentplane/tasks/202612021125-CCTTZT/quality/20261202-113545292-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202612021125-CCTTZT/quality/20261202-113545292-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202612021125-CCTTZT/blueprint/resolved-snapshot.json"
    - "apps/office/src/sc/source/core/data/table1.cursor.test.ts"
    - "apps/office/src/sc/browser/presentation/calc-cursor-commands.test.tsx"
    - "38 focused scenarios; five final focus scenarios; zero Calc registry semantic violations"
  findings:
    - "Three pinned source fixtures and mounted dispatcher checks cover hidden dimensions, notes, fixed origins, typed locks, and active selection edges."
commit:
  hash: "09172a701c0f51e9157e27f94ebab3632b6f534b"
  message: "🧩 CCTTZT code: connect Calc cursor boundary commands"
comments:
  -
    author: "CODER"
    body: "Start: connect native row, document and contiguous-data cursor boundaries."
  -
    author: "CODER"
    body: "Verified: connected Calc row, document, and data-edge cursor shortcuts with their selection variants. Passed 38 focused scenarios and five final focus checks."
events:
  -
    type: "status"
    at: "2026-12-02T11:25:43.122Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: connect native row, document and contiguous-data cursor boundaries."
  -
    type: "verify"
    at: "2026-12-02T11:35:31.625Z"
    author: "CODER"
    state: "ok"
    note: "38 focused scenarios passed; five direct scenarios passed after the final Shift+End behavior change. Office typecheck, scoped static checks, pinned provenance and Calc inventory passed."
  -
    type: "status"
    at: "2026-12-02T11:36:41.937Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: connected Calc row, document, and data-edge cursor shortcuts with their selection variants. Passed 38 focused scenarios and five final focus checks."
doc_version: 3
doc_updated_at: "2026-12-02T11:36:41.938Z"
doc_updated_by: "CODER"
description: "Expose upstream row and document endpoints and sparse data-area cursor movement with Shift variants, split origins, hidden axes and selection locks. Port the represented printable bounds and verify cursor, selection and pane behavior."
sections:
  Summary: |-
    Connect Calc cursor boundary commands to the cell shell and grid

    Expose upstream row and document endpoints and sparse data-area cursor movement with Shift variants, split origins, hidden axes and selection locks. Port the represented printable bounds and verify cursor, selection and pane behavior.
  Scope: |-
    - In scope: Expose upstream row and document endpoints and sparse data-area cursor movement with Shift variants, split origins, hidden axes and selection locks. Port the represented printable bounds and verify cursor, selection and pane behavior.
    - Out of scope: unrelated refactors not required for "Connect Calc cursor boundary commands to the cell shell and grid".
  Plan: "Port consumed ScTable print and data-area endpoints and ScTabView movement, through native Calc Sfx slot names and browser grid keys. Verify typed selection arguments, selection locks and frozen panes with targeted behavior coverage. Record source provenance and close in direct mode."
  Verify Steps: "Run targeted Calc cursor boundary, pane, selection and connected-area suites with one worker. Check Home under freeze, native printable endpoints, sparse navigation across hidden cells, Shift continuation and keyboard dispatch. Run office typecheck, scoped lint and formatting, file and dependency gates, and Calc source parity inventory."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-12-02T11:35:31.625Z — VERIFY — ok

    By: CODER

    Note: 38 focused scenarios passed; five direct scenarios passed after the final Shift+End behavior change. Office typecheck, scoped static checks, pinned provenance and Calc inventory passed.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-02T11:35:30.989Z, excerpt_hash=sha256:846eb77933b64cf16e72bac6d59301bfc133c2296c855dbdcaa8b37e560ae29b

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office-calc/.agentplane/tasks/202612021125-CCTTZT/blueprint/resolved-snapshot.json
    - old_digest: cc05193c45475637498fcb0ae90c6f154b7d1fd68d5cfe135c0712969bb84954
    - current_digest: cc05193c45475637498fcb0ae90c6f154b7d1fd68d5cfe135c0712969bb84954
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202612021125-CCTTZT

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202612021125-CCTTZT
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
    - Command: `cd apps/office && ../../node_modules/.bin/vitest run -c ../../output/calc-next/vitest.GE34WV.config.ts --project calc --maxWorkers 1 src/sc/source/core/data/table1.cursor.test.ts src/sc/browser/presentation/calc-{cursor-commands,pane-commands,selection-mode,workbench,input-mode}.test.tsx src/sc/source/core/data/connected-area.test.ts src/sc/source/ui/view/tabview2-protection.test.ts`
    - Result: pass, 38 scenarios in eight files. The source vertical and rightward data-area fixtures and the printable-area cases for notes were ported. The frozen GoToStart source case remains covered.
    - Command: same runner scoped to `calc-{cursor-commands,pane-commands}.test.tsx`.
    - Result: pass, five repeated cases, with the Shift+End orthogonal-selection assertion and the text field preserving caret shortcuts.
    - Command: office typecheck, scoped ESLint, Prettier and JSDoc; file size, dependencies, policy routing, Calc resources, scoped provenance and semantics, Calc parity inventory and `git diff --check`.
    - Result: pass. The Calc inventory reports zero semantic violations; 13 source owners include 11 source mappings.
    - Earlier focused validation exposed raw accelerator spelling and test cleanup ordering. The slot specs now use canonical shortcuts and test cleanup unmounts the workbench before disposing its document.
    - Scope: worksheet row, document and contiguous-data endpoints and their locks. Page movement, native window follow modes, drawing and sparkline printable extent, and user print-option configuration remain outside this slice.
    - Skipped: Full test run, per the active goal instruction.
id_source: "generated"
---
## Summary

Connect Calc cursor boundary commands to the cell shell and grid

Expose upstream row and document endpoints and sparse data-area cursor movement with Shift variants, split origins, hidden axes and selection locks. Port the represented printable bounds and verify cursor, selection and pane behavior.

## Scope

- In scope: Expose upstream row and document endpoints and sparse data-area cursor movement with Shift variants, split origins, hidden axes and selection locks. Port the represented printable bounds and verify cursor, selection and pane behavior.
- Out of scope: unrelated refactors not required for "Connect Calc cursor boundary commands to the cell shell and grid".

## Plan

Port consumed ScTable print and data-area endpoints and ScTabView movement, through native Calc Sfx slot names and browser grid keys. Verify typed selection arguments, selection locks and frozen panes with targeted behavior coverage. Record source provenance and close in direct mode.

## Verify Steps

Run targeted Calc cursor boundary, pane, selection and connected-area suites with one worker. Check Home under freeze, native printable endpoints, sparse navigation across hidden cells, Shift continuation and keyboard dispatch. Run office typecheck, scoped lint and formatting, file and dependency gates, and Calc source parity inventory.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-12-02T11:35:31.625Z — VERIFY — ok

By: CODER

Note: 38 focused scenarios passed; five direct scenarios passed after the final Shift+End behavior change. Office typecheck, scoped static checks, pinned provenance and Calc inventory passed.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-02T11:35:30.989Z, excerpt_hash=sha256:846eb77933b64cf16e72bac6d59301bfc133c2296c855dbdcaa8b37e560ae29b

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office-calc/.agentplane/tasks/202612021125-CCTTZT/blueprint/resolved-snapshot.json
- old_digest: cc05193c45475637498fcb0ae90c6f154b7d1fd68d5cfe135c0712969bb84954
- current_digest: cc05193c45475637498fcb0ae90c6f154b7d1fd68d5cfe135c0712969bb84954
- route_changed: no
- safe_command: agentplane blueprint snapshot 202612021125-CCTTZT

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202612021125-CCTTZT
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

- Command: `cd apps/office && ../../node_modules/.bin/vitest run -c ../../output/calc-next/vitest.GE34WV.config.ts --project calc --maxWorkers 1 src/sc/source/core/data/table1.cursor.test.ts src/sc/browser/presentation/calc-{cursor-commands,pane-commands,selection-mode,workbench,input-mode}.test.tsx src/sc/source/core/data/connected-area.test.ts src/sc/source/ui/view/tabview2-protection.test.ts`
- Result: pass, 38 scenarios in eight files. The source vertical and rightward data-area fixtures and the printable-area cases for notes were ported. The frozen GoToStart source case remains covered.
- Command: same runner scoped to `calc-{cursor-commands,pane-commands}.test.tsx`.
- Result: pass, five repeated cases, with the Shift+End orthogonal-selection assertion and the text field preserving caret shortcuts.
- Command: office typecheck, scoped ESLint, Prettier and JSDoc; file size, dependencies, policy routing, Calc resources, scoped provenance and semantics, Calc parity inventory and `git diff --check`.
- Result: pass. The Calc inventory reports zero semantic violations; 13 source owners include 11 source mappings.
- Earlier focused validation exposed raw accelerator spelling and test cleanup ordering. The slot specs now use canonical shortcuts and test cleanup unmounts the workbench before disposing its document.
- Scope: worksheet row, document and contiguous-data endpoints and their locks. Page movement, native window follow modes, drawing and sparkline printable extent, and user print-option configuration remain outside this slice.
- Skipped: Full test run, per the active goal instruction.

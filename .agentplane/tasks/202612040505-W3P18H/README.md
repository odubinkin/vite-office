---
id: "202612040505-W3P18H"
title: "Connect Calc Data Form worksheet record editing"
result_summary: "Connected the original Calc Data Form dialog to worksheet record editing and verified 110 targeted tests."
status: "DONE"
priority: "med"
owner: "CODER"
revision: 9
origin:
  system: "manual"
depends_on: []
tags:
  - "calc"
  - "data"
  - "data-form"
verify: []
plan_approval:
  state: "approved"
  updated_at: "2026-12-04T05:05:17.781Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-12-04T05:14:23.010Z"
  updated_by: "CODER"
  note: "110 distinct targeted Calc tests passed across 14 suites, including six new Data Form scenarios and a final 48-case scalar and UI replay. Static checks and 43 source and runtime markers passed."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-12-04T05:14:37.093Z"
  updated_by: "EVALUATOR"
  note: "The original Data Form opens through the native Calc slot and edits worksheet records with source-aligned history."
  evaluated_sha: "b7e72828200700a63c2674147aeaa7142f51ce84"
  blueprint_digest: "de83d5a33b1a605e3a69fefaab12b936b8ccc66b0c62ff254fe84ad845e81393"
  evidence_refs:
    - ".agentplane/tasks/202612040505-W3P18H/README.md"
    - ".agentplane/tasks/202612040505-W3P18H/quality/20261204-051437093-recovery-context/quality-report.json"
    - ".agentplane/tasks/202612040505-W3P18H/quality/20261204-051437093-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202612040505-W3P18H/quality/20261204-051437093-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202612040505-W3P18H/blueprint/resolved-snapshot.json"
    - "output/calc-next/dataform-final-tests.log"
    - "output/calc-next/dataform-final-scalar-tests.log"
    - "output/calc-next/dataform-provenance.log"
  findings:
    - "The ported A1:A10 scenario and five record and history regressions passed, with the affected scalar input, merge and consolidation consumers."
commit:
  hash: "b7e72828200700a63c2674147aeaa7142f51ce84"
  message: "✨ W3P18H calc: connect native Data Form"
comments:
  -
    author: "CODER"
    body: "Start: connect the original Calc Data Form UI to native worksheet record access and history."
  -
    author: "CODER"
    body: "Verified: native Data Form and shared worksheet scalar contracts pass targeted Calc and source registry checks."
events:
  -
    type: "status"
    at: "2026-12-04T05:05:19.201Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: connect the original Calc Data Form UI to native worksheet record access and history."
  -
    type: "verify"
    at: "2026-12-04T05:14:23.010Z"
    author: "CODER"
    state: "ok"
    note: "110 distinct targeted Calc tests passed across 14 suites, including six new Data Form scenarios and a final 48-case scalar and UI replay. Static checks and 43 source and runtime markers passed."
  -
    type: "status"
    at: "2026-12-04T05:15:45.698Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: native Data Form and shared worksheet scalar contracts pass targeted Calc and source registry checks."
doc_version: 3
doc_updated_at: "2026-12-04T05:15:45.699Z"
doc_updated_by: "CODER"
description: "Expose the pinned ScDataFormDlg through the Data menu and existing native worksheet scalar and row owners. Implement the original range inference, record navigation, New and Restore, deletion and history contracts. Port the pinned Data Form UITest and test only affected Calc suites."
sections:
  Summary: |-
    Connect Calc Data Form worksheet record editing

    Expose the pinned ScDataFormDlg through the Data menu and existing native worksheet scalar and row owners. Implement the original range inference, record navigation, New and Restore, deletion and history contracts. Port the pinned Data Form UITest and test only affected Calc suites.
  Scope: |-
    - In scope: Expose the pinned ScDataFormDlg through the Data menu and existing native worksheet scalar and row owners. Implement the original range inference, record navigation, New and Restore, deletion and history contracts. Port the pinned Data Form UITest and test only affected Calc suites.
    - Out of scope: unrelated refactors not required for "Connect Calc Data Form worksheet record editing".
  Plan: "Port the native ScDataFormDlg and SID_DATA_FORM lifecycle. Use the original worksheet string getter, range detection and row mutation owners, preserve the source scroll, record editing, deletion and history state transitions, and expose native browser controls in the existing Calc modal host. Document verified suspected upstream issues and preserve their behavior. Reuse the shared scalar getter in existing consolidation and merge paths."
  Verify Steps: "Port the pinned blank-sheet A1:A10 Data Form dialog UI test. Verify explicit and cursor-discovered ranges, hidden columns, field editing, record scrolling, New, Previous, Next, Restore, Delete, and native Undo and Redo outcomes. Run affected Calc suites for Data Form, scalar input, row deletion, consolidation, worksheet dialogs and clipboard undo. Verify typecheck, scoped lint, format, JSDoc, Calc resources, module boundaries, size, provenance and whitespace."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-12-04T05:14:23.010Z — VERIFY — ok

    By: CODER

    Note: 110 distinct targeted Calc tests passed across 14 suites, including six new Data Form scenarios and a final 48-case scalar and UI replay. Static checks and 43 source and runtime markers passed.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-04T05:14:18.495Z, excerpt_hash=sha256:ca3b982afff1161520db882ce95334a63661a73618df2ce95b44842deaa4f438

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office-calc/.agentplane/tasks/202612040505-W3P18H/blueprint/resolved-snapshot.json
    - old_digest: de83d5a33b1a605e3a69fefaab12b936b8ccc66b0c62ff254fe84ad845e81393
    - current_digest: de83d5a33b1a605e3a69fefaab12b936b8ccc66b0c62ff254fe84ad845e81393
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202612040505-W3P18H

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202612040505-W3P18H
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
    The original Data Form command opens from the Calc Data menu. It reads marked ranges or infers the data region from the cursor using the native limits and header rules. Browser inputs expose the source field grid, record caption, scrollbar and New, Delete, Restore, Previous Record, Next Record and Close actions. Hidden worksheet columns stay outside the edit controls.

    The original record write path uses Calc's native string admission and numeric value snapshots. Delete shifts cells in the form's source columns and clears native history. Undo and Redo restore the source value-only state. Repeat retains the original eligibility and no-op behavior. CALC-1036 through CALC-1039 document the preserved limitations. The browser form uses the shared disabled Help control.

    The original ScDocument getter now provides formatted display strings for form fields, merge and consolidation. Both scalar write overloads share the same core module. Calc history reconciliation restores the Consolidate result tab after either direction and the Data Form tab after Undo, using the original view operations.

    - Command `vitest run --config ../../output/calc-next/XDPBX1-vitest.config.ts --maxWorkers=1 --testTimeout=90000 --reporter=verbose calc-data-form calc-consolidation document.scalar document.rows calc-merge-cells merge-refresh cell-merge-history calc-sheet-commands calc-cell-clipboard calc-filtered-clipboard clipboard-undo-copy clipboard-undo-init calc-fill-series`. Result pass. 102 tests in 13 suites, including the pinned A1:A10 scenario and five new form cases. Evidence in `output/calc-next/dataform-final-tests.log`.
    - Command `vitest run --config ../../output/calc-next/XDPBX1-vitest.config.ts --maxWorkers=1 --testTimeout=90000 --reporter=verbose calc-data-form calc-consolidation document.scalar calc-merge-cells calc-cell-clipboard document-string-input`. Result pass. 48 tests in 6 suites recheck the final scalar setter projection and consuming views. Evidence in `output/calc-next/dataform-final-scalar-tests.log`.
    - Commands `npm run typecheck`, `npm run check:dependencies`, `npm run check:file-size`, `npm run check:calc-resources`, scoped ESLint, Prettier, JSDoc and `git diff --check`. Result pass.
    - Command `tsx output/calc-next/dataform-provenance.ts`. Result pass. One capability record, 43 resolved markers and 14 runtime modules with no semantic violations.
id_source: "generated"
---
## Summary

Connect Calc Data Form worksheet record editing

Expose the pinned ScDataFormDlg through the Data menu and existing native worksheet scalar and row owners. Implement the original range inference, record navigation, New and Restore, deletion and history contracts. Port the pinned Data Form UITest and test only affected Calc suites.

## Scope

- In scope: Expose the pinned ScDataFormDlg through the Data menu and existing native worksheet scalar and row owners. Implement the original range inference, record navigation, New and Restore, deletion and history contracts. Port the pinned Data Form UITest and test only affected Calc suites.
- Out of scope: unrelated refactors not required for "Connect Calc Data Form worksheet record editing".

## Plan

Port the native ScDataFormDlg and SID_DATA_FORM lifecycle. Use the original worksheet string getter, range detection and row mutation owners, preserve the source scroll, record editing, deletion and history state transitions, and expose native browser controls in the existing Calc modal host. Document verified suspected upstream issues and preserve their behavior. Reuse the shared scalar getter in existing consolidation and merge paths.

## Verify Steps

Port the pinned blank-sheet A1:A10 Data Form dialog UI test. Verify explicit and cursor-discovered ranges, hidden columns, field editing, record scrolling, New, Previous, Next, Restore, Delete, and native Undo and Redo outcomes. Run affected Calc suites for Data Form, scalar input, row deletion, consolidation, worksheet dialogs and clipboard undo. Verify typecheck, scoped lint, format, JSDoc, Calc resources, module boundaries, size, provenance and whitespace.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-12-04T05:14:23.010Z — VERIFY — ok

By: CODER

Note: 110 distinct targeted Calc tests passed across 14 suites, including six new Data Form scenarios and a final 48-case scalar and UI replay. Static checks and 43 source and runtime markers passed.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-04T05:14:18.495Z, excerpt_hash=sha256:ca3b982afff1161520db882ce95334a63661a73618df2ce95b44842deaa4f438

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office-calc/.agentplane/tasks/202612040505-W3P18H/blueprint/resolved-snapshot.json
- old_digest: de83d5a33b1a605e3a69fefaab12b936b8ccc66b0c62ff254fe84ad845e81393
- current_digest: de83d5a33b1a605e3a69fefaab12b936b8ccc66b0c62ff254fe84ad845e81393
- route_changed: no
- safe_command: agentplane blueprint snapshot 202612040505-W3P18H

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202612040505-W3P18H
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

The original Data Form command opens from the Calc Data menu. It reads marked ranges or infers the data region from the cursor using the native limits and header rules. Browser inputs expose the source field grid, record caption, scrollbar and New, Delete, Restore, Previous Record, Next Record and Close actions. Hidden worksheet columns stay outside the edit controls.

The original record write path uses Calc's native string admission and numeric value snapshots. Delete shifts cells in the form's source columns and clears native history. Undo and Redo restore the source value-only state. Repeat retains the original eligibility and no-op behavior. CALC-1036 through CALC-1039 document the preserved limitations. The browser form uses the shared disabled Help control.

The original ScDocument getter now provides formatted display strings for form fields, merge and consolidation. Both scalar write overloads share the same core module. Calc history reconciliation restores the Consolidate result tab after either direction and the Data Form tab after Undo, using the original view operations.

- Command `vitest run --config ../../output/calc-next/XDPBX1-vitest.config.ts --maxWorkers=1 --testTimeout=90000 --reporter=verbose calc-data-form calc-consolidation document.scalar document.rows calc-merge-cells merge-refresh cell-merge-history calc-sheet-commands calc-cell-clipboard calc-filtered-clipboard clipboard-undo-copy clipboard-undo-init calc-fill-series`. Result pass. 102 tests in 13 suites, including the pinned A1:A10 scenario and five new form cases. Evidence in `output/calc-next/dataform-final-tests.log`.
- Command `vitest run --config ../../output/calc-next/XDPBX1-vitest.config.ts --maxWorkers=1 --testTimeout=90000 --reporter=verbose calc-data-form calc-consolidation document.scalar calc-merge-cells calc-cell-clipboard document-string-input`. Result pass. 48 tests in 6 suites recheck the final scalar setter projection and consuming views. Evidence in `output/calc-next/dataform-final-scalar-tests.log`.
- Commands `npm run typecheck`, `npm run check:dependencies`, `npm run check:file-size`, `npm run check:calc-resources`, scoped ESLint, Prettier, JSDoc and `git diff --check`. Result pass.
- Command `tsx output/calc-next/dataform-provenance.ts`. Result pass. One capability record, 43 resolved markers and 14 runtime modules with no semantic violations.

---
id: "202612071336-6B46AA"
title: "Implement Calc Page Break Preview and native print pagination"
result_summary: "Calc exposes original Page Break Preview with native automatic boundaries and connects the corresponding view and worksheet commands."
status: "DONE"
priority: "med"
owner: "CODER"
revision: 9
origin:
  system: "manual"
depends_on: []
tags:
  - "calc"
  - "page-breaks"
task_kind: "code"
mutation_scope: "code"
verify: []
plan_approval:
  state: "approved"
  updated_at: "2026-12-07T13:37:49.907Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-12-07T14:05:36.600Z"
  updated_by: "CODER"
  note: "77 affected tests and 8 final tests passed with one worker. Verified original print bounds, page preview, context and history, saved view mode, pinned fixture, and static/provenance checks."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-12-07T14:06:00.785Z"
  updated_by: "EVALUATOR"
  note: "Calc Page Break Preview is verified through the actual worksheet frame, native pagination and persisted view values"
  evaluated_sha: "4028a05fcd3bb0cb977c83dba52242db85ec7a44"
  blueprint_digest: "8e7c1832bc2d888ae3f4b4c680fd9beeb9658d5f2b54375f29efa1950554f488"
  evidence_refs:
    - ".agentplane/tasks/202612071336-6B46AA/README.md"
    - ".agentplane/tasks/202612071336-6B46AA/quality/20261207-140600785-recovery-context/quality-report.json"
    - ".agentplane/tasks/202612071336-6B46AA/quality/20261207-140600785-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202612071336-6B46AA/quality/20261207-140600785-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202612071336-6B46AA/blueprint/resolved-snapshot.json"
    - "apps/office/src/sc/browser/presentation/calc-page-break-preview.test.tsx"
    - "apps/office/src/sc/source/core/data/table5.page-breaks.test.ts"
    - "output/calc-next/pagebreak-targeted.log"
    - "output/calc-next/pagebreak-provenance.log"
  findings:
    - "The unchanged source fixture and focused UI tests cover hidden and repeat geometry, page commands, view zoom and ODS. Printer metrics and drag interaction limits are recorded."
commit:
  hash: "4028a05fcd3bb0cb977c83dba52242db85ec7a44"
  message: "✨ 6B46AA calc: connect native Page Break Preview and print pagination"
comments:
  -
    author: "CODER"
    body: "Start: implement native pagination, page-break view mode and existing print controls."
  -
    author: "CODER"
    body: "Verified: Native Calc page pagination, preview, context actions, undo history and saved view settings pass all scoped checks."
events:
  -
    type: "status"
    at: "2026-12-07T13:39:38.106Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: implement native pagination, page-break view mode and existing print controls."
  -
    type: "verify"
    at: "2026-12-07T14:05:36.600Z"
    author: "CODER"
    state: "ok"
    note: "77 affected tests and 8 final tests passed with one worker. Verified original print bounds, page preview, context and history, saved view mode, pinned fixture, and static/provenance checks."
  -
    type: "status"
    at: "2026-12-07T14:08:29.877Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: Native Calc page pagination, preview, context actions, undo history and saved view settings pass all scoped checks."
doc_version: 3
doc_updated_at: "2026-12-07T14:08:29.879Z"
doc_updated_by: "CODER"
description: "Implement original Calc Page Break Preview, automatic page boundaries, preview zoom, ODS view state and page-break context controls using the existing print range and manual break owners."
sections:
  Summary: |-
    Implement Calc Page Break Preview and native print pagination

    Implement original Calc Page Break Preview, automatic page boundaries, preview zoom, ODS view state and page-break context controls using the existing print range and manual break owners.
  Scope: |-
    - In scope: Implement original Calc Page Break Preview, automatic page boundaries, preview zoom, ODS view state and page-break context controls using the existing print range and manual break owners.
    - Out of scope: unrelated refactors not required for "Implement Calc Page Break Preview and native print pagination".
  Plan: |-
    1. Port source-backed Calc page boundary calculation and page-break data from ScTable, ScPrintFunc and ScPageBreakData. Use native print ranges and used-area fallback, page style dimensions and scaling, repeated rows/columns, manual breaks, hidden geometry, and output page ordering. Keep the normal view's page-break guides independent of the preview mode.
    2. Connect the original Normal and Page Break view commands, current mode/state, independent page-break zoom, source ODS and Worker view settings, and the native view-dependent grid presentation. Place printed area shading, automatic/manual boundaries and page numbers using existing pane geometry. Reuse the worksheet and print area commands in the upstream page-break context menu.
    3. Connect Delete All Manual Breaks and Reset Print Scaling to the native view/document and undo owners and preserve the semantics of existing row/column break, print area and page style operations. Resolve downstream invalidation through existing sheet-style/structure notifications. Scope includes Calc core, ui/view, page style/undo, browser grid/slots, ODS/Worker view state, inherited resource generation, targeted tests and scoped provenance. Document any confirmed suspicious pinned behavior while reproducing it.
  Verify Steps: |-
    1. Exercise the original row/column break contract from the pinned UNO tests, page-sized and manually split areas, hidden/repeated ranges, print scaling and ordering. Verify the original View menu modes, pane boundaries and preview-only zoom, page commands, undo/redo, ODS and Worker round trips through the real frame and model.
    2. Use one Vitest worker for targeted print range, page style, row/column geometry, Page Break UI, zoom and view-state suites. Check TypeScript, scoped ESLint/Prettier, docs, Calc resources, dependencies, file size, scoped provenance and diff whitespace. A full suite is outside the user's verification scope.
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-12-07T14:05:36.600Z — VERIFY — ok

    By: CODER

    Note: 77 affected tests and 8 final tests passed with one worker. Verified original print bounds, page preview, context and history, saved view mode, pinned fixture, and static/provenance checks.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-07T14:05:35.994Z, excerpt_hash=sha256:20c0b8fafdbac98135b5c3ab6e746cf2b49c784177703236c900d30ee08439e8

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office-calc/.agentplane/tasks/202612071336-6B46AA/blueprint/resolved-snapshot.json
    - old_digest: 8e7c1832bc2d888ae3f4b4c680fd9beeb9658d5f2b54375f29efa1950554f488
    - current_digest: 8e7c1832bc2d888ae3f4b4c680fd9beeb9658d5f2b54375f29efa1950554f488
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202612071336-6B46AA

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202612071336-6B46AA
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
    - The original Page Break and Normal View slots, preview-only zoom, numbered print ranges, manual and automatic pane rules, non-printed background, native context commands and document history all run through the active Calc frame.
    - Source pagination covers print-area selection and used-cell fallback, hidden geometry, repeat rows and columns, percent and native fit priorities, source page ordering, and the 966-row explicit print allowance. The unchanged ScTableSheetObj.ods fixture exercises the original XSheetPageBreak assertions on both axes.
    - The initial focused verification passed 6 tests in 2 suites. The targeted run passed 77 tests in 14 suites with one worker, including core page breaks, preview, print ranges and page styles, viewport and zoom, native ODS view settings, Excel break export and shared resource placement. The clean final run passed 8 tests in 2 suites and includes the pinned fixture.
    - The canonical Calc resource generator validates all 520 commands and the preview popup against the pinned upstream files. TypeScript, scoped ESLint and Prettier, JSDoc, module boundaries, file-size and source-tree checks, provenance and diff whitespace pass. Scoped provenance resolves 79 markers across 33 runtime modules with zero semantic violations.
    - CALC-1071 and CALC-1072 record the original print scale reset and range-only page data equality. The implementation uses configured header/footer height and the represented cell/attribute bounds in the browser's print geometry. Dynamic printer text metrics, drawing extents and pointer-driven preview boundary editing are outside the approved work unit.
    - The full test suite was outside this task's verification scope under the user's instructions.
id_source: "generated"
---
## Summary

Implement Calc Page Break Preview and native print pagination

Implement original Calc Page Break Preview, automatic page boundaries, preview zoom, ODS view state and page-break context controls using the existing print range and manual break owners.

## Scope

- In scope: Implement original Calc Page Break Preview, automatic page boundaries, preview zoom, ODS view state and page-break context controls using the existing print range and manual break owners.
- Out of scope: unrelated refactors not required for "Implement Calc Page Break Preview and native print pagination".

## Plan

1. Port source-backed Calc page boundary calculation and page-break data from ScTable, ScPrintFunc and ScPageBreakData. Use native print ranges and used-area fallback, page style dimensions and scaling, repeated rows/columns, manual breaks, hidden geometry, and output page ordering. Keep the normal view's page-break guides independent of the preview mode.
2. Connect the original Normal and Page Break view commands, current mode/state, independent page-break zoom, source ODS and Worker view settings, and the native view-dependent grid presentation. Place printed area shading, automatic/manual boundaries and page numbers using existing pane geometry. Reuse the worksheet and print area commands in the upstream page-break context menu.
3. Connect Delete All Manual Breaks and Reset Print Scaling to the native view/document and undo owners and preserve the semantics of existing row/column break, print area and page style operations. Resolve downstream invalidation through existing sheet-style/structure notifications. Scope includes Calc core, ui/view, page style/undo, browser grid/slots, ODS/Worker view state, inherited resource generation, targeted tests and scoped provenance. Document any confirmed suspicious pinned behavior while reproducing it.

## Verify Steps

1. Exercise the original row/column break contract from the pinned UNO tests, page-sized and manually split areas, hidden/repeated ranges, print scaling and ordering. Verify the original View menu modes, pane boundaries and preview-only zoom, page commands, undo/redo, ODS and Worker round trips through the real frame and model.
2. Use one Vitest worker for targeted print range, page style, row/column geometry, Page Break UI, zoom and view-state suites. Check TypeScript, scoped ESLint/Prettier, docs, Calc resources, dependencies, file size, scoped provenance and diff whitespace. A full suite is outside the user's verification scope.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-12-07T14:05:36.600Z — VERIFY — ok

By: CODER

Note: 77 affected tests and 8 final tests passed with one worker. Verified original print bounds, page preview, context and history, saved view mode, pinned fixture, and static/provenance checks.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-07T14:05:35.994Z, excerpt_hash=sha256:20c0b8fafdbac98135b5c3ab6e746cf2b49c784177703236c900d30ee08439e8

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office-calc/.agentplane/tasks/202612071336-6B46AA/blueprint/resolved-snapshot.json
- old_digest: 8e7c1832bc2d888ae3f4b4c680fd9beeb9658d5f2b54375f29efa1950554f488
- current_digest: 8e7c1832bc2d888ae3f4b4c680fd9beeb9658d5f2b54375f29efa1950554f488
- route_changed: no
- safe_command: agentplane blueprint snapshot 202612071336-6B46AA

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202612071336-6B46AA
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

- The original Page Break and Normal View slots, preview-only zoom, numbered print ranges, manual and automatic pane rules, non-printed background, native context commands and document history all run through the active Calc frame.
- Source pagination covers print-area selection and used-cell fallback, hidden geometry, repeat rows and columns, percent and native fit priorities, source page ordering, and the 966-row explicit print allowance. The unchanged ScTableSheetObj.ods fixture exercises the original XSheetPageBreak assertions on both axes.
- The initial focused verification passed 6 tests in 2 suites. The targeted run passed 77 tests in 14 suites with one worker, including core page breaks, preview, print ranges and page styles, viewport and zoom, native ODS view settings, Excel break export and shared resource placement. The clean final run passed 8 tests in 2 suites and includes the pinned fixture.
- The canonical Calc resource generator validates all 520 commands and the preview popup against the pinned upstream files. TypeScript, scoped ESLint and Prettier, JSDoc, module boundaries, file-size and source-tree checks, provenance and diff whitespace pass. Scoped provenance resolves 79 markers across 33 runtime modules with zero semantic violations.
- CALC-1071 and CALC-1072 record the original print scale reset and range-only page data equality. The implementation uses configured header/footer height and the represented cell/attribute bounds in the browser's print geometry. Dynamic printer text metrics, drawing extents and pointer-driven preview boundary editing are outside the approved work unit.
- The full test suite was outside this task's verification scope under the user's instructions.

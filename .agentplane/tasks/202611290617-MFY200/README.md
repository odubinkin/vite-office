---
id: "202611290617-MFY200"
title: "Connect Calc Detective Fill Mode to the auditing shell and sheet"
result_summary: "Connected Calc Detective Fill Mode through the native auditing shell, typed grid requests and generated context popup."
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
  updated_at: "2026-11-29T06:17:33.712Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-11-29T06:32:34.168Z"
  updated_by: "CODER"
  note: "Passed 73 tests across 11 affected Calc files and all three final fill-mode tests with one worker. Native popup, tools, selection, protected cursor, exit, redraw undo and typed slot coordinates verified. Calc generated resources, types, scoped static checks, inventory and provenance passed."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-11-29T06:32:35.380Z"
  updated_by: "EVALUATOR"
  note: "The original Detective Fill Mode is connected through the Calc view, typed slots, and audit popup."
  evaluated_sha: "24bea460d2ed3357fae651be38d773d73e53975c"
  blueprint_digest: "fc5d44bb2ddb8385157e3ecf496d41d0236575ec851f1e2bfef0f5831cf1a0cb"
  evidence_refs:
    - ".agentplane/tasks/202611290617-MFY200/README.md"
    - ".agentplane/tasks/202611290617-MFY200/quality/20261129-063235380-recovery-context/quality-report.json"
    - ".agentplane/tasks/202611290617-MFY200/quality/20261129-063235380-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202611290617-MFY200/quality/20261129-063235380-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202611290617-MFY200/blueprint/resolved-snapshot.json"
    - "output/calc-next/MFY200-final-acceptance.log"
  findings:
    - "Mounted coverage verifies checked tool changes, native arrow counts, input admission, protection, cancellation, and mode lifetime."
commit:
  hash: "24bea460d2ed3357fae651be38d773d73e53975c"
  message: "🧩 MFY200 code: connect Calc Detective Fill Mode"
comments:
  -
    author: "CODER"
    body: "Start: continue direct-mode task in current checkout."
  -
    author: "CODER"
    body: "Verified: native auditing shell, four grid tools, popup state, protected cursor, Escape and exit passed 73 targeted tests and the final acceptance rerun."
events:
  -
    type: "status"
    at: "2026-11-29T06:17:42.497Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: continue direct-mode task in current checkout."
  -
    type: "verify"
    at: "2026-11-29T06:32:34.168Z"
    author: "CODER"
    state: "ok"
    note: "Passed 73 tests across 11 affected Calc files and all three final fill-mode tests with one worker. Native popup, tools, selection, protected cursor, exit, redraw undo and typed slot coordinates verified. Calc generated resources, types, scoped static checks, inventory and provenance passed."
  -
    type: "status"
    at: "2026-11-29T06:33:53.339Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: native auditing shell, four grid tools, popup state, protected cursor, Escape and exit passed 73 targeted tests and the final acceptance rerun."
doc_version: 3
doc_updated_at: "2026-11-29T06:33:53.340Z"
doc_updated_by: "CODER"
description: "Port the native active auditing subshell, four selected trace operations, single unmodified pointer dispatch, Fill cursor, Escape and exit, and generated auditing popup. Reuse existing drawing and undo. Preserve existing clipboard admission and fix the Graphify parsing issue in the Detective Worker record using equivalent TypeScript."
sections:
  Summary: |-
    Connect Calc Detective Fill Mode to the auditing shell and sheet

    Port the native active auditing subshell, four selected trace operations, single unmodified pointer dispatch, Fill cursor, Escape and exit, and generated auditing popup. Reuse existing drawing and undo. Preserve existing clipboard admission and fix the Graphify parsing issue in the Detective Worker record using equivalent TypeScript.
  Scope: |-
    - In scope: Port the native active auditing subshell, four selected trace operations, single unmodified pointer dispatch, Fill cursor, Escape and exit, and generated auditing popup. Reuse existing drawing and undo. Preserve existing clipboard admission and fix the Graphify parsing issue in the Detective Worker record using equivalent TypeScript.
    - Out of scope: unrelated refactors not required for "Connect Calc Detective Fill Mode to the auditing shell and sheet".
  Plan: "Port the pinned auditing command owner and context popup registration. Keep per-view tool state across mode toggles and new-document replacement behavior. Route unmodified left cell clicks through typed source slot arguments and consume pointer gestures and double-click editing while active. Connect mode entry, Escape, checked operation and exit in the active view stack and render the original popup through shared commands. Reuse existing Detective drawing, undo and clipboard admission. Adjust the Worker record syntax for the Graphify parser without changing the data contract. Add affected registry evidence and document suspicious upstream behavior if found."
  Verify Steps: "Compare pinned auditsh, tabvwsh, gridwin, SDI and audit.xml. Run affected Calc popup, pointer, command, Detective and pane tests with one worker. Cover default tool, selector state and persistence, signed coordinate argument types, unmodified or modified clicks, no drag/edit on a click, correct marks and arrows, Escape, popup exit, toggle, undo, regular behavior on leaving and document replacement. Check generated Calc resources, Office types, scoped lint, format and JSDoc, file size, dependency boundaries, routing, Calc inventory and affected provenance. Refresh Graphify on close. Do not run a full suite."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-11-29T06:32:34.168Z — VERIFY — ok

    By: CODER

    Note: Passed 73 tests across 11 affected Calc files and all three final fill-mode tests with one worker. Native popup, tools, selection, protected cursor, exit, redraw undo and typed slot coordinates verified. Calc generated resources, types, scoped static checks, inventory and provenance passed.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-11-29T06:32:20.234Z, excerpt_hash=sha256:3888e628ae338e72d5e1fd6cb49ae851716127d25bc9a60da6a643839b1baff1

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office-calc/.agentplane/tasks/202611290617-MFY200/blueprint/resolved-snapshot.json
    - old_digest: fc5d44bb2ddb8385157e3ecf496d41d0236575ec851f1e2bfef0f5831cf1a0cb
    - current_digest: fc5d44bb2ddb8385157e3ecf496d41d0236575ec851f1e2bfef0f5831cf1a0cb
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202611290617-MFY200

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202611290617-MFY200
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
    Compared the pinned ScAuditingShell, grid pointer branch, view shell transitions, protected cursor selection, SDI slots and the audit popup. The local Graphify query supplied the browser entry points. The upstream graph exceeded the CLI size cap, so the authoritative source files were checked directly.

    The native submenu toggles an Auditing subshell on the active frame. Its default tool is Trace Precedent and the view retains the last tool across exits. A plain left press dispatches signed 16-bit column and signed 32-bit row arguments. Modified presses do not trace or start normal grid selection. The audit popup uses pinned order and labels, with Cut present and disabled under existing clipboard admission. Escape, explicit exit, and workbook replacement release the auditing shell. The protected cursor behavior is documented in CALC-908.

    - Command: `../../node_modules/.bin/vitest run -c ../../output/calc-next/vitest.GE34WV.config.ts --maxWorkers 1 src/sc/browser/presentation/{calc-detective-fill,calc-detective-refresh,calc-detective-traces,calc-detective,calc-cell-selection,calc-cell-clipboard,calc-workbench,calc-pane-commands,calc-sheet-popup,calc-formula-pointing}.test.tsx src/sc/browser/controller/calc-view-controller.test.ts`.
    - Result: pass.
    - Evidence: 73 tests across 11 files, covering native shell dispatch, popup states, undo, grid interactions and previous Detective behavior.
    - Scope: Affected Calc browser command, pointer, popup and sheet pane paths.

    - Command: `../../node_modules/.bin/vitest run -c ../../output/calc-next/vitest.GE34WV.config.ts --maxWorkers 1 src/sc/browser/presentation/calc-detective-fill.test.tsx`.
    - Result: pass.
    - Evidence: 3 tests after the final predecessor-count assertion. The upstream XSheetAuditing show and hide scenarios are covered with one dependent and two precedent arrows using the mounted fill tools.
    - Scope: Native arrow results, active and retained tools, grid keyboard and pointer input, typed requests, protected cursor and document replacement.

    - Command: `npm run check:calc-resources`, `npm run typecheck --workspace @vite-office/office -- --singleThreaded`, scoped ESLint, Prettier, JSDoc and diff checks, `npm run check:dependencies`, routing, `npm run check:file-size`, `npm run inventory:parity:calc` and scoped source provenance.
    - Result: pass.
    - Evidence: 488 generated Calc command resources, 16 checked sources, zero Calc runtime inventory violations and 14 validated module provenance entries. The Worker tuple declaration also parses with the Graphify TypeScript grammar.
    - Scope: Changed implementation, pinned UI resource projection, registry and repository checks.

    The full suite was not run.
id_source: "generated"
---
## Summary

Connect Calc Detective Fill Mode to the auditing shell and sheet

Port the native active auditing subshell, four selected trace operations, single unmodified pointer dispatch, Fill cursor, Escape and exit, and generated auditing popup. Reuse existing drawing and undo. Preserve existing clipboard admission and fix the Graphify parsing issue in the Detective Worker record using equivalent TypeScript.

## Scope

- In scope: Port the native active auditing subshell, four selected trace operations, single unmodified pointer dispatch, Fill cursor, Escape and exit, and generated auditing popup. Reuse existing drawing and undo. Preserve existing clipboard admission and fix the Graphify parsing issue in the Detective Worker record using equivalent TypeScript.
- Out of scope: unrelated refactors not required for "Connect Calc Detective Fill Mode to the auditing shell and sheet".

## Plan

Port the pinned auditing command owner and context popup registration. Keep per-view tool state across mode toggles and new-document replacement behavior. Route unmodified left cell clicks through typed source slot arguments and consume pointer gestures and double-click editing while active. Connect mode entry, Escape, checked operation and exit in the active view stack and render the original popup through shared commands. Reuse existing Detective drawing, undo and clipboard admission. Adjust the Worker record syntax for the Graphify parser without changing the data contract. Add affected registry evidence and document suspicious upstream behavior if found.

## Verify Steps

Compare pinned auditsh, tabvwsh, gridwin, SDI and audit.xml. Run affected Calc popup, pointer, command, Detective and pane tests with one worker. Cover default tool, selector state and persistence, signed coordinate argument types, unmodified or modified clicks, no drag/edit on a click, correct marks and arrows, Escape, popup exit, toggle, undo, regular behavior on leaving and document replacement. Check generated Calc resources, Office types, scoped lint, format and JSDoc, file size, dependency boundaries, routing, Calc inventory and affected provenance. Refresh Graphify on close. Do not run a full suite.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-11-29T06:32:34.168Z — VERIFY — ok

By: CODER

Note: Passed 73 tests across 11 affected Calc files and all three final fill-mode tests with one worker. Native popup, tools, selection, protected cursor, exit, redraw undo and typed slot coordinates verified. Calc generated resources, types, scoped static checks, inventory and provenance passed.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-11-29T06:32:20.234Z, excerpt_hash=sha256:3888e628ae338e72d5e1fd6cb49ae851716127d25bc9a60da6a643839b1baff1

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office-calc/.agentplane/tasks/202611290617-MFY200/blueprint/resolved-snapshot.json
- old_digest: fc5d44bb2ddb8385157e3ecf496d41d0236575ec851f1e2bfef0f5831cf1a0cb
- current_digest: fc5d44bb2ddb8385157e3ecf496d41d0236575ec851f1e2bfef0f5831cf1a0cb
- route_changed: no
- safe_command: agentplane blueprint snapshot 202611290617-MFY200

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202611290617-MFY200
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

Compared the pinned ScAuditingShell, grid pointer branch, view shell transitions, protected cursor selection, SDI slots and the audit popup. The local Graphify query supplied the browser entry points. The upstream graph exceeded the CLI size cap, so the authoritative source files were checked directly.

The native submenu toggles an Auditing subshell on the active frame. Its default tool is Trace Precedent and the view retains the last tool across exits. A plain left press dispatches signed 16-bit column and signed 32-bit row arguments. Modified presses do not trace or start normal grid selection. The audit popup uses pinned order and labels, with Cut present and disabled under existing clipboard admission. Escape, explicit exit, and workbook replacement release the auditing shell. The protected cursor behavior is documented in CALC-908.

- Command: `../../node_modules/.bin/vitest run -c ../../output/calc-next/vitest.GE34WV.config.ts --maxWorkers 1 src/sc/browser/presentation/{calc-detective-fill,calc-detective-refresh,calc-detective-traces,calc-detective,calc-cell-selection,calc-cell-clipboard,calc-workbench,calc-pane-commands,calc-sheet-popup,calc-formula-pointing}.test.tsx src/sc/browser/controller/calc-view-controller.test.ts`.
- Result: pass.
- Evidence: 73 tests across 11 files, covering native shell dispatch, popup states, undo, grid interactions and previous Detective behavior.
- Scope: Affected Calc browser command, pointer, popup and sheet pane paths.

- Command: `../../node_modules/.bin/vitest run -c ../../output/calc-next/vitest.GE34WV.config.ts --maxWorkers 1 src/sc/browser/presentation/calc-detective-fill.test.tsx`.
- Result: pass.
- Evidence: 3 tests after the final predecessor-count assertion. The upstream XSheetAuditing show and hide scenarios are covered with one dependent and two precedent arrows using the mounted fill tools.
- Scope: Native arrow results, active and retained tools, grid keyboard and pointer input, typed requests, protected cursor and document replacement.

- Command: `npm run check:calc-resources`, `npm run typecheck --workspace @vite-office/office -- --singleThreaded`, scoped ESLint, Prettier, JSDoc and diff checks, `npm run check:dependencies`, routing, `npm run check:file-size`, `npm run inventory:parity:calc` and scoped source provenance.
- Result: pass.
- Evidence: 488 generated Calc command resources, 16 checked sources, zero Calc runtime inventory violations and 14 validated module provenance entries. The Worker tuple declaration also parses with the Graphify TypeScript grammar.
- Scope: Changed implementation, pinned UI resource projection, registry and repository checks.

The full suite was not run.

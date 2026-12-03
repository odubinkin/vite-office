---
id: "202612021258-FK67VB"
title: "Connect the Calc Name Box range picker and navigation"
result_summary: "Connected the Calc Name Box range picker, scoped and relative navigation, database ranges and Manage Names."
status: "DONE"
priority: "high"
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
  updated_at: "2026-12-02T12:58:23.705Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-12-02T13:12:24.446Z"
  updated_by: "CODER"
  note: "110 tests in 12 focused Calc suites, including pinned tdf145077 and native keyboard, dialog, database, and scope witness checks. Office and Calc static, provenance, inventory, resources, boundaries, size and routing passed."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-12-02T13:12:25.690Z"
  updated_by: "EVALUATOR"
  note: "The native selection-mode Name Box now lists and navigates valid global and sheet-local ranges with the original position display and focus transitions."
  evaluated_sha: "2f5dea4a07dfc7aaea5764129ac6f4cb335d7d99"
  blueprint_digest: "52d1a7f1148b58c75968166625526fbe435e589a86519bcd7fe71eb5117c3467"
  evidence_refs:
    - ".agentplane/tasks/202612021258-FK67VB/README.md"
    - ".agentplane/tasks/202612021258-FK67VB/quality/20261202-131225690-recovery-context/quality-report.json"
    - ".agentplane/tasks/202612021258-FK67VB/quality/20261202-131225690-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202612021258-FK67VB/quality/20261202-131225690-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202612021258-FK67VB/blueprint/resolved-snapshot.json"
    - "110 tests in 12 Calc suites; office typecheck, lint, format, JSDoc, pinned provenance, runtime semantics, Calc inventory/resources, size, boundaries, and routing."
  findings:
    - "The pinned tdf145077 workbook exercises the actual relative range dispatch. Additional mounted and core checks verify scope collision, keyboard, manager cancellation, database and multi-sheet named area behavior. Formula-mode function history is separate."
commit:
  hash: "2f5dea4a07dfc7aaea5764129ac6f4cb335d7d99"
  message: "🧩 FK67VB code: connect the Calc Name Box range picker"
comments:
  -
    author: "CODER"
    body: "Start: connect the native Calc position box range menu and named-range dispatch contracts."
  -
    author: "CODER"
    body: "Verified: 110 Calc tests across 12 focused suites, including the pinned ODS case, and code and parity checks."
events:
  -
    type: "status"
    at: "2026-12-02T12:58:24.420Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: connect the native Calc position box range menu and named-range dispatch contracts."
  -
    type: "verify"
    at: "2026-12-02T13:12:24.446Z"
    author: "CODER"
    state: "ok"
    note: "110 tests in 12 focused Calc suites, including pinned tdf145077 and native keyboard, dialog, database, and scope witness checks. Office and Calc static, provenance, inventory, resources, boundaries, size and routing passed."
  -
    type: "status"
    at: "2026-12-02T13:13:23.134Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: 110 Calc tests across 12 focused suites, including the pinned ODS case, and code and parity checks."
doc_version: 3
doc_updated_at: "2026-12-02T13:13:23.134Z"
doc_updated_by: "CODER"
description: "Add ScPosWnd selection-mode popup, named-range navigation and Manage Names dispatch, including scope, relative address, database range and focus contracts."
sections:
  Summary: |-
    Connect the Calc Name Box range picker and navigation

    Add ScPosWnd selection-mode popup, named-range navigation and Manage Names dispatch, including scope, relative address, database range and focus contracts.
  Scope: |-
    - In scope: Add ScPosWnd selection-mode popup, named-range navigation and Manage Names dispatch, including scope, relative address, database range and focus contracts.
    - Out of scope: unrelated refactors not required for "Connect the Calc Name Box range picker and navigation".
  Plan: |-
    1. Port the range-mode ScPosWnd lookup, position and scope contracts from inputwin.cxx and the required range helper, sharing the existing named-range display list and real document state. Preserve typed A1, rows, sheets and definition; enable the existing database ranges in the same precedence.
    2. Connect the editable position-box popup with Manage Names and ordered valid global/sheet-local choices. Use the existing popup, view, and dialog owners and verify keyboard, tooltip and focus behavior. The native recent-functions model is outside this named-range task.
    3. Port affected pinned UI witnesses and run one-worker touched tests and repository static/provenance gates. Record findings and finish through AgentPlane and Graphify.
  Verify Steps: "Run focused Calc workbench, formula bar, navigator, named range, database range, selection, and relative-position tests with one worker. Verify native list order, reference-only filtering, local/global collisions and sheet scope, relative range selection from tdf145077, Manage Names focus and cancellation, typed database range precedence, name definition, and keyboard dismissal. Run office typecheck, path lint/format/JSDoc, scoped pinned provenance/runtime semantics, Calc inventory and resources, module boundaries, file size and policy routing. Do not run the full suite."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-12-02T13:12:24.446Z — VERIFY — ok

    By: CODER

    Note: 110 tests in 12 focused Calc suites, including pinned tdf145077 and native keyboard, dialog, database, and scope witness checks. Office and Calc static, provenance, inventory, resources, boundaries, size and routing passed.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-02T13:12:23.627Z, excerpt_hash=sha256:f928b2f50a8814bf0aa402e674e24e82d99f62a6d4fd0a34fa6bcf48bd27d5ed

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office-calc/.agentplane/tasks/202612021258-FK67VB/blueprint/resolved-snapshot.json
    - old_digest: 52d1a7f1148b58c75968166625526fbe435e589a86519bcd7fe71eb5117c3467
    - current_digest: 52d1a7f1148b58c75968166625526fbe435e589a86519bcd7fe71eb5117c3467
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202612021258-FK67VB

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202612021258-FK67VB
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
    The editable Name Box range mode now uses the active workbook's valid reference names, the documented sheet-local suffix, the shared popup, and the existing Manage Names dispatcher. The native classification order routes two endpoint ranges, cells, qualified local names, forced global names, database areas, rows, sheets, and new definitions. Releases restore worksheet focus; Manage Names focuses the original assignment field or the empty dialog surface. Position text uses the worksheet address convention and actual selection bounds. Formula-mode recent functions still depend on the separate app catalogue and history.

    The pinned tdf145077.ods witness was mounted through the normal Calc workbench and reproduced absolute, relative, and mixed selected ranges. The existing create_range_name.py port now verifies position text from a worksheet selection before typing a new global name. Additional checks cover global/local shadowing, a second-sheet name including parentheses, database-area priority, Manage Names cancellation, and native keyboard behavior. CALC-951 and CALC-952 document retained native non-reference-name hints and the first-sheet result for a multi-sheet named reference.

    Verification evidence

    - Command: from apps/office, `../../node_modules/.bin/vitest run -c ../../output/calc-next/vitest.GE34WV.config.ts --project calc --maxWorkers 1 src/sc/browser/presentation/calc-name-box.test.tsx src/sc/browser/presentation/calc-named-ranges.test.tsx src/sc/browser/presentation/calc-database-range.test.tsx src/sc/browser/presentation/calc-goto-sheet.test.tsx src/sc/browser/presentation/calc-workbench.test.tsx src/sc/browser/presentation/calc-presenters.test.tsx src/sc/browser/presentation/calc-formula-pointing.test.tsx src/sc/browser/presentation/calc-autosum-menu.test.tsx src/sc/browser/presentation/calc-cell-selection.test.tsx src/sc/browser/presentation/calc-pointer-selection.test.tsx src/sc/browser/controller/calc-view-controller.test.ts src/sc/source/core/tool/rangeutl.test.ts`.
    - Result: pass. Evidence: 110 passed in 12 focused suites, including the pinned ODS fixture and direct native named-area witnesses. The first mounted run helped correct the initial manager focus and two fixture assumptions, and the complete targeted run passed on final sources. No full suite was run.
    - Command: `npm run typecheck -w @vite-office/office`, `xargs node_modules/.bin/eslint --max-warnings 0 < output/calc-next/FK67VB-paths.txt`, `xargs node_modules/.bin/prettier --check < output/calc-next/FK67VB-paths.txt`, `node output/calc-next/FK67VB-jsdoc.mjs`, `node_modules/.bin/tsx output/calc-next/FK67VB-provenance.ts`, `node_modules/.bin/tsx output/calc-next/FK67VB-semantics.ts`, `npm run inventory:parity:calc`, `npm run check:dependencies`, `npm run check:file-size`, `npm run check:calc-resources`, `node .agentplane/policy/check-routing.mjs`, `git diff --cached --check`.
    - Result: pass. Evidence: 11 authored source files checked for JSDoc, 8 changed runtime owners checked against pinned provenance and semantics, valid Calc inventory, 3464 runtime sources satisfying module boundaries, and 489 commands/11 menus verified against the Calc resources.
id_source: "generated"
---
## Summary

Connect the Calc Name Box range picker and navigation

Add ScPosWnd selection-mode popup, named-range navigation and Manage Names dispatch, including scope, relative address, database range and focus contracts.

## Scope

- In scope: Add ScPosWnd selection-mode popup, named-range navigation and Manage Names dispatch, including scope, relative address, database range and focus contracts.
- Out of scope: unrelated refactors not required for "Connect the Calc Name Box range picker and navigation".

## Plan

1. Port the range-mode ScPosWnd lookup, position and scope contracts from inputwin.cxx and the required range helper, sharing the existing named-range display list and real document state. Preserve typed A1, rows, sheets and definition; enable the existing database ranges in the same precedence.
2. Connect the editable position-box popup with Manage Names and ordered valid global/sheet-local choices. Use the existing popup, view, and dialog owners and verify keyboard, tooltip and focus behavior. The native recent-functions model is outside this named-range task.
3. Port affected pinned UI witnesses and run one-worker touched tests and repository static/provenance gates. Record findings and finish through AgentPlane and Graphify.

## Verify Steps

Run focused Calc workbench, formula bar, navigator, named range, database range, selection, and relative-position tests with one worker. Verify native list order, reference-only filtering, local/global collisions and sheet scope, relative range selection from tdf145077, Manage Names focus and cancellation, typed database range precedence, name definition, and keyboard dismissal. Run office typecheck, path lint/format/JSDoc, scoped pinned provenance/runtime semantics, Calc inventory and resources, module boundaries, file size and policy routing. Do not run the full suite.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-12-02T13:12:24.446Z — VERIFY — ok

By: CODER

Note: 110 tests in 12 focused Calc suites, including pinned tdf145077 and native keyboard, dialog, database, and scope witness checks. Office and Calc static, provenance, inventory, resources, boundaries, size and routing passed.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-02T13:12:23.627Z, excerpt_hash=sha256:f928b2f50a8814bf0aa402e674e24e82d99f62a6d4fd0a34fa6bcf48bd27d5ed

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office-calc/.agentplane/tasks/202612021258-FK67VB/blueprint/resolved-snapshot.json
- old_digest: 52d1a7f1148b58c75968166625526fbe435e589a86519bcd7fe71eb5117c3467
- current_digest: 52d1a7f1148b58c75968166625526fbe435e589a86519bcd7fe71eb5117c3467
- route_changed: no
- safe_command: agentplane blueprint snapshot 202612021258-FK67VB

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202612021258-FK67VB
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

The editable Name Box range mode now uses the active workbook's valid reference names, the documented sheet-local suffix, the shared popup, and the existing Manage Names dispatcher. The native classification order routes two endpoint ranges, cells, qualified local names, forced global names, database areas, rows, sheets, and new definitions. Releases restore worksheet focus; Manage Names focuses the original assignment field or the empty dialog surface. Position text uses the worksheet address convention and actual selection bounds. Formula-mode recent functions still depend on the separate app catalogue and history.

The pinned tdf145077.ods witness was mounted through the normal Calc workbench and reproduced absolute, relative, and mixed selected ranges. The existing create_range_name.py port now verifies position text from a worksheet selection before typing a new global name. Additional checks cover global/local shadowing, a second-sheet name including parentheses, database-area priority, Manage Names cancellation, and native keyboard behavior. CALC-951 and CALC-952 document retained native non-reference-name hints and the first-sheet result for a multi-sheet named reference.

Verification evidence

- Command: from apps/office, `../../node_modules/.bin/vitest run -c ../../output/calc-next/vitest.GE34WV.config.ts --project calc --maxWorkers 1 src/sc/browser/presentation/calc-name-box.test.tsx src/sc/browser/presentation/calc-named-ranges.test.tsx src/sc/browser/presentation/calc-database-range.test.tsx src/sc/browser/presentation/calc-goto-sheet.test.tsx src/sc/browser/presentation/calc-workbench.test.tsx src/sc/browser/presentation/calc-presenters.test.tsx src/sc/browser/presentation/calc-formula-pointing.test.tsx src/sc/browser/presentation/calc-autosum-menu.test.tsx src/sc/browser/presentation/calc-cell-selection.test.tsx src/sc/browser/presentation/calc-pointer-selection.test.tsx src/sc/browser/controller/calc-view-controller.test.ts src/sc/source/core/tool/rangeutl.test.ts`.
- Result: pass. Evidence: 110 passed in 12 focused suites, including the pinned ODS fixture and direct native named-area witnesses. The first mounted run helped correct the initial manager focus and two fixture assumptions, and the complete targeted run passed on final sources. No full suite was run.
- Command: `npm run typecheck -w @vite-office/office`, `xargs node_modules/.bin/eslint --max-warnings 0 < output/calc-next/FK67VB-paths.txt`, `xargs node_modules/.bin/prettier --check < output/calc-next/FK67VB-paths.txt`, `node output/calc-next/FK67VB-jsdoc.mjs`, `node_modules/.bin/tsx output/calc-next/FK67VB-provenance.ts`, `node_modules/.bin/tsx output/calc-next/FK67VB-semantics.ts`, `npm run inventory:parity:calc`, `npm run check:dependencies`, `npm run check:file-size`, `npm run check:calc-resources`, `node .agentplane/policy/check-routing.mjs`, `git diff --cached --check`.
- Result: pass. Evidence: 11 authored source files checked for JSDoc, 8 changed runtime owners checked against pinned provenance and semantics, valid Calc inventory, 3464 runtime sources satisfying module boundaries, and 489 commands/11 menus verified against the Calc resources.

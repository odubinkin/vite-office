---
id: "202612030321-E24EQA"
title: "Connect Calc optimal row height and column width"
result_summary: "Connected source optimal worksheet geometry and header sizing"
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
  - "frontend"
task_kind: "code"
mutation_scope: "code"
verify:
  - "Run focused Calc dimension, metric dialog, header and history tests and repository static checks."
plan_approval:
  state: "approved"
  updated_at: "2026-12-03T03:21:46.744Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-12-03T03:51:05.762Z"
  updated_by: "CODER"
  note: "42 targeted Calc tests across nine modules passed. Chromium exercised both optimal metric menu dialogs and native column-boundary auto-fit. Types, lint, formatting, JSDoc, size, module boundaries, provenance and capability evidence passed."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-12-03T03:51:17.017Z"
  updated_by: "EVALUATOR"
  note: "Original optimal size commands and header gestures reach worksheet geometry with source default padding, selected spans, visibility and history."
  evaluated_sha: "5407e0396547effcc28b6dbab0e062ff7db7cbaf"
  blueprint_digest: "b6c4e115be20322766380f9b504b04c77d6de502473b185a1ed87165ad224771"
  evidence_refs:
    - ".agentplane/tasks/202612030321-E24EQA/README.md"
    - ".agentplane/tasks/202612030321-E24EQA/quality/20261203-035117017-recovery-context/quality-report.json"
    - ".agentplane/tasks/202612030321-E24EQA/quality/20261203-035117017-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202612030321-E24EQA/quality/20261203-035117017-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202612030321-E24EQA/blueprint/resolved-snapshot.json"
    - "42 Vitest assertions and local Playwright Chromium: column A from 85 to 476 CSS pixels and both Format dialogs opened."
    - "Scoped provenance and capability evidence, types, formatting, lint, JSDoc, boundaries and size checks passed."
  findings:
    - "Ported the source selection and hidden-dimension regressions and exercised the native row-size history."
commit:
  hash: "5407e0396547effcc28b6dbab0e062ff7db7cbaf"
  message: "✨ E24EQA calc: connect source optimal dimensions"
comments:
  -
    author: "CODER"
    body: "Start: Connect the source optimal worksheet sizing and metric dialogs over native geometry and history."
  -
    author: "CODER"
    body: "Verified: source optimal row and column slots, shared metric dialogs and header fit with 42 targeted tests and Chromium."
events:
  -
    type: "status"
    at: "2026-12-03T03:21:47.129Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Connect the source optimal worksheet sizing and metric dialogs over native geometry and history."
  -
    type: "verify"
    at: "2026-12-03T03:51:05.762Z"
    author: "CODER"
    state: "ok"
    note: "42 targeted Calc tests across nine modules passed. Chromium exercised both optimal metric menu dialogs and native column-boundary auto-fit. Types, lint, formatting, JSDoc, size, module boundaries, provenance and capability evidence passed."
  -
    type: "status"
    at: "2026-12-03T03:52:51.277Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: source optimal row and column slots, shared metric dialogs and header fit with 42 targeted tests and Chromium."
doc_version: 3
doc_updated_at: "2026-12-03T03:52:51.278Z"
doc_updated_by: "CODER"
description: "Connect source optimal size commands, metric dialogs and header double click to the worksheet sizing owners. Preserve selection, source default padding, hidden and filtered behavior, typed arguments and geometry undo. Implement the necessary browser measurement adapter and source tests."
sections:
  Summary: |-
    Connect Calc optimal row height and column width

    Connect source optimal size commands, metric dialogs and header double click to the worksheet sizing owners. Preserve selection, source default padding, hidden and filtered behavior, typed arguments and geometry undo. Implement the necessary browser measurement adapter and source tests.
  Scope: |-
    - In scope: Connect source optimal size commands, metric dialogs and header double click to the worksheet sizing owners. Preserve selection, source default padding, hidden and filtered behavior, typed arguments and geometry undo. Implement the necessary browser measurement adapter and source tests.
    - Out of scope: unrelated refactors not required for "Connect Calc optimal row height and column width".
  Plan: "Implement native optimal column and row sizing using the existing metric, sheet geometry, row-height and undo owners. Connect the source UI and typed slots and header gesture. Verify size, padding, visibility, sparse selection, native history and dialog behavior."
  Verify Steps: |-
    1. Run scoped Calc geometry, width and height, metric dialog, header, and worksheet history tests.
    2. Verify original typed slots, menu and double-click fit in the browser.
    3. Verify types, scoped lint and formatting, module boundaries, file sizes and provenance. Record source differences.
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-12-03T03:51:05.762Z — VERIFY — ok

    By: CODER

    Note: 42 targeted Calc tests across nine modules passed. Chromium exercised both optimal metric menu dialogs and native column-boundary auto-fit. Types, lint, formatting, JSDoc, size, module boundaries, provenance and capability evidence passed.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-03T03:50:56.707Z, excerpt_hash=sha256:d52a7f4c5b21a1fbb8f19bca1b64376a4bb8d8a93973938cf30b80d483afa980

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office-calc/.agentplane/tasks/202612030321-E24EQA/blueprint/resolved-snapshot.json
    - old_digest: b6c4e115be20322766380f9b504b04c77d6de502473b185a1ed87165ad224771
    - current_digest: b6c4e115be20322766380f9b504b04c77d6de502473b185a1ed87165ad224771
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202612030321-E24EQA

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202612030321-E24EQA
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
    - Command: From apps/office, ../../node_modules/.bin/vitest run --config ../../output/calc-next/XDPBX1-vitest.config.ts src/sc/browser/presentation/{calc-optimal-size,ScHeaderResizeHandle,calc-header-sizing,calc-column-width,calc-boundary-controls}.test.tsx src/sc/source/core/data/{rowheight,native-column-width}.test.ts src/sc/source/ui/view/column-width.test.ts src/sc/source/ui/miscdlgs/mtrindlg.test.ts --maxWorkers=2.
      Result: pass. Covers the original selection and one-based-column command cases, hidden and filtered rows and columns, worksheet size undo and redo, typed argument units, native boundary gestures, and existing direct sizing.
    - Command: npm run dev --workspace @vite-office/office -- --host 127.0.0.1 --port 4178 --strictPort, then open /calc in Playwright Chromium, enter a long sentence into A1, double-click the column A resize handle, and open and cancel both optimal commands through the Format menu.
      Result: pass. Column A grew from 85 to 476 CSS pixels. Both dialogs exposed the source Add field. The only console error was a missing development favicon.
    - Command: npm run typecheck --workspace @vite-office/office, scoped ESLint and Prettier, node output/calc-next/E24EQA-jsdoc.mjs, node scripts/check-module-boundaries.mjs, node scripts/check-file-size.mjs, node_modules/.bin/tsx output/calc-next/E24EQA-provenance.ts, node_modules/.bin/tsx output/calc-next/E24EQA-semantics.ts, and git diff --check.
      Result: pass. Scoped provenance covers ten production modules. Module boundaries cover 3507 runtime sources.
    - The original row argument stores a remembered mm100 value that the dialog interprets as twips. This behavior is retained and documented in CALC-965. The workbook uses its Canvas-backed reference device and browser segmentation. Native printer sizing and complete EditEngine shaping and layout remain outside this coverage.
id_source: "generated"
---
## Summary

Connect Calc optimal row height and column width

Connect source optimal size commands, metric dialogs and header double click to the worksheet sizing owners. Preserve selection, source default padding, hidden and filtered behavior, typed arguments and geometry undo. Implement the necessary browser measurement adapter and source tests.

## Scope

- In scope: Connect source optimal size commands, metric dialogs and header double click to the worksheet sizing owners. Preserve selection, source default padding, hidden and filtered behavior, typed arguments and geometry undo. Implement the necessary browser measurement adapter and source tests.
- Out of scope: unrelated refactors not required for "Connect Calc optimal row height and column width".

## Plan

Implement native optimal column and row sizing using the existing metric, sheet geometry, row-height and undo owners. Connect the source UI and typed slots and header gesture. Verify size, padding, visibility, sparse selection, native history and dialog behavior.

## Verify Steps

1. Run scoped Calc geometry, width and height, metric dialog, header, and worksheet history tests.
2. Verify original typed slots, menu and double-click fit in the browser.
3. Verify types, scoped lint and formatting, module boundaries, file sizes and provenance. Record source differences.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-12-03T03:51:05.762Z — VERIFY — ok

By: CODER

Note: 42 targeted Calc tests across nine modules passed. Chromium exercised both optimal metric menu dialogs and native column-boundary auto-fit. Types, lint, formatting, JSDoc, size, module boundaries, provenance and capability evidence passed.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-03T03:50:56.707Z, excerpt_hash=sha256:d52a7f4c5b21a1fbb8f19bca1b64376a4bb8d8a93973938cf30b80d483afa980

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office-calc/.agentplane/tasks/202612030321-E24EQA/blueprint/resolved-snapshot.json
- old_digest: b6c4e115be20322766380f9b504b04c77d6de502473b185a1ed87165ad224771
- current_digest: b6c4e115be20322766380f9b504b04c77d6de502473b185a1ed87165ad224771
- route_changed: no
- safe_command: agentplane blueprint snapshot 202612030321-E24EQA

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202612030321-E24EQA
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

- Command: From apps/office, ../../node_modules/.bin/vitest run --config ../../output/calc-next/XDPBX1-vitest.config.ts src/sc/browser/presentation/{calc-optimal-size,ScHeaderResizeHandle,calc-header-sizing,calc-column-width,calc-boundary-controls}.test.tsx src/sc/source/core/data/{rowheight,native-column-width}.test.ts src/sc/source/ui/view/column-width.test.ts src/sc/source/ui/miscdlgs/mtrindlg.test.ts --maxWorkers=2.
  Result: pass. Covers the original selection and one-based-column command cases, hidden and filtered rows and columns, worksheet size undo and redo, typed argument units, native boundary gestures, and existing direct sizing.
- Command: npm run dev --workspace @vite-office/office -- --host 127.0.0.1 --port 4178 --strictPort, then open /calc in Playwright Chromium, enter a long sentence into A1, double-click the column A resize handle, and open and cancel both optimal commands through the Format menu.
  Result: pass. Column A grew from 85 to 476 CSS pixels. Both dialogs exposed the source Add field. The only console error was a missing development favicon.
- Command: npm run typecheck --workspace @vite-office/office, scoped ESLint and Prettier, node output/calc-next/E24EQA-jsdoc.mjs, node scripts/check-module-boundaries.mjs, node scripts/check-file-size.mjs, node_modules/.bin/tsx output/calc-next/E24EQA-provenance.ts, node_modules/.bin/tsx output/calc-next/E24EQA-semantics.ts, and git diff --check.
  Result: pass. Scoped provenance covers ten production modules. Module boundaries cover 3507 runtime sources.
- The original row argument stores a remembered mm100 value that the dialog interprets as twips. This behavior is retained and documented in CALC-965. The workbook uses its Canvas-backed reference device and browser segmentation. Native printer sizing and complete EditEngine shaping and layout remain outside this coverage.

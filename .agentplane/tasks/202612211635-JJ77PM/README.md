---
id: "202612211635-JJ77PM"
title: "Audit Calc outline controls and group traversal"
result_summary: "Aligned Calc outline controls with native icons, group traversal, pointer hits and visible focus."
status: "DONE"
priority: "med"
owner: "CODER"
revision: 9
origin:
  system: "manual"
depends_on: []
tags:
  - "code"
verify: []
plan_approval:
  state: "approved"
  updated_at: "2026-12-21T16:35:55.059Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-12-21T16:42:59.488Z"
  updated_by: "CODER"
  note: "Verified 582997121 with 17 focused Calc tests, 4 Chrome scenarios, build, typecheck, scoped lint and asset and whitespace checks."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-12-21T16:42:59.975Z"
  updated_by: "EVALUATOR"
  note: "Aligned Calc outline focus, keyboard traversal and pointer hits with native outline controls."
  evaluated_sha: "5829971214d720d07bcce816547c70404b3253dc"
  blueprint_digest: "5c0463723fcf9948604e9f6c1c5a9eb2de68e363c5aab8d9614498519ff39dcb"
  evidence_refs:
    - ".agentplane/tasks/202612211635-JJ77PM/README.md"
    - ".agentplane/tasks/202612211635-JJ77PM/quality/20261221-164259975-recovery-context/quality-report.json"
    - ".agentplane/tasks/202612211635-JJ77PM/quality/20261221-164259975-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202612211635-JJ77PM/quality/20261221-164259975-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202612211635-JJ77PM/blueprint/resolved-snapshot.json"
    - "apps/office/e2e/calc/outline-window.spec.ts"
    - "apps/office/src/sc/browser/presentation/calc-outline-window.test.tsx"
  findings:
    - "Verified visible related groups, clipped controls, preserved grid focus after mouse clicks, Ctrl+F6, Tab, collapse and expansion, RTL and frozen panes."
commit:
  hash: "5829971214d720d07bcce816547c70404b3253dc"
  message: "🐛 JJ77PM code: align Calc outline buttons, focus and group traversal"
comments:
  -
    author: "CODER"
    body: "Start: inspect connected Calc outline controls."
  -
    author: "CODER"
    body: "Verified: 17 focused Calc tests and four Chrome scenarios, build, typecheck, scoped ESLint, asset and whitespace checks passed."
events:
  -
    type: "status"
    at: "2026-12-21T16:35:55.415Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: inspect connected Calc outline controls."
  -
    type: "verify"
    at: "2026-12-21T16:42:59.488Z"
    author: "CODER"
    state: "ok"
    note: "Verified 582997121 with 17 focused Calc tests, 4 Chrome scenarios, build, typecheck, scoped lint and asset and whitespace checks."
  -
    type: "status"
    at: "2026-12-21T16:44:13.548Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: 17 focused Calc tests and four Chrome scenarios, build, typecheck, scoped ESLint, asset and whitespace checks passed."
doc_version: 3
doc_updated_at: "2026-12-21T16:44:13.548Z"
doc_updated_by: "CODER"
description: "Compare existing row and column grouping controls, pointer and keyboard navigation and focus with native Calc. Correct connected behavior without adding commands or changing file or dialog flows."
sections:
  Summary: |-
    Audit Calc outline controls and group traversal

    Compare existing row and column grouping controls, pointer and keyboard navigation and focus with native Calc. Correct connected behavior without adding commands or changing file or dialog flows.
  Scope: |-
    - In scope: Compare existing row and column grouping controls, pointer and keyboard navigation and focus with native Calc. Correct connected behavior without adding commands or changing file or dialog flows.
    - Out of scope: unrelated refactors not required for "Audit Calc outline controls and group traversal".
  Plan: "Check Calc outline navigation, pointer and focus behavior against native Calc, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior."
  Verify Steps: "Trace Calc outline controls. Run targeted Calc outline unit and browser checks. Run scoped lint, typecheck and whitespace validation."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-12-21T16:42:59.488Z — VERIFY — ok

    By: CODER

    Note: Verified 582997121 with 17 focused Calc tests, 4 Chrome scenarios, build, typecheck, scoped lint and asset and whitespace checks.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-21T16:42:58.855Z, excerpt_hash=sha256:b4b02e14c5a6df6e57cc4c407ebe2164a9102a96b8b63f5f41d4a5890c832c54

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612211635-JJ77PM/blueprint/resolved-snapshot.json
    - old_digest: 5c0463723fcf9948604e9f6c1c5a9eb2de68e363c5aab8d9614498519ff39dcb
    - current_digest: 5c0463723fcf9948604e9f6c1c5a9eb2de68e363c5aab8d9614498519ff39dcb
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202612211635-JJ77PM

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202612211635-JJ77PM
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
  Findings: "Compared olinewin.cxx KeyInput, ImplMoveFocusByLevel, ShowFocus, ItemHit and Paint, tabview.cxx split headers, olinetab.cxx GetEntryIndexInRange and syswin.cxx Ctrl+F6. Chrome reproduced jumps to an unrelated group, pointer focus preventing A2 to A6 movement, missed bracket double-clicks, failure to return to the grid and focus on clipped groups. Fixed pane-local traversal, button tracking, line hit region, focus and visibility. All eleven Colibre SVGs match the reference via cmp. Passed npm run test:calc -- calc-outline-window.test.tsx calc-outline.test.tsx calc-sheet-outline.test.tsx calc-sheet-direction.test.tsx --maxWorkers=1 (17), Vite build, Playwright calc/outline-window (4 Chrome scenarios, temporary config removed), npm run typecheck, scoped lint and git diff --check."
id_source: "generated"
---
## Summary

Audit Calc outline controls and group traversal

Compare existing row and column grouping controls, pointer and keyboard navigation and focus with native Calc. Correct connected behavior without adding commands or changing file or dialog flows.

## Scope

- In scope: Compare existing row and column grouping controls, pointer and keyboard navigation and focus with native Calc. Correct connected behavior without adding commands or changing file or dialog flows.
- Out of scope: unrelated refactors not required for "Audit Calc outline controls and group traversal".

## Plan

Check Calc outline navigation, pointer and focus behavior against native Calc, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior.

## Verify Steps

Trace Calc outline controls. Run targeted Calc outline unit and browser checks. Run scoped lint, typecheck and whitespace validation.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-12-21T16:42:59.488Z — VERIFY — ok

By: CODER

Note: Verified 582997121 with 17 focused Calc tests, 4 Chrome scenarios, build, typecheck, scoped lint and asset and whitespace checks.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-21T16:42:58.855Z, excerpt_hash=sha256:b4b02e14c5a6df6e57cc4c407ebe2164a9102a96b8b63f5f41d4a5890c832c54

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612211635-JJ77PM/blueprint/resolved-snapshot.json
- old_digest: 5c0463723fcf9948604e9f6c1c5a9eb2de68e363c5aab8d9614498519ff39dcb
- current_digest: 5c0463723fcf9948604e9f6c1c5a9eb2de68e363c5aab8d9614498519ff39dcb
- route_changed: no
- safe_command: agentplane blueprint snapshot 202612211635-JJ77PM

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202612211635-JJ77PM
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

Compared olinewin.cxx KeyInput, ImplMoveFocusByLevel, ShowFocus, ItemHit and Paint, tabview.cxx split headers, olinetab.cxx GetEntryIndexInRange and syswin.cxx Ctrl+F6. Chrome reproduced jumps to an unrelated group, pointer focus preventing A2 to A6 movement, missed bracket double-clicks, failure to return to the grid and focus on clipped groups. Fixed pane-local traversal, button tracking, line hit region, focus and visibility. All eleven Colibre SVGs match the reference via cmp. Passed npm run test:calc -- calc-outline-window.test.tsx calc-outline.test.tsx calc-sheet-outline.test.tsx calc-sheet-direction.test.tsx --maxWorkers=1 (17), Vite build, Playwright calc/outline-window (4 Chrome scenarios, temporary config removed), npm run typecheck, scoped lint and git diff --check.

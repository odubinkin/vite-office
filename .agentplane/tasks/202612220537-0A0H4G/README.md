---
id: "202612220537-0A0H4G"
title: "Audit Calc multiline cell edit caret placement and travel"
result_summary: "Aligned Calc multiline cell editing and grid shortcut precedence."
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
  updated_at: "2026-12-22T05:37:13.896Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-12-22T05:47:06.905Z"
  updated_by: "CODER"
  note: "Verified 6a24c17dc with 46 focused Calc tests, 10 Chrome scenarios, Vite build, scoped lint, types and whitespace."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-12-22T05:47:07.447Z"
  updated_by: "EVALUATOR"
  note: "Calc retains multiline edit positions and respects grid shortcut ownership."
  evaluated_sha: "6a24c17dce2834f48c67ad2476bb3aff288d22ca"
  blueprint_digest: "8cebdbc10bd030360c50885854cba15a449dfe90ecafbbadd8358b52aa66cfaa"
  evidence_refs:
    - ".agentplane/tasks/202612220537-0A0H4G/README.md"
    - ".agentplane/tasks/202612220537-0A0H4G/quality/20261222-054707447-recovery-context/quality-report.json"
    - ".agentplane/tasks/202612220537-0A0H4G/quality/20261222-054707447-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202612220537-0A0H4G/quality/20261222-054707447-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202612220537-0A0H4G/blueprint/resolved-snapshot.json"
    - "apps/office/e2e/calc/cell-selection.spec.ts"
    - "apps/office/src/sc/browser/presentation/calc-input-mode.test.tsx"
    - "apps/office/src/sc/browser/presentation/calc-autoinput.test.tsx"
  findings:
    - "Confirmed real second-line double click, blank paragraphs, Shift selection, cancellation, manual sizing and undo/redo. Selection list and AutoFilter checks passed."
commit:
  hash: "6a24c17dce2834f48c67ad2476bb3aff288d22ca"
  message: "🐛 0A0H4G code: preserve Calc multiline edits, measure committed rows and respect grid accelerators"
comments:
  -
    author: "CODER"
    body: "Start: audit existing Calc multiline cell caret placement against native input handling."
  -
    author: "CODER"
    body: "Verified: 46 targeted tests, 10 Chrome scenarios, build, typecheck, scoped lint and whitespace passed."
events:
  -
    type: "status"
    at: "2026-12-22T05:37:14.272Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: audit existing Calc multiline cell caret placement against native input handling."
  -
    type: "verify"
    at: "2026-12-22T05:47:06.905Z"
    author: "CODER"
    state: "ok"
    note: "Verified 6a24c17dc with 46 focused Calc tests, 10 Chrome scenarios, Vite build, scoped lint, types and whitespace."
  -
    type: "status"
    at: "2026-12-22T05:48:24.100Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: 46 targeted tests, 10 Chrome scenarios, build, typecheck, scoped lint and whitespace passed."
doc_version: 3
doc_updated_at: "2026-12-22T05:48:24.100Z"
doc_updated_by: "CODER"
description: "Compare active in-cell edit pointer placement and arrow movement for multiline content with Calc and EditEngine."
sections:
  Summary: |-
    Audit Calc multiline cell edit caret placement and travel

    Compare active in-cell edit pointer placement and arrow movement for multiline content with Calc and EditEngine.
  Scope: |-
    - In scope: Compare active in-cell edit pointer placement and arrow movement for multiline content with Calc and EditEngine.
    - Out of scope: unrelated refactors not required for "Audit Calc multiline cell edit caret placement and travel".
  Plan: "Audit pointer and keyboard caret placement in connected Calc editors with multiline text. Correct verified mismatches with upstream and exercise input, selection, commit and cancellation. Preserve existing commands, dialog and file behavior."
  Verify Steps: "Trace Calc grid input and EditEngine, reproduce multiline behavior with focused browser checks, run targeted Calc tests, lint, types and whitespace."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-12-22T05:47:06.905Z — VERIFY — ok

    By: CODER

    Note: Verified 6a24c17dc with 46 focused Calc tests, 10 Chrome scenarios, Vite build, scoped lint, types and whitespace.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-22T05:47:06.246Z, excerpt_hash=sha256:7548a6d00e7f9210fcdcbcd77d7f5ad39147c4f5b21255b5c0f1b86b715d9fbb

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612220537-0A0H4G/blueprint/resolved-snapshot.json
    - old_digest: 8cebdbc10bd030360c50885854cba15a449dfe90ecafbbadd8358b52aa66cfaa
    - current_digest: 8cebdbc10bd030360c50885854cba15a449dfe90ecafbbadd8358b52aa66cfaa
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202612220537-0A0H4G

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202612220537-0A0H4G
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
  Findings: "Chrome reproduced typing before a final break, Down jumping to end, Home scrolling the edit view, and a 17px committed two-line cell. Compared inputhdl.cxx and impedit2.cxx MoveCursor, CursorUp and CursorDown. Preserve a terminal paragraph with a non-text placeholder, handle in-cell line boundaries, and share optimal row measurement on single-cell adjustment without forcing manual heights. Two targeted AutoInput failures traced to Alt sizing preceding DataSelect. Accelerators.xcu DOWN_MOD2 and tabvwsh4.cxx TabKeyInput resolve the accelerator first. Updated the prior header check to assert disabled shortcut consumption and measure an explicitly enlarged row. Removed temporary Chrome config."
id_source: "generated"
---
## Summary

Audit Calc multiline cell edit caret placement and travel

Compare active in-cell edit pointer placement and arrow movement for multiline content with Calc and EditEngine.

## Scope

- In scope: Compare active in-cell edit pointer placement and arrow movement for multiline content with Calc and EditEngine.
- Out of scope: unrelated refactors not required for "Audit Calc multiline cell edit caret placement and travel".

## Plan

Audit pointer and keyboard caret placement in connected Calc editors with multiline text. Correct verified mismatches with upstream and exercise input, selection, commit and cancellation. Preserve existing commands, dialog and file behavior.

## Verify Steps

Trace Calc grid input and EditEngine, reproduce multiline behavior with focused browser checks, run targeted Calc tests, lint, types and whitespace.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-12-22T05:47:06.905Z — VERIFY — ok

By: CODER

Note: Verified 6a24c17dc with 46 focused Calc tests, 10 Chrome scenarios, Vite build, scoped lint, types and whitespace.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-22T05:47:06.246Z, excerpt_hash=sha256:7548a6d00e7f9210fcdcbcd77d7f5ad39147c4f5b21255b5c0f1b86b715d9fbb

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612220537-0A0H4G/blueprint/resolved-snapshot.json
- old_digest: 8cebdbc10bd030360c50885854cba15a449dfe90ecafbbadd8358b52aa66cfaa
- current_digest: 8cebdbc10bd030360c50885854cba15a449dfe90ecafbbadd8358b52aa66cfaa
- route_changed: no
- safe_command: agentplane blueprint snapshot 202612220537-0A0H4G

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202612220537-0A0H4G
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

Chrome reproduced typing before a final break, Down jumping to end, Home scrolling the edit view, and a 17px committed two-line cell. Compared inputhdl.cxx and impedit2.cxx MoveCursor, CursorUp and CursorDown. Preserve a terminal paragraph with a non-text placeholder, handle in-cell line boundaries, and share optimal row measurement on single-cell adjustment without forcing manual heights. Two targeted AutoInput failures traced to Alt sizing preceding DataSelect. Accelerators.xcu DOWN_MOD2 and tabvwsh4.cxx TabKeyInput resolve the accelerator first. Updated the prior header check to assert disabled shortcut consumption and measure an explicitly enlarged row. Removed temporary Chrome config.

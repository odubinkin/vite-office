---
id: "202612211328-4TZFVB"
title: "Audit Calc formula reference frame gestures"
result_summary: "Aligned the reference pane and pointer with native Calc while preserving input focus."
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
  updated_at: "2026-12-21T13:28:52.039Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-12-21T13:35:09.698Z"
  updated_by: "CODER"
  note: "Verified 26a2bb3be with 7 targeted unit and 8 Chrome tests, Vite build, typecheck, ESLint and whitespace checks."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-12-21T13:35:10.213Z"
  updated_by: "EVALUATOR"
  note: "Calc activates the reference pane without stealing focus."
  evaluated_sha: "26a2bb3be3540f25fe9c6e1bf73f2840fc7261f0"
  blueprint_digest: "0dc0b3ec9dbedbea7b5741dada6fa2fcafb6b5d1ce96d9eab43b0464e52b91c3"
  evidence_refs:
    - ".agentplane/tasks/202612211328-4TZFVB/README.md"
    - ".agentplane/tasks/202612211328-4TZFVB/quality/20261221-133510213-recovery-context/quality-report.json"
    - ".agentplane/tasks/202612211328-4TZFVB/quality/20261221-133510213-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202612211328-4TZFVB/quality/20261221-133510213-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202612211328-4TZFVB/blueprint/resolved-snapshot.json"
    - "apps/office/e2e/calc/xlsx-split-grid.spec.ts"
    - "apps/office/src/sc/browser/presentation/use-sc-range-finder.ts"
  findings:
    - "Moving the frame and crossing endpoints now pass in the four-pane fixture."
commit:
  hash: "26a2bb3be3540f25fe9c6e1bf73f2840fc7261f0"
  message: "🐛 4TZFVB code: activate Calc reference panes and retain the native hand cursor"
comments:
  -
    author: "CODER"
    body: "Start: inspect Calc range finder behavior."
  -
    author: "CODER"
    body: "Verified: Calc range finder split activation, native pointer and crossing gestures passed targeted checks."
events:
  -
    type: "status"
    at: "2026-12-21T13:28:52.400Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: inspect Calc range finder behavior."
  -
    type: "verify"
    at: "2026-12-21T13:35:09.698Z"
    author: "CODER"
    state: "ok"
    note: "Verified 26a2bb3be with 7 targeted unit and 8 Chrome tests, Vite build, typecheck, ESLint and whitespace checks."
  -
    type: "status"
    at: "2026-12-21T13:36:28.714Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: Calc range finder split activation, native pointer and crossing gestures passed targeted checks."
doc_version: 3
doc_updated_at: "2026-12-21T13:36:28.716Z"
doc_updated_by: "CODER"
description: "Check the connected Calc range finder against upstream pointer handling, frame resizing, movement, cancellation and release. Correct verified differences without adding commands or changing dialogs and file workflows."
sections:
  Summary: |-
    Audit Calc formula reference frame gestures

    Check the connected Calc range finder against upstream pointer handling, frame resizing, movement, cancellation and release. Correct verified differences without adding commands or changing dialogs and file workflows.
  Scope: |-
    - In scope: Check the connected Calc range finder against upstream pointer handling, frame resizing, movement, cancellation and release. Correct verified differences without adding commands or changing dialogs and file workflows.
    - Out of scope: unrelated refactors not required for "Audit Calc formula reference frame gestures".
  Plan: "Check formula reference frame hits, motion, resize and tracking termination against native Calc, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior."
  Verify Steps: "Trace native Calc range finder behavior. Run targeted Calc unit and browser checks. Run scoped lint, typecheck and whitespace validation."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-12-21T13:35:09.698Z — VERIFY — ok

    By: CODER

    Note: Verified 26a2bb3be with 7 targeted unit and 8 Chrome tests, Vite build, typecheck, ESLint and whitespace checks.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-21T13:35:08.967Z, excerpt_hash=sha256:3e6ffe2467fa5ed4c2cf163e0421f2ecdd99acd0d143df5529cfcdca6d490f04

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612211328-4TZFVB/blueprint/resolved-snapshot.json
    - old_digest: 0dc0b3ec9dbedbea7b5741dada6fa2fcafb6b5d1ce96d9eab43b0464e52b91c3
    - current_digest: 0dc0b3ec9dbedbea7b5741dada6fa2fcafb6b5d1ce96d9eab43b0464e52b91c3
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202612211328-4TZFVB

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202612211328-4TZFVB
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
  Findings: "ScGridWindow::HandleMouseButtonDown in gridwin.cxx sets mbActivatePart even for reference drags. RFMouseMove uses Hand (openHandCursor in vcl/osx/salframe.cxx) and orders crossed endpoints on tracking end. Chrome reproduced G12 staying in part 3 after moving G3:H4 in part 1. The regression checks activation on press, hand and crosshair, editor focus, reversal and Escape. Vite build, typecheck, changed-file ESLint, git diff --check, test:calc calc-range-finder.test.tsx inputhdl.rangefinder.test.ts (7 passed), Chrome calc/xlsx-split-grid and calc/formula-pointing (8 passed). Temporary Chrome config removed."
id_source: "generated"
---
## Summary

Audit Calc formula reference frame gestures

Check the connected Calc range finder against upstream pointer handling, frame resizing, movement, cancellation and release. Correct verified differences without adding commands or changing dialogs and file workflows.

## Scope

- In scope: Check the connected Calc range finder against upstream pointer handling, frame resizing, movement, cancellation and release. Correct verified differences without adding commands or changing dialogs and file workflows.
- Out of scope: unrelated refactors not required for "Audit Calc formula reference frame gestures".

## Plan

Check formula reference frame hits, motion, resize and tracking termination against native Calc, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior.

## Verify Steps

Trace native Calc range finder behavior. Run targeted Calc unit and browser checks. Run scoped lint, typecheck and whitespace validation.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-12-21T13:35:09.698Z — VERIFY — ok

By: CODER

Note: Verified 26a2bb3be with 7 targeted unit and 8 Chrome tests, Vite build, typecheck, ESLint and whitespace checks.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-21T13:35:08.967Z, excerpt_hash=sha256:3e6ffe2467fa5ed4c2cf163e0421f2ecdd99acd0d143df5529cfcdca6d490f04

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612211328-4TZFVB/blueprint/resolved-snapshot.json
- old_digest: 0dc0b3ec9dbedbea7b5741dada6fa2fcafb6b5d1ce96d9eab43b0464e52b91c3
- current_digest: 0dc0b3ec9dbedbea7b5741dada6fa2fcafb6b5d1ce96d9eab43b0464e52b91c3
- route_changed: no
- safe_command: agentplane blueprint snapshot 202612211328-4TZFVB

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202612211328-4TZFVB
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

ScGridWindow::HandleMouseButtonDown in gridwin.cxx sets mbActivatePart even for reference drags. RFMouseMove uses Hand (openHandCursor in vcl/osx/salframe.cxx) and orders crossed endpoints on tracking end. Chrome reproduced G12 staying in part 3 after moving G3:H4 in part 1. The regression checks activation on press, hand and crosshair, editor focus, reversal and Escape. Vite build, typecheck, changed-file ESLint, git diff --check, test:calc calc-range-finder.test.tsx inputhdl.rangefinder.test.ts (7 passed), Chrome calc/xlsx-split-grid and calc/formula-pointing (8 passed). Temporary Chrome config removed.

---
id: "202612220118-6FNEQZ"
title: "Audit Calc grid selection drag scrolling"
result_summary: "Aligned Calc drag selection repeat timing, reentry and release with VCL."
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
  updated_at: "2026-12-22T01:18:12.172Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-12-22T01:22:15.442Z"
  updated_by: "CODER"
  note: "Verified 5763674e2 with 33 targeted Calc tests, 6 Chrome workflows, build, scoped lint, typecheck and whitespace checks."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-12-22T01:22:15.938Z"
  updated_by: "EVALUATOR"
  note: "Calc drag selection now follows VCL timer ownership and release behavior."
  evaluated_sha: "5763674e20123312622044b31e73d110eed3564f"
  blueprint_digest: "b364da5d5aa993afb3d48b84d199706cab107bedd7829485521ce8076bbc8934"
  evidence_refs:
    - ".agentplane/tasks/202612220118-6FNEQZ/README.md"
    - ".agentplane/tasks/202612220118-6FNEQZ/quality/20261222-012215938-recovery-context/quality-report.json"
    - ".agentplane/tasks/202612220118-6FNEQZ/quality/20261222-012215938-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202612220118-6FNEQZ/quality/20261222-012215938-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202612220118-6FNEQZ/blueprint/resolved-snapshot.json"
    - "apps/office/src/sc/browser/presentation/calc-pointer-selection.test.tsx"
    - "apps/office/e2e/calc/cell-selection.spec.ts"
  findings:
    - "Before and after checks with frozen clocks verify latest coordinates, header timing, reentry and release."
commit:
  hash: "5763674e20123312622044b31e73d110eed3564f"
  message: "🐛 6FNEQZ code: throttle Calc outside selection moves and stop scrolling on release"
comments:
  -
    author: "CODER"
    body: "Start: inspect Calc grid selection drag scrolling, reentry and release."
  -
    author: "CODER"
    body: "Verified: 33 targeted Calc tests, 6 Chrome workflows, typecheck, build, scoped lint and whitespace passed."
events:
  -
    type: "status"
    at: "2026-12-22T01:18:12.530Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: inspect Calc grid selection drag scrolling, reentry and release."
  -
    type: "verify"
    at: "2026-12-22T01:22:15.442Z"
    author: "CODER"
    state: "ok"
    note: "Verified 5763674e2 with 33 targeted Calc tests, 6 Chrome workflows, build, scoped lint, typecheck and whitespace checks."
  -
    type: "status"
    at: "2026-12-22T01:23:23.122Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: 33 targeted Calc tests, 6 Chrome workflows, typecheck, build, scoped lint and whitespace passed."
doc_version: 3
doc_updated_at: "2026-12-22T01:23:23.123Z"
doc_updated_by: "CODER"
description: "Compare existing cell selection outside grid, stationary tracking, reentry and release with upstream Calc and VCL. Preserve dialogs and document workflows."
sections:
  Summary: |-
    Audit Calc grid selection drag scrolling

    Compare existing cell selection outside grid, stationary tracking, reentry and release with upstream Calc and VCL. Preserve dialogs and document workflows.
  Scope: |-
    - In scope: Compare existing cell selection outside grid, stationary tracking, reentry and release with upstream Calc and VCL. Preserve dialogs and document workflows.
    - Out of scope: unrelated refactors not required for "Audit Calc grid selection drag scrolling".
  Plan: "Check Calc grid selection drag scrolling, reentry and release against upstream, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior."
  Verify Steps: "Trace Calc ScViewFunctionSet and VCL SelectionEngine. Run targeted Calc cell selection unit tests and Chrome drag workflows. Run scoped lint, typecheck and whitespace validation."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-12-22T01:22:15.442Z — VERIFY — ok

    By: CODER

    Note: Verified 5763674e2 with 33 targeted Calc tests, 6 Chrome workflows, build, scoped lint, typecheck and whitespace checks.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-22T01:22:14.797Z, excerpt_hash=sha256:849ff8b3021a8106873d4dd74dc0e754fe50c0cfd04256ebf3c6af7f1ac9148f

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612220118-6FNEQZ/blueprint/resolved-snapshot.json
    - old_digest: b364da5d5aa993afb3d48b84d199706cab107bedd7829485521ce8076bbc8934
    - current_digest: b364da5d5aa993afb3d48b84d199706cab107bedd7829485521ce8076bbc8934
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202612220118-6FNEQZ

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202612220118-6FNEQZ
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
  Findings: "Compared VCL seleng.cxx SelMouseMove, ImpWatchDog and SelMouseButtonUp with Calc select.cxx, hdrcont.cxx and gridwin.cxx. Outside events previously advanced firstRow from 17 to 21 before the timer fired and Chrome scrollTop from 1 to 3 while paused. The latest position now waits for the existing deadline, reentry clears pending motion and release performs no extra scroll. In apps/office ran npm run test:calc -- calc-pointer-selection.test calc-formula-pointing.test calc-cell-selection.test calc-format-paintbrush.test --maxWorkers=1 (33 passed), scoped ESLint, npm run typecheck and vite build. Playwright cell-selection.spec header-gestures.spec -g 'drag scrolling|drags a header|extends and toggles|row and column selection' --workers=1 passed 6 Chrome cases with temporary config removed."
id_source: "generated"
---
## Summary

Audit Calc grid selection drag scrolling

Compare existing cell selection outside grid, stationary tracking, reentry and release with upstream Calc and VCL. Preserve dialogs and document workflows.

## Scope

- In scope: Compare existing cell selection outside grid, stationary tracking, reentry and release with upstream Calc and VCL. Preserve dialogs and document workflows.
- Out of scope: unrelated refactors not required for "Audit Calc grid selection drag scrolling".

## Plan

Check Calc grid selection drag scrolling, reentry and release against upstream, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior.

## Verify Steps

Trace Calc ScViewFunctionSet and VCL SelectionEngine. Run targeted Calc cell selection unit tests and Chrome drag workflows. Run scoped lint, typecheck and whitespace validation.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-12-22T01:22:15.442Z — VERIFY — ok

By: CODER

Note: Verified 5763674e2 with 33 targeted Calc tests, 6 Chrome workflows, build, scoped lint, typecheck and whitespace checks.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-22T01:22:14.797Z, excerpt_hash=sha256:849ff8b3021a8106873d4dd74dc0e754fe50c0cfd04256ebf3c6af7f1ac9148f

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612220118-6FNEQZ/blueprint/resolved-snapshot.json
- old_digest: b364da5d5aa993afb3d48b84d199706cab107bedd7829485521ce8076bbc8934
- current_digest: b364da5d5aa993afb3d48b84d199706cab107bedd7829485521ce8076bbc8934
- route_changed: no
- safe_command: agentplane blueprint snapshot 202612220118-6FNEQZ

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202612220118-6FNEQZ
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

Compared VCL seleng.cxx SelMouseMove, ImpWatchDog and SelMouseButtonUp with Calc select.cxx, hdrcont.cxx and gridwin.cxx. Outside events previously advanced firstRow from 17 to 21 before the timer fired and Chrome scrollTop from 1 to 3 while paused. The latest position now waits for the existing deadline, reentry clears pending motion and release performs no extra scroll. In apps/office ran npm run test:calc -- calc-pointer-selection.test calc-formula-pointing.test calc-cell-selection.test calc-format-paintbrush.test --maxWorkers=1 (33 passed), scoped ESLint, npm run typecheck and vite build. Playwright cell-selection.spec header-gestures.spec -g 'drag scrolling|drags a header|extends and toggles|row and column selection' --workers=1 passed 6 Chrome cases with temporary config removed.

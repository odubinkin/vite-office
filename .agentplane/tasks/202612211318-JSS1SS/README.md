---
id: "202612211318-JSS1SS"
title: "Audit Calc fill handle gestures and previews"
result_summary: "Aligned Calc fill preview and keyboard tracking with VCL"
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
  updated_at: "2026-12-21T13:18:39.355Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-12-21T13:26:57.163Z"
  updated_by: "CODER"
  note: "Verified 8894ff1db with 30 focused unit and 7 Chrome tests, build, typecheck, scoped lint and whitespace validation."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-12-21T13:26:57.643Z"
  updated_by: "EVALUATOR"
  note: "The fill handle responds to modifier changes and Return at a stationary pointer. Preview remains readable near the screen edge."
  evaluated_sha: "8894ff1db79f8177d35e3e4fa93498ebb5c4afea"
  blueprint_digest: "909679568b01c7574ce1034772a989ac8454d5857ae9117caace25cee67ac821"
  evidence_refs:
    - ".agentplane/tasks/202612211318-JSS1SS/README.md"
    - ".agentplane/tasks/202612211318-JSS1SS/quality/20261221-132657643-recovery-context/quality-report.json"
    - ".agentplane/tasks/202612211318-JSS1SS/quality/20261221-132657643-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202612211318-JSS1SS/quality/20261221-132657643-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202612211318-JSS1SS/blueprint/resolved-snapshot.json"
    - "apps/office/e2e/calc/auto-fill.spec.ts"
    - "apps/office/src/sc/browser/presentation/calc-auto-fill.test.tsx"
  findings:
    - "Retaining the last tracked coordinates aligns native modifier replay and keyboard completion without changing the fill algorithms."
commit:
  hash: "8894ff1db79f8177d35e3e4fa93498ebb5c4afea"
  message: "🐛 JSS1SS code: honor Calc fill modifiers, Return and screen bounds during tracking"
comments:
  -
    author: "CODER"
    body: "Start: inspect Calc fill handle behavior."
  -
    author: "CODER"
    body: "Verified: focused Calc autofill and tracking checks passed alongside build and static validation."
events:
  -
    type: "status"
    at: "2026-12-21T13:18:39.736Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: inspect Calc fill handle behavior."
  -
    type: "verify"
    at: "2026-12-21T13:26:57.163Z"
    author: "CODER"
    state: "ok"
    note: "Verified 8894ff1db with 30 focused unit and 7 Chrome tests, build, typecheck, scoped lint and whitespace validation."
  -
    type: "status"
    at: "2026-12-21T13:28:12.376Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: focused Calc autofill and tracking checks passed alongside build and static validation."
doc_version: 3
doc_updated_at: "2026-12-21T13:28:12.378Z"
doc_updated_by: "CODER"
description: "Compare the connected Calc autofill handle with native Calc. Check direction, preview, modifier tracking, cancellation and release. Fix verified discrepancies without adding UI commands."
sections:
  Summary: |-
    Audit Calc fill handle gestures and previews

    Compare the connected Calc autofill handle with native Calc. Check direction, preview, modifier tracking, cancellation and release. Fix verified discrepancies without adding UI commands.
  Scope: |-
    - In scope: Compare the connected Calc autofill handle with native Calc. Check direction, preview, modifier tracking, cancellation and release. Fix verified discrepancies without adding UI commands.
    - Out of scope: unrelated refactors not required for "Audit Calc fill handle gestures and previews".
  Plan: "Check fill handle direction, preview, modifiers, cancellation and release against native Calc, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior."
  Verify Steps: "Trace native Calc fill handle behavior. Run targeted Calc unit and browser checks. Run scoped lint, typecheck and whitespace validation."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-12-21T13:26:57.163Z — VERIFY — ok

    By: CODER

    Note: Verified 8894ff1db with 30 focused unit and 7 Chrome tests, build, typecheck, scoped lint and whitespace validation.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-21T13:26:56.533Z, excerpt_hash=sha256:00910016a2eddecac8751f79ab40c7911ef858bec2cd6af658153af3f69ab80a

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612211318-JSS1SS/blueprint/resolved-snapshot.json
    - old_digest: 909679568b01c7574ce1034772a989ac8454d5857ae9117caace25cee67ac821
    - current_digest: 909679568b01c7574ce1034772a989ac8454d5857ae9117caace25cee67ac821
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202612211318-JSS1SS

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202612211318-JSS1SS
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
  Findings: "Verified vcl/source/window/winproc.cxx ImplHandleSalKeyMod and Return tracking, sc/source/ui/view/gridwin.cxx Tracking and MouseButtonUp, select.cxx direction and shrink, tabview4.cxx quick help and vcl/source/app/help.cxx ImplSetHelpWindowPos. Chrome initially showed 5 instead of 2 on the stationary copy modifier, discarded Enter and clipped all but 4 percent of the tip at the screen edge. Confirmed fixed preview, pointer evasion, release, undo, cancellation, reverse, shrink and diagonal fill. Ran npm run test:calc -- calc-auto-fill.test.tsx calc-fill-series.test.tsx calc-fill-simple.test.tsx --maxWorkers=1 (30 passed), vite build and Playwright calc/auto-fill (7 passed using temporary Chrome config removed), npm run typecheck, scoped ESLint and git diff --cached --check."
id_source: "generated"
---
## Summary

Audit Calc fill handle gestures and previews

Compare the connected Calc autofill handle with native Calc. Check direction, preview, modifier tracking, cancellation and release. Fix verified discrepancies without adding UI commands.

## Scope

- In scope: Compare the connected Calc autofill handle with native Calc. Check direction, preview, modifier tracking, cancellation and release. Fix verified discrepancies without adding UI commands.
- Out of scope: unrelated refactors not required for "Audit Calc fill handle gestures and previews".

## Plan

Check fill handle direction, preview, modifiers, cancellation and release against native Calc, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior.

## Verify Steps

Trace native Calc fill handle behavior. Run targeted Calc unit and browser checks. Run scoped lint, typecheck and whitespace validation.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-12-21T13:26:57.163Z — VERIFY — ok

By: CODER

Note: Verified 8894ff1db with 30 focused unit and 7 Chrome tests, build, typecheck, scoped lint and whitespace validation.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-21T13:26:56.533Z, excerpt_hash=sha256:00910016a2eddecac8751f79ab40c7911ef858bec2cd6af658153af3f69ab80a

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612211318-JSS1SS/blueprint/resolved-snapshot.json
- old_digest: 909679568b01c7574ce1034772a989ac8454d5857ae9117caace25cee67ac821
- current_digest: 909679568b01c7574ce1034772a989ac8454d5857ae9117caace25cee67ac821
- route_changed: no
- safe_command: agentplane blueprint snapshot 202612211318-JSS1SS

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202612211318-JSS1SS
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

Verified vcl/source/window/winproc.cxx ImplHandleSalKeyMod and Return tracking, sc/source/ui/view/gridwin.cxx Tracking and MouseButtonUp, select.cxx direction and shrink, tabview4.cxx quick help and vcl/source/app/help.cxx ImplSetHelpWindowPos. Chrome initially showed 5 instead of 2 on the stationary copy modifier, discarded Enter and clipped all but 4 percent of the tip at the screen edge. Confirmed fixed preview, pointer evasion, release, undo, cancellation, reverse, shrink and diagonal fill. Ran npm run test:calc -- calc-auto-fill.test.tsx calc-fill-series.test.tsx calc-fill-simple.test.tsx --maxWorkers=1 (30 passed), vite build and Playwright calc/auto-fill (7 passed using temporary Chrome config removed), npm run typecheck, scoped ESLint and git diff --cached --check.

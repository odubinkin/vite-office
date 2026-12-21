---
id: "202612211200-33EM5Z"
title: "Restore Calc status indicator images and feedback"
result_summary: "Restored native Calc status images and modified state feedback."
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
  updated_at: "2026-12-21T12:00:31.345Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-12-21T12:02:48.575Z"
  updated_by: "CODER"
  note: "Verified 3049e5037 with 9 targeted unit checks and 5 Chrome checks, including cancellation of idle feedback, restored focus and stable geometry."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-12-21T12:02:49.056Z"
  updated_by: "EVALUATOR"
  note: "Both connected Calc indicators now use original assets and native state transitions."
  evaluated_sha: "3049e503704698ece75e1ab6ca00acd618a2ff75"
  blueprint_digest: "baeabc874891eb66f58215165ec1def99a6c1169ff3802f23fc857f9fa0c4eac"
  evidence_refs:
    - ".agentplane/tasks/202612211200-33EM5Z/README.md"
    - ".agentplane/tasks/202612211200-33EM5Z/quality/20261221-120249056-recovery-context/quality-report.json"
    - ".agentplane/tasks/202612211200-33EM5Z/quality/20261221-120249056-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202612211200-33EM5Z/quality/20261221-120249056-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202612211200-33EM5Z/blueprint/resolved-snapshot.json"
    - "apps/office/src/sc/browser/presentation/calc-status-bar.test.tsx"
    - "apps/office/e2e/calc/status-controls.spec.ts"
  findings:
    - "AutoCalculate shows its red image only while disabled. Undo briefly shows clean feedback and editing cancels it."
commit:
  hash: "3049e503704698ece75e1ab6ca00acd618a2ff75"
  message: "🐛 33EM5Z code: render native Calc calculation and document state indicators"
comments:
  -
    author: "CODER"
    body: "Start: inspect native status icons and feedback."
  -
    author: "CODER"
    body: "Verified: Calc calculation and document state indicators passed targeted unit and browser checks."
events:
  -
    type: "status"
    at: "2026-12-21T12:00:31.718Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: inspect native status icons and feedback."
  -
    type: "verify"
    at: "2026-12-21T12:02:48.575Z"
    author: "CODER"
    state: "ok"
    note: "Verified 3049e5037 with 9 targeted unit checks and 5 Chrome checks, including cancellation of idle feedback, restored focus and stable geometry."
  -
    type: "status"
    at: "2026-12-21T12:03:57.589Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: Calc calculation and document state indicators passed targeted unit and browser checks."
doc_version: 3
doc_updated_at: "2026-12-21T12:03:57.590Z"
doc_updated_by: "CODER"
description: "Compare connected automatic calculation and modified indicators with native Calc and SVX images, feedback and help. Preserve existing file workflow and command scope."
sections:
  Summary: |-
    Restore Calc status indicator images and feedback

    Compare connected automatic calculation and modified indicators with native Calc and SVX images, feedback and help. Preserve existing file workflow and command scope.
  Scope: |-
    - In scope: Compare connected automatic calculation and modified indicators with native Calc and SVX images, feedback and help. Preserve existing file workflow and command scope.
    - Out of scope: unrelated refactors not required for "Restore Calc status indicator images and feedback".
  Plan: "Check Calc automatic calculation and modified status indicators against native imagery and state transitions, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior."
  Verify Steps: "Trace SVX and Calc indicator handlers and assets. Run focused Calc status unit and browser checks. Run scoped lint, typecheck and whitespace validation."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-12-21T12:02:48.575Z — VERIFY — ok

    By: CODER

    Note: Verified 3049e5037 with 9 targeted unit checks and 5 Chrome checks, including cancellation of idle feedback, restored focus and stable geometry.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-21T12:02:47.999Z, excerpt_hash=sha256:828981d6491b6f232e1afd8f3cbf102183d837a09e25976c6574e80e64bf27d7

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612211200-33EM5Z/blueprint/resolved-snapshot.json
    - old_digest: baeabc874891eb66f58215165ec1def99a6c1169ff3802f23fc857f9fa0c4eac
    - current_digest: baeabc874891eb66f58215165ec1def99a6c1169ff3802f23fc857f9fa0c4eac
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202612211200-33EM5Z

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202612211200-33EM5Z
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
  Findings: "Scope: Calc automatic calculation and document modification status indicators. Evidence: sc/source/ui/app/acctrl.cxx and svx/source/stbctrls/modctrl.cxx in vendor/libreoffice-reference. All four SVGs compared byte-for-byte with upstream. Colibre supplies calculator_red because the dark variant omits it. Existing browser save behavior stays unchanged and hover help omits the unavailable save action. Result: 3049e5037 passed npm run test:calc -- calc-status-bar.test.tsx calc-recalculation.test.tsx --maxWorkers=2 (9 checks), npm run typecheck, scoped ESLint, Vite build and git diff --check. node_modules/.bin/playwright test --config apps/office/playwright.local.config.ts --reporter=list calc/status-controls calc/zoom-status --workers=2 passed five checks. Temporary Chrome override removed."
id_source: "generated"
---
## Summary

Restore Calc status indicator images and feedback

Compare connected automatic calculation and modified indicators with native Calc and SVX images, feedback and help. Preserve existing file workflow and command scope.

## Scope

- In scope: Compare connected automatic calculation and modified indicators with native Calc and SVX images, feedback and help. Preserve existing file workflow and command scope.
- Out of scope: unrelated refactors not required for "Restore Calc status indicator images and feedback".

## Plan

Check Calc automatic calculation and modified status indicators against native imagery and state transitions, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior.

## Verify Steps

Trace SVX and Calc indicator handlers and assets. Run focused Calc status unit and browser checks. Run scoped lint, typecheck and whitespace validation.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-12-21T12:02:48.575Z — VERIFY — ok

By: CODER

Note: Verified 3049e5037 with 9 targeted unit checks and 5 Chrome checks, including cancellation of idle feedback, restored focus and stable geometry.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-21T12:02:47.999Z, excerpt_hash=sha256:828981d6491b6f232e1afd8f3cbf102183d837a09e25976c6574e80e64bf27d7

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612211200-33EM5Z/blueprint/resolved-snapshot.json
- old_digest: baeabc874891eb66f58215165ec1def99a6c1169ff3802f23fc857f9fa0c4eac
- current_digest: baeabc874891eb66f58215165ec1def99a6c1169ff3802f23fc857f9fa0c4eac
- route_changed: no
- safe_command: agentplane blueprint snapshot 202612211200-33EM5Z

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202612211200-33EM5Z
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

Scope: Calc automatic calculation and document modification status indicators. Evidence: sc/source/ui/app/acctrl.cxx and svx/source/stbctrls/modctrl.cxx in vendor/libreoffice-reference. All four SVGs compared byte-for-byte with upstream. Colibre supplies calculator_red because the dark variant omits it. Existing browser save behavior stays unchanged and hover help omits the unavailable save action. Result: 3049e5037 passed npm run test:calc -- calc-status-bar.test.tsx calc-recalculation.test.tsx --maxWorkers=2 (9 checks), npm run typecheck, scoped ESLint, Vite build and git diff --check. node_modules/.bin/playwright test --config apps/office/playwright.local.config.ts --reporter=list calc/status-controls calc/zoom-status --workers=2 passed five checks. Temporary Chrome override removed.

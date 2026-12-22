---
id: "202612220950-5F6TGA"
title: "Align Calc replacement input and reference hit positions"
result_summary: "Aligned Calc replacement input with the first typed character."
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
  updated_at: "2026-12-22T09:50:18.689Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-12-22T09:53:45.447Z"
  updated_by: "CODER"
  note: "Verified 5f58427ea with 39 Calc tests, 20 Chrome scenarios, build, types, scoped lint and whitespace."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-12-22T09:53:45.944Z"
  updated_by: "EVALUATOR"
  note: "Calc direct input follows initial key alignment across formula pointing."
  evaluated_sha: "5f58427ea111aad881080cb239e370bf33224323"
  blueprint_digest: "016d41ef61049933a6b944d46361866575c52f017e3c826cc5cadfa9d0d63555"
  evidence_refs:
    - ".agentplane/tasks/202612220950-5F6TGA/README.md"
    - ".agentplane/tasks/202612220950-5F6TGA/quality/20261222-095345944-recovery-context/quality-report.json"
    - ".agentplane/tasks/202612220950-5F6TGA/quality/20261222-095345944-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202612220950-5F6TGA/quality/20261222-095345944-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202612220950-5F6TGA/blueprint/resolved-snapshot.json"
    - "apps/office/src/sc/source/ui/app/inputhdl.ts"
    - "apps/office/e2e/calc/alignment.spec.ts"
  findings:
    - "Both original double-click cases pass with unchanged expectations."
commit:
  hash: "5f58427ea111aad881080cb239e370bf33224323"
  message: "🐛 5F6TGA code: derive Calc replacement alignment from the initial keystroke"
comments:
  -
    author: "CODER"
    body: "Start: align existing editor with ScInputHandler::UpdateAdjust."
  -
    author: "CODER"
    body: "Verified: 39 targeted tests, 20 Chrome scenarios, build, typecheck, scoped lint and whitespace passed."
events:
  -
    type: "status"
    at: "2026-12-22T09:50:19.048Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: align existing editor with ScInputHandler::UpdateAdjust."
  -
    type: "verify"
    at: "2026-12-22T09:53:45.447Z"
    author: "CODER"
    state: "ok"
    note: "Verified 5f58427ea with 39 Calc tests, 20 Chrome scenarios, build, types, scoped lint and whitespace."
  -
    type: "status"
    at: "2026-12-22T09:55:44.090Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: 39 targeted tests, 20 Chrome scenarios, build, typecheck, scoped lint and whitespace passed."
doc_version: 3
doc_updated_at: "2026-12-22T09:55:44.091Z"
doc_updated_by: "CODER"
description: "Resolve the numeric-cell replacement alignment mismatch uncovered by DE7V57. Verify existing formula reference and editor selection gestures."
sections:
  Summary: |-
    Align Calc replacement input and reference hit positions

    Resolve the numeric-cell replacement alignment mismatch uncovered by DE7V57. Verify existing formula reference and editor selection gestures.
  Scope: |-
    - In scope: Resolve the numeric-cell replacement alignment mismatch uncovered by DE7V57. Verify existing formula reference and editor selection gestures.
    - Out of scope: unrelated refactors not required for "Align Calc replacement input and reference hit positions".
  Plan: "Correct initial standard alignment when typing over Calc cell contents. Retain alignment through reference pointing and check edit-mode transitions. Do not change explicit alignment, dialogs or file logic."
  Verify Steps: "Compare UpdateAdjust with browser input handling. Run targeted editor tests, formula pointing Chrome scenarios, scoped lint, types and whitespace."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-12-22T09:53:45.447Z — VERIFY — ok

    By: CODER

    Note: Verified 5f58427ea with 39 Calc tests, 20 Chrome scenarios, build, types, scoped lint and whitespace.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-22T09:53:44.787Z, excerpt_hash=sha256:ac3bd86f1a57fc876fea92bd7460cc237b9eccb2f931f47759d0f4f59088cc59

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612220950-5F6TGA/blueprint/resolved-snapshot.json
    - old_digest: 016d41ef61049933a6b944d46361866575c52f017e3c826cc5cadfa9d0d63555
    - current_digest: 016d41ef61049933a6b944d46361866575c52f017e3c826cc5cadfa9d0d63555
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202612220950-5F6TGA

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202612220950-5F6TGA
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
    ScInputHandler::UpdateAdjust uses the first typed character for a new standard cell. The numeric value in A1 previously forced replacement formulas to the right. Existing double-click tests selected the equals sign instead of B2 at both widths. The original test coordinates and assertions now pass.
    Command: cd apps/office && npm run test:calc -- formula-pointing.test tabview2-protection.test calc-input-modification.test inputhdl.test
    Result: pass. Evidence: 39 tests. Scope: input handler, initial alignment, reference selection and reset.
    Command: node_modules/.bin/playwright test --config apps/office/playwright.local.config.ts --workers=1 --reporter=list calc/formula-pointing.spec calc/alignment.spec -g 'formula-pointing|horizontal draft|replacement alignment|uneven drafts'
    Result: pass. Evidence: 19 passed plus a separate run of the new replacement alignment scenario (1 passed). Scope: Chrome draft placement, explicit alignment, reference pointing and viewport. Temporary configuration removed.
id_source: "generated"
---
## Summary

Align Calc replacement input and reference hit positions

Resolve the numeric-cell replacement alignment mismatch uncovered by DE7V57. Verify existing formula reference and editor selection gestures.

## Scope

- In scope: Resolve the numeric-cell replacement alignment mismatch uncovered by DE7V57. Verify existing formula reference and editor selection gestures.
- Out of scope: unrelated refactors not required for "Align Calc replacement input and reference hit positions".

## Plan

Correct initial standard alignment when typing over Calc cell contents. Retain alignment through reference pointing and check edit-mode transitions. Do not change explicit alignment, dialogs or file logic.

## Verify Steps

Compare UpdateAdjust with browser input handling. Run targeted editor tests, formula pointing Chrome scenarios, scoped lint, types and whitespace.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-12-22T09:53:45.447Z — VERIFY — ok

By: CODER

Note: Verified 5f58427ea with 39 Calc tests, 20 Chrome scenarios, build, types, scoped lint and whitespace.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-22T09:53:44.787Z, excerpt_hash=sha256:ac3bd86f1a57fc876fea92bd7460cc237b9eccb2f931f47759d0f4f59088cc59

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612220950-5F6TGA/blueprint/resolved-snapshot.json
- old_digest: 016d41ef61049933a6b944d46361866575c52f017e3c826cc5cadfa9d0d63555
- current_digest: 016d41ef61049933a6b944d46361866575c52f017e3c826cc5cadfa9d0d63555
- route_changed: no
- safe_command: agentplane blueprint snapshot 202612220950-5F6TGA

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202612220950-5F6TGA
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

ScInputHandler::UpdateAdjust uses the first typed character for a new standard cell. The numeric value in A1 previously forced replacement formulas to the right. Existing double-click tests selected the equals sign instead of B2 at both widths. The original test coordinates and assertions now pass.
Command: cd apps/office && npm run test:calc -- formula-pointing.test tabview2-protection.test calc-input-modification.test inputhdl.test
Result: pass. Evidence: 39 tests. Scope: input handler, initial alignment, reference selection and reset.
Command: node_modules/.bin/playwright test --config apps/office/playwright.local.config.ts --workers=1 --reporter=list calc/formula-pointing.spec calc/alignment.spec -g 'formula-pointing|horizontal draft|replacement alignment|uneven drafts'
Result: pass. Evidence: 19 passed plus a separate run of the new replacement alignment scenario (1 passed). Scope: Chrome draft placement, explicit alignment, reference pointing and viewport. Temporary configuration removed.

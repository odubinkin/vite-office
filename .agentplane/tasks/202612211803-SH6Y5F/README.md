---
id: "202612211803-SH6Y5F"
title: "Align Calc multiline formula bar interactions"
result_summary: "Aligned Calc input window drag, scrolling, focus and text wrapping."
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
  updated_at: "2026-12-21T18:03:22.162Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-12-21T18:09:55.408Z"
  updated_by: "CODER"
  note: "Verified 2ce3998e6 with 16 unit tests, 16 Chrome tests, typecheck, build, scoped lint and whitespace checks."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-12-21T18:09:55.897Z"
  updated_by: "EVALUATOR"
  note: "Calc input window sizing, activation and wrapping match traced native interactions."
  evaluated_sha: "2ce3998e641ac6dc681d2993161955a31f1459d1"
  blueprint_digest: "de76bf7fd583468fc45befaf26984b955f130396f9da92da0fe756676c35568f"
  evidence_refs:
    - ".agentplane/tasks/202612211803-SH6Y5F/README.md"
    - ".agentplane/tasks/202612211803-SH6Y5F/quality/20261221-180955897-recovery-context/quality-report.json"
    - ".agentplane/tasks/202612211803-SH6Y5F/quality/20261221-180955897-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202612211803-SH6Y5F/quality/20261221-180955897-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202612211803-SH6Y5F/blueprint/resolved-snapshot.json"
    - "apps/office/e2e/calc/formula-bar-resize.spec.ts"
    - "apps/office/src/sc/browser/presentation/calc-input-mode.test.tsx"
  findings:
    - "Chrome retained the backward selection through keyboard expansion and confirmed the 15 px threshold and one-line step."
commit:
  hash: "2ce3998e641ac6dc681d2993161955a31f1459d1"
  message: "🐛 SH6Y5F code: align Calc formula bar resize, focus and text wrapping"
comments:
  -
    author: "CODER"
    body: "Start: inspect Calc multiline formula bar sizing, focus and keyboard behavior."
  -
    author: "CODER"
    body: "Verified: Calc formula bar sizing, focus and wrapping passed targeted checks."
events:
  -
    type: "status"
    at: "2026-12-21T18:03:22.521Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: inspect Calc multiline formula bar sizing, focus and keyboard behavior."
  -
    type: "verify"
    at: "2026-12-21T18:09:55.408Z"
    author: "CODER"
    state: "ok"
    note: "Verified 2ce3998e6 with 16 unit tests, 16 Chrome tests, typecheck, build, scoped lint and whitespace checks."
  -
    type: "status"
    at: "2026-12-21T18:11:04.261Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: Calc formula bar sizing, focus and wrapping passed targeted checks."
doc_version: 3
doc_updated_at: "2026-12-21T18:11:04.262Z"
doc_updated_by: "CODER"
description: "Review connected Calc input line expansion, resize, keyboard, and focus behavior against upstream. Correct verified differences without adding commands."
sections:
  Summary: |-
    Align Calc multiline formula bar interactions

    Review connected Calc input line expansion, resize, keyboard, and focus behavior against upstream. Correct verified differences without adding commands.
  Scope: |-
    - In scope: Review connected Calc input line expansion, resize, keyboard, and focus behavior against upstream. Correct verified differences without adding commands.
    - Out of scope: unrelated refactors not required for "Align Calc multiline formula bar interactions".
  Plan: "Check Calc multiline formula bar sizing, focus and keyboard behavior against upstream, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior."
  Verify Steps: "Trace Calc ScInputWindow and ScTextWndGroup sizing and activation handlers. Run targeted Calc input line unit and browser tests. Run scoped lint, typecheck and whitespace validation."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-12-21T18:09:55.408Z — VERIFY — ok

    By: CODER

    Note: Verified 2ce3998e6 with 16 unit tests, 16 Chrome tests, typecheck, build, scoped lint and whitespace checks.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-21T18:09:54.749Z, excerpt_hash=sha256:fb0099b0777a739c37c5f6d7451ae7f36661b89266195188684a765639be8231

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612211803-SH6Y5F/blueprint/resolved-snapshot.json
    - old_digest: de76bf7fd583468fc45befaf26984b955f130396f9da92da0fe756676c35568f
    - current_digest: de76bf7fd583468fc45befaf26984b955f130396f9da92da0fe756676c35568f
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202612211803-SH6Y5F

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202612211803-SH6Y5F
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
  Findings: "Compared ScInputWindow::MouseMove and MouseButtonDown, ScInputBarGroup::NumLinesChanged, ScTextWndGroup::SetScrollPolicy and ScTextWnd::StartEditEngine in inputwin.cxx plus inputbar.ui and VCL SPIN_UP/DOWN. Chrome reproduced an early resize at 15 px, lost keyboard focus, and 507 px of horizontal overflow in the active line. Implemented the native step threshold and worksheet cap with a virtual pointer origin. Restored input focus, wrapping, vertical scrollbar policy, button symbols and tooltips. Ran npm run test:calc -- calc-input-mode.test.tsx calc-presenters.test.tsx calc-name-box.test.tsx --maxWorkers=1 (16 passed), npm run typecheck, vite build, scoped ESLint and git diff --check. Playwright calc/formula-bar calc/name-box calc/formula-pointing passed 16 tests including four new resize regressions. Removed local Chrome config."
id_source: "generated"
---
## Summary

Align Calc multiline formula bar interactions

Review connected Calc input line expansion, resize, keyboard, and focus behavior against upstream. Correct verified differences without adding commands.

## Scope

- In scope: Review connected Calc input line expansion, resize, keyboard, and focus behavior against upstream. Correct verified differences without adding commands.
- Out of scope: unrelated refactors not required for "Align Calc multiline formula bar interactions".

## Plan

Check Calc multiline formula bar sizing, focus and keyboard behavior against upstream, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior.

## Verify Steps

Trace Calc ScInputWindow and ScTextWndGroup sizing and activation handlers. Run targeted Calc input line unit and browser tests. Run scoped lint, typecheck and whitespace validation.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-12-21T18:09:55.408Z — VERIFY — ok

By: CODER

Note: Verified 2ce3998e6 with 16 unit tests, 16 Chrome tests, typecheck, build, scoped lint and whitespace checks.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-21T18:09:54.749Z, excerpt_hash=sha256:fb0099b0777a739c37c5f6d7451ae7f36661b89266195188684a765639be8231

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612211803-SH6Y5F/blueprint/resolved-snapshot.json
- old_digest: de76bf7fd583468fc45befaf26984b955f130396f9da92da0fe756676c35568f
- current_digest: de76bf7fd583468fc45befaf26984b955f130396f9da92da0fe756676c35568f
- route_changed: no
- safe_command: agentplane blueprint snapshot 202612211803-SH6Y5F

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202612211803-SH6Y5F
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

Compared ScInputWindow::MouseMove and MouseButtonDown, ScInputBarGroup::NumLinesChanged, ScTextWndGroup::SetScrollPolicy and ScTextWnd::StartEditEngine in inputwin.cxx plus inputbar.ui and VCL SPIN_UP/DOWN. Chrome reproduced an early resize at 15 px, lost keyboard focus, and 507 px of horizontal overflow in the active line. Implemented the native step threshold and worksheet cap with a virtual pointer origin. Restored input focus, wrapping, vertical scrollbar policy, button symbols and tooltips. Ran npm run test:calc -- calc-input-mode.test.tsx calc-presenters.test.tsx calc-name-box.test.tsx --maxWorkers=1 (16 passed), npm run typecheck, vite build, scoped ESLint and git diff --check. Playwright calc/formula-bar calc/name-box calc/formula-pointing passed 16 tests including four new resize regressions. Removed local Chrome config.

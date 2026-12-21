---
id: "202612212331-H4H088"
title: "Audit Calc search navigation and viewport alignment"
result_summary: "Aligned Calc AutoFilter search locks, checklist travel and return to grid."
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
  updated_at: "2026-12-21T23:32:04.322Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-12-21T23:38:52.395Z"
  updated_by: "CODER"
  note: "Verified beb15b645 with 20 AutoFilter tests and 2 Chrome scenarios including actual filtered rows, Escape and arrow movement after acceptance. Build, scoped lint, typecheck and whitespace passed."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-12-21T23:38:52.889Z"
  updated_by: "EVALUATOR"
  note: "Calc AutoFilter search locks, keyboard activation and return to grid verified."
  evaluated_sha: "beb15b6458ba761224135f8e62228717cd581461"
  blueprint_digest: "98015b91e028dca39a71e4a598ba54d19480b2c1a7244d5901c6d8025a564465"
  evidence_refs:
    - ".agentplane/tasks/202612212331-H4H088/README.md"
    - ".agentplane/tasks/202612212331-H4H088/quality/20261221-233852889-recovery-context/quality-report.json"
    - ".agentplane/tasks/202612212331-H4H088/quality/20261221-233852889-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202612212331-H4H088/quality/20261221-233852889-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202612212331-H4H088/blueprint/resolved-snapshot.json"
    - "apps/office/e2e/calc/autofilter-button.spec.ts"
    - "apps/office/src/sc/browser/presentation/calc-autofilter.test.tsx"
  findings:
    - "Checked applied worksheet state and immediate ArrowRight movement after submission."
commit:
  hash: "beb15b6458ba761224135f8e62228717cd581461"
  message: "🐛 H4H088 code: preserve Calc AutoFilter search locks and restore keyboard travel"
comments:
  -
    author: "CODER"
    body: "Start: inspect Calc search result navigation and visible grid alignment."
  -
    author: "CODER"
    body: "Verified: Verified 20 focused AutoFilter tests, two Chrome cases, typecheck, scoped lint and production build."
events:
  -
    type: "status"
    at: "2026-12-21T23:32:04.680Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: inspect Calc search result navigation and visible grid alignment."
  -
    type: "verify"
    at: "2026-12-21T23:38:52.395Z"
    author: "CODER"
    state: "ok"
    note: "Verified beb15b645 with 20 AutoFilter tests and 2 Chrome scenarios including actual filtered rows, Escape and arrow movement after acceptance. Build, scoped lint, typecheck and whitespace passed."
  -
    type: "status"
    at: "2026-12-21T23:40:03.289Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: Verified 20 focused AutoFilter tests, two Chrome cases, typecheck, scoped lint and production build."
doc_version: 3
doc_updated_at: "2026-12-21T23:40:03.290Z"
doc_updated_by: "CODER"
description: "Trace connected Calc search, repeat and selection behavior against upstream. Correct grid focus and viewport mismatches without changing dialog design or file commands."
sections:
  Summary: |-
    Audit Calc search navigation and viewport alignment

    Trace connected Calc search, repeat and selection behavior against upstream. Correct grid focus and viewport mismatches without changing dialog design or file commands.
  Scope: |-
    - In scope: Trace connected Calc search, repeat and selection behavior against upstream. Correct grid focus and viewport mismatches without changing dialog design or file commands.
    - Out of scope: unrelated refactors not required for "Audit Calc search navigation and viewport alignment".
  Plan: "Check Calc search result navigation and visible grid alignment against upstream, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior."
  Verify Steps: "Trace Calc search and repeat handlers and ScTabView alignment. Run targeted Calc search unit and browser checks. Run scoped lint, typecheck and whitespace validation."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-12-21T23:38:52.395Z — VERIFY — ok

    By: CODER

    Note: Verified beb15b645 with 20 AutoFilter tests and 2 Chrome scenarios including actual filtered rows, Escape and arrow movement after acceptance. Build, scoped lint, typecheck and whitespace passed.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-21T23:38:51.750Z, excerpt_hash=sha256:845f017a2f1e1140a0c4841fb50795adb0c8b576dfd1b9e633d9818bf0ca77f5

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612212331-H4H088/blueprint/resolved-snapshot.json
    - old_digest: 98015b91e028dca39a71e4a598ba54d19480b2c1a7244d5901c6d8025a564465
    - current_digest: 98015b91e028dca39a71e4a598ba54d19480b2c1a7244d5901c6d8025a564465
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202612212331-H4H088

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202612212331-H4H088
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
  Findings: "General Find and SearchDialog appear in generated Calc metadata only. No general search commands were added. For connected AutoFilter searches traced sc/source/ui/cctrl/checklistmenu.cxx SearchEditTimeoutHdl, LockCheckedHdl, UpdateVisibleMembers, KeyInputHdl and sc/source/ui/view/gridwin.cxx AutoFilterPopupEndAction. Reproduced failed ArrowDown focus travel, enabled All on empty search and missing grid focus on Escape and apply. Fixed marked and unlocked result retention, keyboard travel, checkbox activation, locked dates and focus restoration. npm run test:calc -- calc-autofilter.test --maxWorkers=1 passed 20 cases, Vite build and Playwright calc/autofilter-button.spec passed both scenarios with temporary Chrome configuration removed. Scoped ESLint, Prettier, npm run typecheck and git diff --cached --check passed."
id_source: "generated"
---
## Summary

Audit Calc search navigation and viewport alignment

Trace connected Calc search, repeat and selection behavior against upstream. Correct grid focus and viewport mismatches without changing dialog design or file commands.

## Scope

- In scope: Trace connected Calc search, repeat and selection behavior against upstream. Correct grid focus and viewport mismatches without changing dialog design or file commands.
- Out of scope: unrelated refactors not required for "Audit Calc search navigation and viewport alignment".

## Plan

Check Calc search result navigation and visible grid alignment against upstream, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior.

## Verify Steps

Trace Calc search and repeat handlers and ScTabView alignment. Run targeted Calc search unit and browser checks. Run scoped lint, typecheck and whitespace validation.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-12-21T23:38:52.395Z — VERIFY — ok

By: CODER

Note: Verified beb15b645 with 20 AutoFilter tests and 2 Chrome scenarios including actual filtered rows, Escape and arrow movement after acceptance. Build, scoped lint, typecheck and whitespace passed.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-21T23:38:51.750Z, excerpt_hash=sha256:845f017a2f1e1140a0c4841fb50795adb0c8b576dfd1b9e633d9818bf0ca77f5

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612212331-H4H088/blueprint/resolved-snapshot.json
- old_digest: 98015b91e028dca39a71e4a598ba54d19480b2c1a7244d5901c6d8025a564465
- current_digest: 98015b91e028dca39a71e4a598ba54d19480b2c1a7244d5901c6d8025a564465
- route_changed: no
- safe_command: agentplane blueprint snapshot 202612212331-H4H088

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202612212331-H4H088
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

General Find and SearchDialog appear in generated Calc metadata only. No general search commands were added. For connected AutoFilter searches traced sc/source/ui/cctrl/checklistmenu.cxx SearchEditTimeoutHdl, LockCheckedHdl, UpdateVisibleMembers, KeyInputHdl and sc/source/ui/view/gridwin.cxx AutoFilterPopupEndAction. Reproduced failed ArrowDown focus travel, enabled All on empty search and missing grid focus on Escape and apply. Fixed marked and unlocked result retention, keyboard travel, checkbox activation, locked dates and focus restoration. npm run test:calc -- calc-autofilter.test --maxWorkers=1 passed 20 cases, Vite build and Playwright calc/autofilter-button.spec passed both scenarios with temporary Chrome configuration removed. Scoped ESLint, Prettier, npm run typecheck and git diff --cached --check passed.

---
id: "202612291058-N7MTV1"
title: "Align Calc frozen pane drag transitions with upstream"
result_summary: "Match Calc frozen pane transitions during reference and page break drags"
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
  updated_at: "2026-12-29T10:59:05.198Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-12-29T11:02:25.450Z"
  updated_by: "CODER"
  note: "Passed 47 targeted Calc tests across 7 files, scoped ESLint, Prettier and git diff --check."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-12-29T11:02:26.219Z"
  updated_by: "EVALUATOR"
  note: "Match Calc frozen pane transitions during reference and page break drags"
  evaluated_sha: "c4c8d420950d358bc34c55ce2a23a22935ed15c4"
  blueprint_digest: "4dfc1d6147001f0d77e9ded2f2c15ff747877feecfbc465014dfd02b7f3431c9"
  evidence_refs:
    - ".agentplane/tasks/202612291058-N7MTV1/README.md"
    - ".agentplane/tasks/202612291058-N7MTV1/quality/20261229-110226219-recovery-context/quality-report.json"
    - ".agentplane/tasks/202612291058-N7MTV1/quality/20261229-110226219-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202612291058-N7MTV1/quality/20261229-110226219-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202612291058-N7MTV1/blueprint/resolved-snapshot.json"
    - "c4c8d420950d358bc34c55ce2a23a22935ed15c4"
  findings:
    - "Passed 47 targeted Calc tests across 7 files, scoped ESLint, Prettier and git diff --check."
commit:
  hash: "c4c8d420950d358bc34c55ce2a23a22935ed15c4"
  message: "🐛 N7MTV1 code: Match Calc frozen pane transitions during reference and page break drags"
comments:
  -
    author: "CODER"
    body: "Start: Reproduce and correct frozen pane tracking in existing Calc drags."
  -
    author: "CODER"
    body: "Verified: Passed 47 targeted Calc tests across 7 files, scoped ESLint, Prettier and git diff --check."
events:
  -
    type: "status"
    at: "2026-12-29T10:59:05.764Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Reproduce and correct frozen pane tracking in existing Calc drags."
  -
    type: "verify"
    at: "2026-12-29T11:02:25.450Z"
    author: "CODER"
    state: "ok"
    note: "Passed 47 targeted Calc tests across 7 files, scoped ESLint, Prettier and git diff --check."
  -
    type: "status"
    at: "2026-12-29T11:03:17.615Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: Passed 47 targeted Calc tests across 7 files, scoped ESLint, Prettier and git diff --check."
doc_version: 3
doc_updated_at: "2026-12-29T11:03:17.617Z"
doc_updated_by: "CODER"
description: "Audit and correct existing Calc reference and grid drag tracking across frozen pane boundaries, including pointer release."
sections:
  Summary: |-
    Align Calc frozen pane drag transitions with upstream

    Audit and correct existing Calc reference and grid drag tracking across frozen pane boundaries, including pointer release.
  Scope: |-
    - In scope: Audit and correct existing Calc reference and grid drag tracking across frozen pane boundaries, including pointer release.
    - Out of scope: unrelated refactors not required for "Align Calc frozen pane drag transitions with upstream".
  Plan: "Compare frozen pane transitions to pinned Calc, reproduce discrepancies in mounted tests, fix existing pointer tracking, run targeted checks and close."
  Verify Steps: |-
    1. Compare pointer transitions with pinned Calc grid source.
    2. Run targeted Calc drag and pane tests including a frozen boundary regression.
    3. Check changed code with ESLint, Prettier and git diff --check.
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-12-29T11:02:25.450Z — VERIFY — ok

    By: CODER

    Note: Passed 47 targeted Calc tests across 7 files, scoped ESLint, Prettier and git diff --check.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-29T11:02:24.559Z, excerpt_hash=sha256:8ce357d7b6af57681d1a1d2243d6424a45d8199eb7e112f2b93d6d9d8da00ee9

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612291058-N7MTV1/blueprint/resolved-snapshot.json
    - old_digest: 4dfc1d6147001f0d77e9ded2f2c15ff747877feecfbc465014dfd02b7f3431c9
    - current_digest: 4dfc1d6147001f0d77e9ded2f2c15ff747877feecfbc465014dfd02b7f3431c9
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202612291058-N7MTV1

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202612291058-N7MTV1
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
    Command: cd apps/office && npm run test:calc -- calc-range-finder.test calc-page-break-drag.test calc-pointer-selection.test calc-pane-commands.test calc-formula-pointing.test inputhdl.rangefinder.test calc-auto-fill.test --maxWorkers=1 --testTimeout=120000
    Command: git diff --check && node_modules/.bin/eslint apps/office/src/sc/browser/presentation/calc-grid-pointer.ts apps/office/src/sc/browser/presentation/calc-range-finder.test.tsx apps/office/src/sc/browser/presentation/calc-page-break-drag.test.tsx --max-warnings 0 && node_modules/.bin/prettier --check apps/office/src/sc/browser/presentation/calc-grid-pointer.ts apps/office/src/sc/browser/presentation/calc-range-finder.test.tsx apps/office/src/sc/browser/presentation/calc-page-break-drag.test.tsx
    Result: pass
    Evidence: Pinned gridwin.cxx RFMouseMove and gridwin2.cxx PagebreakMove scroll and sample the receiving window. Both activation checks use the same original window, vertical last. tabview3.cxx ActivatePart transfers tracking and tabview.cxx ScrollY preserves frozen rows. Before the fix both mirrored and ordinary diagonal tests reported pane 3 instead of 2. Afterward each visits pane 2 then 3 and preserves the formula target on release. The page break test checks scrolling starts on the next tick.
    Scope: Existing Calc reference and page break dragging across frozen boundaries.
id_source: "generated"
---
## Summary

Align Calc frozen pane drag transitions with upstream

Audit and correct existing Calc reference and grid drag tracking across frozen pane boundaries, including pointer release.

## Scope

- In scope: Audit and correct existing Calc reference and grid drag tracking across frozen pane boundaries, including pointer release.
- Out of scope: unrelated refactors not required for "Align Calc frozen pane drag transitions with upstream".

## Plan

Compare frozen pane transitions to pinned Calc, reproduce discrepancies in mounted tests, fix existing pointer tracking, run targeted checks and close.

## Verify Steps

1. Compare pointer transitions with pinned Calc grid source.
2. Run targeted Calc drag and pane tests including a frozen boundary regression.
3. Check changed code with ESLint, Prettier and git diff --check.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-12-29T11:02:25.450Z — VERIFY — ok

By: CODER

Note: Passed 47 targeted Calc tests across 7 files, scoped ESLint, Prettier and git diff --check.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-29T11:02:24.559Z, excerpt_hash=sha256:8ce357d7b6af57681d1a1d2243d6424a45d8199eb7e112f2b93d6d9d8da00ee9

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612291058-N7MTV1/blueprint/resolved-snapshot.json
- old_digest: 4dfc1d6147001f0d77e9ded2f2c15ff747877feecfbc465014dfd02b7f3431c9
- current_digest: 4dfc1d6147001f0d77e9ded2f2c15ff747877feecfbc465014dfd02b7f3431c9
- route_changed: no
- safe_command: agentplane blueprint snapshot 202612291058-N7MTV1

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202612291058-N7MTV1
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

Command: cd apps/office && npm run test:calc -- calc-range-finder.test calc-page-break-drag.test calc-pointer-selection.test calc-pane-commands.test calc-formula-pointing.test inputhdl.rangefinder.test calc-auto-fill.test --maxWorkers=1 --testTimeout=120000
Command: git diff --check && node_modules/.bin/eslint apps/office/src/sc/browser/presentation/calc-grid-pointer.ts apps/office/src/sc/browser/presentation/calc-range-finder.test.tsx apps/office/src/sc/browser/presentation/calc-page-break-drag.test.tsx --max-warnings 0 && node_modules/.bin/prettier --check apps/office/src/sc/browser/presentation/calc-grid-pointer.ts apps/office/src/sc/browser/presentation/calc-range-finder.test.tsx apps/office/src/sc/browser/presentation/calc-page-break-drag.test.tsx
Result: pass
Evidence: Pinned gridwin.cxx RFMouseMove and gridwin2.cxx PagebreakMove scroll and sample the receiving window. Both activation checks use the same original window, vertical last. tabview3.cxx ActivatePart transfers tracking and tabview.cxx ScrollY preserves frozen rows. Before the fix both mirrored and ordinary diagonal tests reported pane 3 instead of 2. Afterward each visits pane 2 then 3 and preserves the formula target on release. The page break test checks scrolling starts on the next tick.
Scope: Existing Calc reference and page break dragging across frozen boundaries.

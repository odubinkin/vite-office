---
id: "202612291030-VWQHMB"
title: "Check Calc keyboard travel across hidden and merged cells"
result_summary: "Skip redundant Calc protection checks across shared default columns"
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
  updated_at: "2026-12-29T10:31:09.414Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-12-29T10:38:39.928Z"
  updated_by: "CODER"
  note: "Passed 66 targeted Calc tests across 6 files, scoped ESLint, Prettier and git diff --check."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-12-29T10:38:42.089Z"
  updated_by: "EVALUATOR"
  note: "Skip redundant Calc protection checks across shared default columns"
  evaluated_sha: "0591ee459425aed04d78f715590a44ca0526be12"
  blueprint_digest: "54c086865e080fda7e9cdca78c31054b951e0afe384015fd5254cff178874956"
  evidence_refs:
    - ".agentplane/tasks/202612291030-VWQHMB/README.md"
    - ".agentplane/tasks/202612291030-VWQHMB/quality/20261229-103842089-recovery-context/quality-report.json"
    - ".agentplane/tasks/202612291030-VWQHMB/quality/20261229-103842089-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202612291030-VWQHMB/quality/20261229-103842089-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202612291030-VWQHMB/blueprint/resolved-snapshot.json"
    - "0591ee459425aed04d78f715590a44ca0526be12"
  findings:
    - "Passed 66 targeted Calc tests across 6 files, scoped ESLint, Prettier and git diff --check."
commit:
  hash: "0591ee459425aed04d78f715590a44ca0526be12"
  message: "🐛 VWQHMB code: Skip redundant Calc protection checks across shared default columns"
comments:
  -
    author: "CODER"
    body: "Start: trace Calc table command selection boundaries using pinned sources and targeted regressions."
  -
    author: "CODER"
    body: "Verified: Passed 66 targeted Calc tests across 6 files, scoped ESLint, Prettier and git diff --check."
events:
  -
    type: "status"
    at: "2026-12-29T10:31:10.406Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: trace Calc table command selection boundaries using pinned sources and targeted regressions."
  -
    type: "verify"
    at: "2026-12-29T10:38:39.928Z"
    author: "CODER"
    state: "ok"
    note: "Passed 66 targeted Calc tests across 6 files, scoped ESLint, Prettier and git diff --check."
  -
    type: "status"
    at: "2026-12-29T10:41:51.699Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: Passed 66 targeted Calc tests across 6 files, scoped ESLint, Prettier and git diff --check."
doc_version: 3
doc_updated_at: "2026-12-29T10:41:51.701Z"
doc_updated_by: "CODER"
description: "Compare connected Calc cursor and selection movement with pinned upstream on hidden and merged grid edges. Correct verified discrepancies and cover them with focused tests."
sections:
  Summary: |-
    Check Calc keyboard travel across hidden and merged cells

    Compare connected Calc cursor and selection movement with pinned upstream on hidden and merged grid edges. Correct verified discrepancies and cover them with focused tests.
  Scope: |-
    - In scope: Compare connected Calc cursor and selection movement with pinned upstream on hidden and merged grid edges. Correct verified discrepancies and cover them with focused tests.
    - Out of scope: unrelated refactors not required for "Check Calc keyboard travel across hidden and merged cells".
  Plan: "Trace keyboard navigation through Calc commands, reproduce hidden or merged cell discrepancies, correct affected range handling and add targeted regression coverage."
  Verify Steps: "Compare against pinned Calc selection handling. Run targeted Calc regression tests for cursor and selection travel, scoped ESLint, Prettier and git diff --check."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-12-29T10:38:39.928Z — VERIFY — ok

    By: CODER

    Note: Passed 66 targeted Calc tests across 6 files, scoped ESLint, Prettier and git diff --check.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-29T10:38:35.886Z, excerpt_hash=sha256:602c23859f6ba8fb8489b45c1fb668a3c60a9f2ef5e59a33e168c9ad61b51a82

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612291030-VWQHMB/blueprint/resolved-snapshot.json
    - old_digest: 54c086865e080fda7e9cdca78c31054b951e0afe384015fd5254cff178874956
    - current_digest: 54c086865e080fda7e9cdca78c31054b951e0afe384015fd5254cff178874956
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202612291030-VWQHMB

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202612291030-VWQHMB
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
    Command: cd apps/office && npm run test:calc -- tabview2-protection.test tabview3.test reference-input.test calc-cursor-commands.test calc-page-cursor.test table1.cursor.test --maxWorkers=1 --testTimeout=120000
    Command: git diff --check && node_modules/.bin/eslint apps/office/src/sc/source/ui/view/tabview2.ts apps/office/src/sc/source/ui/view/tabview2-protection.test.ts --max-warnings 0 && node_modules/.bin/prettier --check apps/office/src/sc/source/ui/view/tabview2.ts apps/office/src/sc/source/ui/view/tabview2-protection.test.ts
    Result: pass
    Evidence: Pinned tabview2.cxx SkipCursorHorizontal reverses at the search edge and notes shared attributes of unallocated columns. moveCursorByProtRule skips hidden intervals and stops at disallowed visible cells. Before the fix a right arrow from E2 triggered 29663 attribute checks with two hidden ranges. The test now bounds this below 20 without allocating new columns. Controller navigation verifies reverse travel and Shift extension and contraction from F2 to the sheet edge with a fixed anchor.
    Scope: Calc protected horizontal travel and selection. No change to the expected cursor addresses. Tests also exercise merged and hidden cells, reference input and viewport navigation.
id_source: "generated"
---
## Summary

Check Calc keyboard travel across hidden and merged cells

Compare connected Calc cursor and selection movement with pinned upstream on hidden and merged grid edges. Correct verified discrepancies and cover them with focused tests.

## Scope

- In scope: Compare connected Calc cursor and selection movement with pinned upstream on hidden and merged grid edges. Correct verified discrepancies and cover them with focused tests.
- Out of scope: unrelated refactors not required for "Check Calc keyboard travel across hidden and merged cells".

## Plan

Trace keyboard navigation through Calc commands, reproduce hidden or merged cell discrepancies, correct affected range handling and add targeted regression coverage.

## Verify Steps

Compare against pinned Calc selection handling. Run targeted Calc regression tests for cursor and selection travel, scoped ESLint, Prettier and git diff --check.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-12-29T10:38:39.928Z — VERIFY — ok

By: CODER

Note: Passed 66 targeted Calc tests across 6 files, scoped ESLint, Prettier and git diff --check.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-29T10:38:35.886Z, excerpt_hash=sha256:602c23859f6ba8fb8489b45c1fb668a3c60a9f2ef5e59a33e168c9ad61b51a82

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612291030-VWQHMB/blueprint/resolved-snapshot.json
- old_digest: 54c086865e080fda7e9cdca78c31054b951e0afe384015fd5254cff178874956
- current_digest: 54c086865e080fda7e9cdca78c31054b951e0afe384015fd5254cff178874956
- route_changed: no
- safe_command: agentplane blueprint snapshot 202612291030-VWQHMB

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202612291030-VWQHMB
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

Command: cd apps/office && npm run test:calc -- tabview2-protection.test tabview3.test reference-input.test calc-cursor-commands.test calc-page-cursor.test table1.cursor.test --maxWorkers=1 --testTimeout=120000
Command: git diff --check && node_modules/.bin/eslint apps/office/src/sc/source/ui/view/tabview2.ts apps/office/src/sc/source/ui/view/tabview2-protection.test.ts --max-warnings 0 && node_modules/.bin/prettier --check apps/office/src/sc/source/ui/view/tabview2.ts apps/office/src/sc/source/ui/view/tabview2-protection.test.ts
Result: pass
Evidence: Pinned tabview2.cxx SkipCursorHorizontal reverses at the search edge and notes shared attributes of unallocated columns. moveCursorByProtRule skips hidden intervals and stops at disallowed visible cells. Before the fix a right arrow from E2 triggered 29663 attribute checks with two hidden ranges. The test now bounds this below 20 without allocating new columns. Controller navigation verifies reverse travel and Shift extension and contraction from F2 to the sheet edge with a fixed anchor.
Scope: Calc protected horizontal travel and selection. No change to the expected cursor addresses. Tests also exercise merged and hidden cells, reference input and viewport navigation.

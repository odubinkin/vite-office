---
id: "202612210943-3FMHVW"
title: "Match Calc drag hit testing to the worksheet body"
result_summary: "Aligned Calc drag scrolling at the worksheet edges including hidden headers and mirrored sheets."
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
  updated_at: "2026-12-21T09:43:13.299Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-12-21T09:47:21.411Z"
  updated_by: "CODER"
  note: "Verified 6f7a93bab with 32 targeted Calc drag and selection tests, office types, scoped lint and diff whitespace."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-12-21T09:47:21.979Z"
  updated_by: "EVALUATOR"
  note: "Connected Calc drag paths now measure distances from worksheet edges."
  evaluated_sha: "6f7a93baba4eaa518b76e0afb6d58cbb150f7660"
  blueprint_digest: "66e5776dab84078695cb5889e61507a7dbaacd670fadf5c7ae58a9989cfde1f9"
  evidence_refs:
    - ".agentplane/tasks/202612210943-3FMHVW/README.md"
    - ".agentplane/tasks/202612210943-3FMHVW/quality/20261221-094721979-recovery-context/quality-report.json"
    - ".agentplane/tasks/202612210943-3FMHVW/quality/20261221-094721979-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202612210943-3FMHVW/quality/20261221-094721979-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202612210943-3FMHVW/blueprint/resolved-snapshot.json"
    - "apps/office/src/sc/browser/presentation/calc-auto-fill.test.tsx"
    - "apps/office/src/sc/browser/presentation/calc-block-drag.test.tsx"
  findings:
    - "Confirmed failing return gestures and corrected body-relative selection, AutoFill and drop scroll boundaries."
commit:
  hash: "6f7a93baba4eaa518b76e0afb6d58cbb150f7660"
  message: "🐛 3FMHVW code: align Calc drag scrolling with worksheet body edges"
comments:
  -
    author: "CODER"
    body: "Start: trace native and browser grid coordinate handling and verify worksheet boundaries."
  -
    author: "CODER"
    body: "Verified: Calc drag geometry follows the worksheet body in 32 focused tests with scoped static checks."
events:
  -
    type: "status"
    at: "2026-12-21T09:43:13.664Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: trace native and browser grid coordinate handling and verify worksheet boundaries."
  -
    type: "verify"
    at: "2026-12-21T09:47:21.411Z"
    author: "CODER"
    state: "ok"
    note: "Verified 6f7a93bab with 32 targeted Calc drag and selection tests, office types, scoped lint and diff whitespace."
  -
    type: "status"
    at: "2026-12-21T09:48:37.110Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: Calc drag geometry follows the worksheet body in 32 focused tests with scoped static checks."
doc_version: 3
doc_updated_at: "2026-12-21T09:48:37.113Z"
doc_updated_by: "CODER"
description: "Audit cell selection, AutoFill and connected grid drag edge handling against native sheet coordinates including headers and RTL, fix proven differences and test existing paths."
sections:
  Summary: |-
    Match Calc drag hit testing to the worksheet body

    Audit cell selection, AutoFill and connected grid drag edge handling against native sheet coordinates including headers and RTL, fix proven differences and test existing paths.
  Scope: |-
    - In scope: Audit cell selection, AutoFill and connected grid drag edge handling against native sheet coordinates including headers and RTL, fix proven differences and test existing paths.
    - Out of scope: unrelated refactors not required for "Match Calc drag hit testing to the worksheet body".
  Plan: "Compare native selection, fill and drag edges to worksheet body geometry. Correct connected paths and test leading edges, hidden headers and RTL."
  Verify Steps: "Inspect native Calc pointer sources. Run focused grid drag, pointer and autofill tests, scoped ESLint, office types and git diff --check."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-12-21T09:47:21.411Z — VERIFY — ok

    By: CODER

    Note: Verified 6f7a93bab with 32 targeted Calc drag and selection tests, office types, scoped lint and diff whitespace.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-21T09:47:20.743Z, excerpt_hash=sha256:69b88f9288f5e8f998a03d646cc4dc17e4ce46283a086114319c10d406876d22

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612210943-3FMHVW/blueprint/resolved-snapshot.json
    - old_digest: 66e5776dab84078695cb5889e61507a7dbaacd670fadf5c7ae58a9989cfde1f9
    - current_digest: 66e5776dab84078695cb5889e61507a7dbaacd670fadf5c7ae58a9989cfde1f9
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202612210943-3FMHVW

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202612210943-3FMHVW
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
    Scope covers existing Calc grid selection, AutoFill, range finder, page break and block drag hit testing. Native sources under vendor/libreoffice-reference/sc/source/ui/view include select.cxx SetCursorAtPoint, gridwin.cxx DropScroll and RFMouseMove, and gridwin2.cxx PagebreakMove. Header windows lie outside the worksheet. DropScroll uses a 20 pixel band. Selection treats zero as minus one.
    Command in apps/office before correction: npm run test:calc -- calc-block-drag.test.tsx calc-auto-fill.test.tsx -t 'scrolls.*back' --maxWorkers=2
    Result: fail. Evidence: both return drags left firstRow at 1.
    Command in apps/office after correction: npm run test:calc -- calc-block-drag.test.tsx calc-auto-fill.test.tsx calc-pointer-selection.test.tsx calc-range-finder.test.tsx calc-page-break-drag.test.tsx --maxWorkers=2
    Result: pass. Evidence: 32 tests in 5 files including AutoFill with RTL and hidden headers and block drag sensitivity at 19 and 20 pixels.
    Command in apps/office: ../../node_modules/.bin/eslint $(git diff --name-only --relative) --max-warnings 0
    Command in apps/office: npm run typecheck
    Command from root: git diff --check
    Result: pass. Evidence: no diagnostics. Tests use mounted Calc with deterministic viewport dimensions. Physical device and split pane combinations remain outside this verification.
id_source: "generated"
---
## Summary

Match Calc drag hit testing to the worksheet body

Audit cell selection, AutoFill and connected grid drag edge handling against native sheet coordinates including headers and RTL, fix proven differences and test existing paths.

## Scope

- In scope: Audit cell selection, AutoFill and connected grid drag edge handling against native sheet coordinates including headers and RTL, fix proven differences and test existing paths.
- Out of scope: unrelated refactors not required for "Match Calc drag hit testing to the worksheet body".

## Plan

Compare native selection, fill and drag edges to worksheet body geometry. Correct connected paths and test leading edges, hidden headers and RTL.

## Verify Steps

Inspect native Calc pointer sources. Run focused grid drag, pointer and autofill tests, scoped ESLint, office types and git diff --check.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-12-21T09:47:21.411Z — VERIFY — ok

By: CODER

Note: Verified 6f7a93bab with 32 targeted Calc drag and selection tests, office types, scoped lint and diff whitespace.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-21T09:47:20.743Z, excerpt_hash=sha256:69b88f9288f5e8f998a03d646cc4dc17e4ce46283a086114319c10d406876d22

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612210943-3FMHVW/blueprint/resolved-snapshot.json
- old_digest: 66e5776dab84078695cb5889e61507a7dbaacd670fadf5c7ae58a9989cfde1f9
- current_digest: 66e5776dab84078695cb5889e61507a7dbaacd670fadf5c7ae58a9989cfde1f9
- route_changed: no
- safe_command: agentplane blueprint snapshot 202612210943-3FMHVW

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202612210943-3FMHVW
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

Scope covers existing Calc grid selection, AutoFill, range finder, page break and block drag hit testing. Native sources under vendor/libreoffice-reference/sc/source/ui/view include select.cxx SetCursorAtPoint, gridwin.cxx DropScroll and RFMouseMove, and gridwin2.cxx PagebreakMove. Header windows lie outside the worksheet. DropScroll uses a 20 pixel band. Selection treats zero as minus one.
Command in apps/office before correction: npm run test:calc -- calc-block-drag.test.tsx calc-auto-fill.test.tsx -t 'scrolls.*back' --maxWorkers=2
Result: fail. Evidence: both return drags left firstRow at 1.
Command in apps/office after correction: npm run test:calc -- calc-block-drag.test.tsx calc-auto-fill.test.tsx calc-pointer-selection.test.tsx calc-range-finder.test.tsx calc-page-break-drag.test.tsx --maxWorkers=2
Result: pass. Evidence: 32 tests in 5 files including AutoFill with RTL and hidden headers and block drag sensitivity at 19 and 20 pixels.
Command in apps/office: ../../node_modules/.bin/eslint $(git diff --name-only --relative) --max-warnings 0
Command in apps/office: npm run typecheck
Command from root: git diff --check
Result: pass. Evidence: no diagnostics. Tests use mounted Calc with deterministic viewport dimensions. Physical device and split pane combinations remain outside this verification.

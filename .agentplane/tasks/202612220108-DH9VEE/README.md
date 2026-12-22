---
id: "202612220108-DH9VEE"
title: "Align Calc header double-click optimal sizing with upstream"
result_summary: "Aligned Calc double-click sizing and hidden row and column boundary ownership."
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
  updated_at: "2026-12-22T01:09:03.725Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-12-22T01:16:39.280Z"
  updated_by: "CODER"
  note: "Verified fdd805ef5 via 26 Calc tests, one shared tracking test and 13 Chrome header gestures. Scoped lint, whitespace, typecheck and build passed."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-12-22T01:16:39.777Z"
  updated_by: "EVALUATOR"
  note: "Calc header activation and hidden geometry now follow native press timing and boundary hit tests."
  evaluated_sha: "fdd805ef55ed2e046c4812058b75a43513f93dfe"
  blueprint_digest: "75274ea8b96baa6cdf0207e1e6c8c0994c2bcf2c6a9ba67205c0840d3d828b7d"
  evidence_refs:
    - ".agentplane/tasks/202612220108-DH9VEE/README.md"
    - ".agentplane/tasks/202612220108-DH9VEE/quality/20261222-011639777-recovery-context/quality-report.json"
    - ".agentplane/tasks/202612220108-DH9VEE/quality/20261222-011639777-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202612220108-DH9VEE/quality/20261222-011639777-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202612220108-DH9VEE/blueprint/resolved-snapshot.json"
    - "apps/office/e2e/calc/header-gestures.spec.ts"
    - "apps/office/src/sc/browser/presentation/ScHeaderResizeHandle.test.tsx"
  findings:
    - "Disjoint selected axes fit before release with one undo. Hidden rows and both column directions resize the last hidden entry."
commit:
  hash: "fdd805ef55ed2e046c4812058b75a43513f93dfe"
  message: "🐛 DH9VEE code: fit Calc headers on press and resize coincident hidden entries"
comments:
  -
    author: "CODER"
    body: "Start: inspect Calc header boundary double-click sizing, hidden axes and selection."
  -
    author: "CODER"
    body: "Verified: 26 Calc tests, one shared test, 13 Chrome workflows, typecheck, build, scoped lint and whitespace passed."
events:
  -
    type: "status"
    at: "2026-12-22T01:09:04.086Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: inspect Calc header boundary double-click sizing, hidden axes and selection."
  -
    type: "verify"
    at: "2026-12-22T01:16:39.280Z"
    author: "CODER"
    state: "ok"
    note: "Verified fdd805ef5 via 26 Calc tests, one shared tracking test and 13 Chrome header gestures. Scoped lint, whitespace, typecheck and build passed."
  -
    type: "status"
    at: "2026-12-22T01:17:48.629Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: 26 Calc tests, one shared test, 13 Chrome workflows, typecheck, build, scoped lint and whitespace passed."
doc_version: 3
doc_updated_at: "2026-12-22T01:17:48.630Z"
doc_updated_by: "CODER"
description: "Audit connected row and column header boundary activation, selection, hidden entries and undo against Calc. Preserve dialogs and file workflows."
sections:
  Summary: |-
    Align Calc header double-click optimal sizing with upstream

    Audit connected row and column header boundary activation, selection, hidden entries and undo against Calc. Preserve dialogs and file workflows.
  Scope: |-
    - In scope: Audit connected row and column header boundary activation, selection, hidden entries and undo against Calc. Preserve dialogs and file workflows.
    - Out of scope: unrelated refactors not required for "Align Calc header double-click optimal sizing with upstream".
  Plan: "Check Calc header boundary double-click sizing, hidden axes and selection against upstream, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior."
  Verify Steps: "Trace Calc ScHeaderControl and view size handlers. Run targeted Calc header unit and Chrome sizing tests. Run scoped lint, typecheck and whitespace validation."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-12-22T01:16:39.280Z — VERIFY — ok

    By: CODER

    Note: Verified fdd805ef5 via 26 Calc tests, one shared tracking test and 13 Chrome header gestures. Scoped lint, whitespace, typecheck and build passed.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-22T01:16:38.634Z, excerpt_hash=sha256:c1d6fbdaadc12f8eeb59ef49e392388e545e6ad2034f8a190497c9392586377e

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612220108-DH9VEE/blueprint/resolved-snapshot.json
    - old_digest: 75274ea8b96baa6cdf0207e1e6c8c0994c2bcf2c6a9ba67205c0840d3d828b7d
    - current_digest: 75274ea8b96baa6cdf0207e1e6c8c0994c2bcf2c6a9ba67205c0840d3d828b7d
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202612220108-DH9VEE

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202612220108-DH9VEE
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
  Findings: "Compared hdrcont.cxx GetMousePos, MouseButtonDown and MouseButtonUp with colrowba.cxx. Chrome reproduced drag guides on the second press and wrong ownership on the far side of hidden entries. Sticky rows also covered the previous hit area. Mouse presses now use platform counts, odd presses track, and even presses size immediately. Far-side drags use the last coincident hidden entry with zero-size origin. In apps/office ran npm run test:calc -- ScHeaderResizeHandle.test calc-header-sizing.test calc-optimal-size.test colrowba.test --maxWorkers=1 (26), npm run test:shared -- use-window-tracking.test --maxWorkers=1 (1), npm run typecheck, scoped ESLint and vite build. Playwright header-gestures.spec --workers=1 passed 13 Chrome checks with temporary Chrome config removed."
id_source: "generated"
---
## Summary

Align Calc header double-click optimal sizing with upstream

Audit connected row and column header boundary activation, selection, hidden entries and undo against Calc. Preserve dialogs and file workflows.

## Scope

- In scope: Audit connected row and column header boundary activation, selection, hidden entries and undo against Calc. Preserve dialogs and file workflows.
- Out of scope: unrelated refactors not required for "Align Calc header double-click optimal sizing with upstream".

## Plan

Check Calc header boundary double-click sizing, hidden axes and selection against upstream, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior.

## Verify Steps

Trace Calc ScHeaderControl and view size handlers. Run targeted Calc header unit and Chrome sizing tests. Run scoped lint, typecheck and whitespace validation.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-12-22T01:16:39.280Z — VERIFY — ok

By: CODER

Note: Verified fdd805ef5 via 26 Calc tests, one shared tracking test and 13 Chrome header gestures. Scoped lint, whitespace, typecheck and build passed.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-22T01:16:38.634Z, excerpt_hash=sha256:c1d6fbdaadc12f8eeb59ef49e392388e545e6ad2034f8a190497c9392586377e

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612220108-DH9VEE/blueprint/resolved-snapshot.json
- old_digest: 75274ea8b96baa6cdf0207e1e6c8c0994c2bcf2c6a9ba67205c0840d3d828b7d
- current_digest: 75274ea8b96baa6cdf0207e1e6c8c0994c2bcf2c6a9ba67205c0840d3d828b7d
- route_changed: no
- safe_command: agentplane blueprint snapshot 202612220108-DH9VEE

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202612220108-DH9VEE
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

Compared hdrcont.cxx GetMousePos, MouseButtonDown and MouseButtonUp with colrowba.cxx. Chrome reproduced drag guides on the second press and wrong ownership on the far side of hidden entries. Sticky rows also covered the previous hit area. Mouse presses now use platform counts, odd presses track, and even presses size immediately. Far-side drags use the last coincident hidden entry with zero-size origin. In apps/office ran npm run test:calc -- ScHeaderResizeHandle.test calc-header-sizing.test calc-optimal-size.test colrowba.test --maxWorkers=1 (26), npm run test:shared -- use-window-tracking.test --maxWorkers=1 (1), npm run typecheck, scoped ESLint and vite build. Playwright header-gestures.spec --workers=1 passed 13 Chrome checks with temporary Chrome config removed.

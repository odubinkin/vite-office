---
id: "202612290609-RD9W49"
title: "Unify opaque dialog surfaces across Calc and Writer"
result_summary: "restore opaque dialog panels and responsive Calc selection controls"
status: "DONE"
priority: "high"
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
  updated_at: "2026-12-29T06:10:10.727Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-12-29T06:20:53.223Z"
  updated_by: "CODER"
  note: "20 Calc unit checks, 5 Calc surface tests, 3 Writer layout tests and 2 sheet menu tests passed. Build, scoped lint and whitespace passed."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-12-29T06:20:53.724Z"
  updated_by: "EVALUATOR"
  note: "restore opaque dialog panels and responsive Calc selection controls"
  evaluated_sha: "15fe4a83f2ef06c90c1c86987010fa75ea7afa7e"
  blueprint_digest: "1d570cdeff5b2a66a2d3c85ebd34158050627e5ca0cb3b8b5b2755c307f0d618"
  evidence_refs:
    - ".agentplane/tasks/202612290609-RD9W49/README.md"
    - ".agentplane/tasks/202612290609-RD9W49/quality/20261229-062053724-recovery-context/quality-report.json"
    - ".agentplane/tasks/202612290609-RD9W49/quality/20261229-062053724-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202612290609-RD9W49/quality/20261229-062053724-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202612290609-RD9W49/blueprint/resolved-snapshot.json"
    - "15fe4a83f2ef06c90c1c86987010fa75ea7afa7e"
  findings:
    - "20 Calc unit checks, 5 Calc surface tests, 3 Writer layout tests and 2 sheet menu tests passed. Build, scoped lint and whitespace passed."
commit:
  hash: "15fe4a83f2ef06c90c1c86987010fa75ea7afa7e"
  message: "🐛 RD9W49 code: restore opaque dialog panels and responsive Calc selection controls"
comments:
  -
    author: "CODER"
    body: "Start: repair existing dialog rendering and check consistent responsive presentation as requested."
  -
    author: "CODER"
    body: "Verified: 20 Calc unit checks, 5 Calc surface tests, 3 Writer layout tests and 2 sheet menu tests passed. Build, scoped lint and whitespace passed."
events:
  -
    type: "status"
    at: "2026-12-29T06:10:11.103Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: repair existing dialog rendering and check consistent responsive presentation as requested."
  -
    type: "verify"
    at: "2026-12-29T06:20:53.223Z"
    author: "CODER"
    state: "ok"
    note: "20 Calc unit checks, 5 Calc surface tests, 3 Writer layout tests and 2 sheet menu tests passed. Build, scoped lint and whitespace passed."
  -
    type: "status"
    at: "2026-12-29T06:22:00.296Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: 20 Calc unit checks, 5 Calc surface tests, 3 Writer layout tests and 2 sheet menu tests passed. Build, scoped lint and whitespace passed."
doc_version: 3
doc_updated_at: "2026-12-29T06:22:00.297Z"
doc_updated_by: "CODER"
description: "Repair transparent or malformed dialogs including Delete Contents and Delete Sheet. Audit existing dialog styles and verify layout in Chromium without changing workflows."
sections:
  Summary: |-
    Unify opaque dialog surfaces across Calc and Writer

    Repair transparent or malformed dialogs including Delete Contents and Delete Sheet. Audit existing dialog styles and verify layout in Chromium without changing workflows.
  Scope: |-
    - In scope: Repair transparent or malformed dialogs including Delete Contents and Delete Sheet. Audit existing dialog styles and verify layout in Chromium without changing workflows.
    - Out of scope: unrelated refactors not required for "Unify opaque dialog surfaces across Calc and Writer".
  Plan: "Audit existing modal markup and CSS, fix shared and exceptional dialog surfaces, preserve commands, verify with targeted tests and screenshots."
  Verify Steps: "Run targeted Chromium tests for both Calc examples and representative shared dialogs at desktop and small sizes. Check computed background and geometry, lint edited sources, build and check whitespace."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-12-29T06:20:53.223Z — VERIFY — ok

    By: CODER

    Note: 20 Calc unit checks, 5 Calc surface tests, 3 Writer layout tests and 2 sheet menu tests passed. Build, scoped lint and whitespace passed.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-29T06:20:52.605Z, excerpt_hash=sha256:c017331715a7854e08a0619da46405441e9afb1cf0b200e88f72d31f5c2532e3

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612290609-RD9W49/blueprint/resolved-snapshot.json
    - old_digest: 1d570cdeff5b2a66a2d3c85ebd34158050627e5ca0cb3b8b5b2755c307f0d618
    - current_digest: 1d570cdeff5b2a66a2d3c85ebd34158050627e5ca0cb3b8b5b2755c307f0d618
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202612290609-RD9W49

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202612290609-RD9W49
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
    Command: npm run build, scoped ESLint, git diff --check and npm run test:calc -- calc-clear-contents.test calc-table-op.test calc-sampling.test calc-sheet-delete.test --maxWorkers=1 from apps/office
    Result: pass
    Evidence: 20 tests in four files, TypeScript and production Vite build passed.
    Scope: shared panel styles and Calc operations.

    Command: node_modules/.bin/playwright test --config apps/office/playwright.config.ts --workers=1 dialog-surfaces.spec.ts writer-dialog-layout.spec.ts sheet-context-menu.spec.ts
    Result: pass after rerunning dialog-surfaces.spec.ts with keyboard fixture setup.
    Evidence: original Delete Contents computed rgba(2,6,23,0.5). White panel checks pass at 1280, 390, 320 and 640 pixels. The modeless range selection remains interactive. All three Writer sizes and two sheet menu tests passed. Logs in .agentplane/tmp/dialog-review. A separate worksheet layout issue at 640x360 prevented clicking A1 in the initial setup.
    Scope: 36 standalone panel declarations in 29 Calc components share the corrected styles. Browser tests exercise representative dialogs.
id_source: "generated"
---
## Summary

Unify opaque dialog surfaces across Calc and Writer

Repair transparent or malformed dialogs including Delete Contents and Delete Sheet. Audit existing dialog styles and verify layout in Chromium without changing workflows.

## Scope

- In scope: Repair transparent or malformed dialogs including Delete Contents and Delete Sheet. Audit existing dialog styles and verify layout in Chromium without changing workflows.
- Out of scope: unrelated refactors not required for "Unify opaque dialog surfaces across Calc and Writer".

## Plan

Audit existing modal markup and CSS, fix shared and exceptional dialog surfaces, preserve commands, verify with targeted tests and screenshots.

## Verify Steps

Run targeted Chromium tests for both Calc examples and representative shared dialogs at desktop and small sizes. Check computed background and geometry, lint edited sources, build and check whitespace.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-12-29T06:20:53.223Z — VERIFY — ok

By: CODER

Note: 20 Calc unit checks, 5 Calc surface tests, 3 Writer layout tests and 2 sheet menu tests passed. Build, scoped lint and whitespace passed.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-29T06:20:52.605Z, excerpt_hash=sha256:c017331715a7854e08a0619da46405441e9afb1cf0b200e88f72d31f5c2532e3

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612290609-RD9W49/blueprint/resolved-snapshot.json
- old_digest: 1d570cdeff5b2a66a2d3c85ebd34158050627e5ca0cb3b8b5b2755c307f0d618
- current_digest: 1d570cdeff5b2a66a2d3c85ebd34158050627e5ca0cb3b8b5b2755c307f0d618
- route_changed: no
- safe_command: agentplane blueprint snapshot 202612290609-RD9W49

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202612290609-RD9W49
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

Command: npm run build, scoped ESLint, git diff --check and npm run test:calc -- calc-clear-contents.test calc-table-op.test calc-sampling.test calc-sheet-delete.test --maxWorkers=1 from apps/office
Result: pass
Evidence: 20 tests in four files, TypeScript and production Vite build passed.
Scope: shared panel styles and Calc operations.

Command: node_modules/.bin/playwright test --config apps/office/playwright.config.ts --workers=1 dialog-surfaces.spec.ts writer-dialog-layout.spec.ts sheet-context-menu.spec.ts
Result: pass after rerunning dialog-surfaces.spec.ts with keyboard fixture setup.
Evidence: original Delete Contents computed rgba(2,6,23,0.5). White panel checks pass at 1280, 390, 320 and 640 pixels. The modeless range selection remains interactive. All three Writer sizes and two sheet menu tests passed. Logs in .agentplane/tmp/dialog-review. A separate worksheet layout issue at 640x360 prevented clicking A1 in the initial setup.
Scope: 36 standalone panel declarations in 29 Calc components share the corrected styles. Browser tests exercise representative dialogs.

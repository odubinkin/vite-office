---
id: "202612290731-DYARX1"
title: "Audit Calc dialog surfaces and viewport fit"
result_summary: "Keep Calc filter and zoom dialog controls visible on small screens"
status: "DONE"
priority: "med"
owner: "CODER"
revision: 12
origin:
  system: "manual"
depends_on: []
tags:
  - "code"
verify: []
plan_approval:
  state: "approved"
  updated_at: "2026-12-29T07:31:31.620Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-12-29T07:39:40.886Z"
  updated_by: "CODER"
  note: "Passed 30 Calc unit tests and 11 Chromium dialog and zoom checks, scoped ESLint, Vite build and git diff --check."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-12-29T07:39:42.520Z"
  updated_by: "EVALUATOR"
  note: "Keep Calc filter and zoom dialog controls visible on small screens"
  evaluated_sha: "a0cfd6358dfc1bf7da7775854a1255e536e5748c"
  blueprint_digest: "739a8f573f98d5af704517712ba8ce83488ace24082971ec9fb3daf1456926e3"
  evidence_refs:
    - ".agentplane/tasks/202612290731-DYARX1/README.md"
    - ".agentplane/tasks/202612290731-DYARX1/quality/20261229-073942520-recovery-context/quality-report.json"
    - ".agentplane/tasks/202612290731-DYARX1/quality/20261229-073942520-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202612290731-DYARX1/quality/20261229-073942520-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202612290731-DYARX1/blueprint/resolved-snapshot.json"
    - "a0cfd6358dfc1bf7da7775854a1255e536e5748c"
  findings:
    - "Passed 30 Calc unit tests and 11 Chromium dialog and zoom checks, scoped ESLint, Vite build and git diff --check."
commit:
  hash: "a0cfd6358dfc1bf7da7775854a1255e536e5748c"
  message: "🐛 DYARX1 code: Keep Calc filter and zoom dialog controls visible on small screens"
comments:
  -
    author: "CODER"
    body: "Start: Inspect and correct Calc dialog backgrounds and viewport constraints."
  -
    author: "CODER"
    body: "Verified: Passed 30 Calc unit tests and 11 Chromium dialog and zoom checks, scoped ESLint, Vite build and git diff --check."
events:
  -
    type: "status"
    at: "2026-12-29T07:31:32.219Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Inspect and correct Calc dialog backgrounds and viewport constraints."
  -
    type: "verify"
    at: "2026-12-29T07:39:40.886Z"
    author: "CODER"
    state: "ok"
    note: "Passed 30 Calc unit tests and 11 Chromium dialog and zoom checks, scoped ESLint, Vite build and git diff --check."
  -
    type: "status"
    at: "2026-12-29T07:43:09.230Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: Passed 30 Calc unit tests and 11 Chromium dialog and zoom checks, scoped ESLint, Vite build and git diff --check."
doc_version: 3
doc_updated_at: "2026-12-29T07:43:09.232Z"
doc_updated_by: "CODER"
description: "Check connected Calc dialogs for inconsistent backgrounds and clipping, preserving intentional workflows."
sections:
  Summary: "Check Calc dialog surface consistency across viewports."
  Scope: "Existing Calc dialog presentation, shared dialog styles and focused regression tests."
  Plan: "Compare connected dialogs to the application panel style. Reproduce clipping or transparent surfaces in the browser. Repair confirmed layout deviations and add focused coverage."
  Verify Steps: "Inspect dialog styles, run focused Chromium dialog checks and scoped lint, then git diff --check."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-12-29T07:39:40.886Z — VERIFY — ok

    By: CODER

    Note: Passed 30 Calc unit tests and 11 Chromium dialog and zoom checks, scoped ESLint, Vite build and git diff --check.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-29T07:39:39.060Z, excerpt_hash=sha256:9b6b6a362e95f5e8b11c0734bebf38527a02be54e8b70878f9b646eeb58b188e

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612290731-DYARX1/blueprint/resolved-snapshot.json
    - old_digest: 739a8f573f98d5af704517712ba8ce83488ace24082971ec9fb3daf1456926e3
    - current_digest: 739a8f573f98d5af704517712ba8ce83488ace24082971ec9fb3daf1456926e3
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202612290731-DYARX1

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202612290731-DYARX1
    - diagnostic_command: none
    - source_of_truth: route=task_next_action diagnostic=task_next_action remote=not_checked
    - freshness: route=computed_local remote=remote_skipped
    - repeat_allowed: false
    - repeat_stop_condition: do not repeat task verify-show; complete the approved semantic work and verification before recomputing the route
    - risks: none

    <!-- END VERIFICATION RESULTS -->
  Rollback Plan: "Revert the scoped code commit and repeat dialog checks."
  Findings: |-
    Command: npm run test:calc -- calc-advanced-filter.test calc-autofilter.test calc-zoom.test --maxWorkers=1
    Command: node_modules/.bin/playwright test --config apps/office/playwright.config.ts --workers=1 calc/dialog-surfaces.spec.ts calc/zoom-status.spec.ts
    Command: git diff --check && (cd apps/office && ../../node_modules/.bin/eslint src/sc/browser/presentation/{ScZoomDlg,dbgui/ScFilterDlg,dbgui/ScSpecialFilterDlg,dbgui/ScFilterDestination}.tsx e2e/calc/dialog-surfaces.spec.ts --max-warnings 0)
    Result: pass
    Evidence: Both expanded filters originally placed OK entirely outside the viewport at 640x360. The shared panel now keeps actions visible on both 640x360 and 320x600. Zoom uses the same panel. Delete Contents and Delete Sheet remained opaque at four sizes.
    Scope: Calc standard and advanced filters and Zoom layout only. Standard filter criteria scroll horizontally on narrow screens. No full suite.
id_source: "generated"
---
## Summary

Check Calc dialog surface consistency across viewports.

## Scope

Existing Calc dialog presentation, shared dialog styles and focused regression tests.

## Plan

Compare connected dialogs to the application panel style. Reproduce clipping or transparent surfaces in the browser. Repair confirmed layout deviations and add focused coverage.

## Verify Steps

Inspect dialog styles, run focused Chromium dialog checks and scoped lint, then git diff --check.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-12-29T07:39:40.886Z — VERIFY — ok

By: CODER

Note: Passed 30 Calc unit tests and 11 Chromium dialog and zoom checks, scoped ESLint, Vite build and git diff --check.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-29T07:39:39.060Z, excerpt_hash=sha256:9b6b6a362e95f5e8b11c0734bebf38527a02be54e8b70878f9b646eeb58b188e

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612290731-DYARX1/blueprint/resolved-snapshot.json
- old_digest: 739a8f573f98d5af704517712ba8ce83488ace24082971ec9fb3daf1456926e3
- current_digest: 739a8f573f98d5af704517712ba8ce83488ace24082971ec9fb3daf1456926e3
- route_changed: no
- safe_command: agentplane blueprint snapshot 202612290731-DYARX1

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202612290731-DYARX1
- diagnostic_command: none
- source_of_truth: route=task_next_action diagnostic=task_next_action remote=not_checked
- freshness: route=computed_local remote=remote_skipped
- repeat_allowed: false
- repeat_stop_condition: do not repeat task verify-show; complete the approved semantic work and verification before recomputing the route
- risks: none

<!-- END VERIFICATION RESULTS -->

## Rollback Plan

Revert the scoped code commit and repeat dialog checks.

## Findings

Command: npm run test:calc -- calc-advanced-filter.test calc-autofilter.test calc-zoom.test --maxWorkers=1
Command: node_modules/.bin/playwright test --config apps/office/playwright.config.ts --workers=1 calc/dialog-surfaces.spec.ts calc/zoom-status.spec.ts
Command: git diff --check && (cd apps/office && ../../node_modules/.bin/eslint src/sc/browser/presentation/{ScZoomDlg,dbgui/ScFilterDlg,dbgui/ScSpecialFilterDlg,dbgui/ScFilterDestination}.tsx e2e/calc/dialog-surfaces.spec.ts --max-warnings 0)
Result: pass
Evidence: Both expanded filters originally placed OK entirely outside the viewport at 640x360. The shared panel now keeps actions visible on both 640x360 and 320x600. Zoom uses the same panel. Delete Contents and Delete Sheet remained opaque at four sizes.
Scope: Calc standard and advanced filters and Zoom layout only. Standard filter criteria scroll horizontally on narrow screens. No full suite.

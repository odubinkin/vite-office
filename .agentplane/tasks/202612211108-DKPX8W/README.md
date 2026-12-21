---
id: "202612211108-DKPX8W"
title: "Audit Calc sheet tab selection and scrolling"
result_summary: "Aligned Calc sheet tab navigation and viewport tracking."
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
  updated_at: "2026-12-21T11:08:15.702Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-12-21T11:15:59.891Z"
  updated_by: "CODER"
  note: "Verified 754c4a52a with 25 focused tests, 3 Chrome tests, build, types, scoped lint and whitespace."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-12-21T11:16:00.410Z"
  updated_by: "EVALUATOR"
  note: "Sheet tabs follow native scrolling and anchored selection in the tested paths."
  evaluated_sha: "754c4a52a5f3f85fe8dc6969a13cd0543f800d66"
  blueprint_digest: "2cff43a58d70e8dfcec2ae2d1fa510343fd64090c576d1d6dbee5d8adacafce3"
  evidence_refs:
    - ".agentplane/tasks/202612211108-DKPX8W/README.md"
    - ".agentplane/tasks/202612211108-DKPX8W/quality/20261221-111600410-recovery-context/quality-report.json"
    - ".agentplane/tasks/202612211108-DKPX8W/quality/20261221-111600410-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202612211108-DKPX8W/quality/20261221-111600410-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202612211108-DKPX8W/blueprint/resolved-snapshot.json"
    - "apps/office/e2e/calc/sheet-tabs.spec.ts"
    - "apps/office/src/sc/browser/presentation/ScTabControl.tsx"
  findings:
    - "Measured tab steps, edge sensitivity, active reveal and multiple sheet selection covered."
commit:
  hash: "754c4a52a5f3f85fe8dc6969a13cd0543f800d66"
  message: "🐛 DKPX8W code: align Calc sheet tab navigation and scrolling with upstream"
comments:
  -
    author: "CODER"
    body: "Start: compare Calc sheet navigation, selection and tab viewport behavior with upstream."
  -
    author: "CODER"
    body: "Verified: Calc sheet movement and selection passed the focused checks with no drift."
events:
  -
    type: "status"
    at: "2026-12-21T11:08:16.108Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: compare Calc sheet navigation, selection and tab viewport behavior with upstream."
  -
    type: "verify"
    at: "2026-12-21T11:15:59.891Z"
    author: "CODER"
    state: "ok"
    note: "Verified 754c4a52a with 25 focused tests, 3 Chrome tests, build, types, scoped lint and whitespace."
  -
    type: "status"
    at: "2026-12-21T11:17:11.067Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: Calc sheet movement and selection passed the focused checks with no drift."
doc_version: 3
doc_updated_at: "2026-12-21T11:17:11.068Z"
doc_updated_by: "CODER"
description: "Compare connected sheet tabs and their navigation buttons with upstream. Correct selection, focus and scrolling mismatches, leaving dialogs and file workflows intact."
sections:
  Summary: |-
    Audit Calc sheet tab selection and scrolling

    Compare connected sheet tabs and their navigation buttons with upstream. Correct selection, focus and scrolling mismatches, leaving dialogs and file workflows intact.
  Scope: |-
    - In scope: Compare connected sheet tabs and their navigation buttons with upstream. Correct selection, focus and scrolling mismatches, leaving dialogs and file workflows intact.
    - Out of scope: unrelated refactors not required for "Audit Calc sheet tab selection and scrolling".
  Plan: "Check Calc tab scrolling, multiple sheet selection and keyboard travel against TabBar and ScTabControl, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior."
  Verify Steps: "Inspect native Calc and TabBar handlers. Run focused sheet navigation unit and browser tests. Run scoped lint, typecheck and whitespace validation."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-12-21T11:15:59.891Z — VERIFY — ok

    By: CODER

    Note: Verified 754c4a52a with 25 focused tests, 3 Chrome tests, build, types, scoped lint and whitespace.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-21T11:15:59.265Z, excerpt_hash=sha256:551e99d3dae79e27f69441167337a317eed7e2ee0f2916bb1bd84b1c15b96f0e

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612211108-DKPX8W/blueprint/resolved-snapshot.json
    - old_digest: 2cff43a58d70e8dfcec2ae2d1fa510343fd64090c576d1d6dbee5d8adacafce3
    - current_digest: 2cff43a58d70e8dfcec2ae2d1fa510343fd64090c576d1d6dbee5d8adacafce3
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202612211108-DKPX8W

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202612211108-DKPX8W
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
    Scope includes the existing Calc tab strip and sheet grouping. The browser moved by 120 pixels, allowed scrolling at both limits, ignored Shift and switched pages on modifier clicks. Compared with vendor/libreoffice-reference/svtools/source/control/tabbar.cxx, sc/source/ui/view/tabcont.cxx, vcl/source/weld/weldutils.cxx and vcl/source/app/settings.cxx. The strip now follows measured edges, repeats on hold and reveals the active sheet. Modifier clicks keep the anchor. Empty space clears the group. Dialogs and file workflows are unchanged.

    Evidence from apps/office
    - npm run test:calc -- calc-presenters.test.tsx calc-sheet-popup.test.tsx calc-sheet-commands.test.tsx calc-sheet-direction.test.tsx calc-sheet-insert.test.tsx calc-sheet-delete.test.tsx --maxWorkers=2
    - npm run typecheck
    - ../../node_modules/.bin/vite build
    - From root, node_modules/.bin/playwright test --config apps/office/playwright.local.config.ts --reporter=list calc/sheet-tabs calc/sheet-context-menu --workers=2 with a temporary Chrome channel override removed after testing.
    - Prettier and ESLint --max-warnings 0 scoped to the six changed files and git diff --cached --check.

    Result was 25 unit tests and 3 Chrome checks passing including RTL, edge states, hold, grid focus and keyboard reveal. On macOS Control-click opened a context menu during the initial test. The final test uses ControlOrMeta and sends PageUp directly to the focused document. Static checks passed. No full run.
id_source: "generated"
---
## Summary

Audit Calc sheet tab selection and scrolling

Compare connected sheet tabs and their navigation buttons with upstream. Correct selection, focus and scrolling mismatches, leaving dialogs and file workflows intact.

## Scope

- In scope: Compare connected sheet tabs and their navigation buttons with upstream. Correct selection, focus and scrolling mismatches, leaving dialogs and file workflows intact.
- Out of scope: unrelated refactors not required for "Audit Calc sheet tab selection and scrolling".

## Plan

Check Calc tab scrolling, multiple sheet selection and keyboard travel against TabBar and ScTabControl, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior.

## Verify Steps

Inspect native Calc and TabBar handlers. Run focused sheet navigation unit and browser tests. Run scoped lint, typecheck and whitespace validation.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-12-21T11:15:59.891Z — VERIFY — ok

By: CODER

Note: Verified 754c4a52a with 25 focused tests, 3 Chrome tests, build, types, scoped lint and whitespace.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-21T11:15:59.265Z, excerpt_hash=sha256:551e99d3dae79e27f69441167337a317eed7e2ee0f2916bb1bd84b1c15b96f0e

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612211108-DKPX8W/blueprint/resolved-snapshot.json
- old_digest: 2cff43a58d70e8dfcec2ae2d1fa510343fd64090c576d1d6dbee5d8adacafce3
- current_digest: 2cff43a58d70e8dfcec2ae2d1fa510343fd64090c576d1d6dbee5d8adacafce3
- route_changed: no
- safe_command: agentplane blueprint snapshot 202612211108-DKPX8W

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202612211108-DKPX8W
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

Scope includes the existing Calc tab strip and sheet grouping. The browser moved by 120 pixels, allowed scrolling at both limits, ignored Shift and switched pages on modifier clicks. Compared with vendor/libreoffice-reference/svtools/source/control/tabbar.cxx, sc/source/ui/view/tabcont.cxx, vcl/source/weld/weldutils.cxx and vcl/source/app/settings.cxx. The strip now follows measured edges, repeats on hold and reveals the active sheet. Modifier clicks keep the anchor. Empty space clears the group. Dialogs and file workflows are unchanged.

Evidence from apps/office
- npm run test:calc -- calc-presenters.test.tsx calc-sheet-popup.test.tsx calc-sheet-commands.test.tsx calc-sheet-direction.test.tsx calc-sheet-insert.test.tsx calc-sheet-delete.test.tsx --maxWorkers=2
- npm run typecheck
- ../../node_modules/.bin/vite build
- From root, node_modules/.bin/playwright test --config apps/office/playwright.local.config.ts --reporter=list calc/sheet-tabs calc/sheet-context-menu --workers=2 with a temporary Chrome channel override removed after testing.
- Prettier and ESLint --max-warnings 0 scoped to the six changed files and git diff --cached --check.

Result was 25 unit tests and 3 Chrome checks passing including RTL, edge states, hold, grid focus and keyboard reveal. On macOS Control-click opened a context menu during the initial test. The final test uses ControlOrMeta and sends PageUp directly to the focused document. Static checks passed. No full run.

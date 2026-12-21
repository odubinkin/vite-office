---
id: "202612210829-8RADMK"
title: "Audit keyboard and focus behavior on connected formatting controls"
result_summary: "Aligned Writer and Calc dropdown keyboard behavior, color layout and focus handling."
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
  updated_at: "2026-12-21T08:29:23.755Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-12-21T08:35:16.306Z"
  updated_by: "CODER"
  note: "Verified 02172c5a9 with nine targeted component checks, sixteen focused Chrome tests, office types, scoped lint and whitespace checks."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-12-21T08:35:16.802Z"
  updated_by: "EVALUATOR"
  note: "Existing dropdowns respond to toolbar arrows and grid movement preserves command state until activation."
  evaluated_sha: "02172c5a96d8a888a7b3af7fdaee2601042cd4c4"
  blueprint_digest: "9cc374d1e50329e33deb77bff36b9b99d5809b5127e7eeb794e6c5ae795c73ae"
  evidence_refs:
    - ".agentplane/tasks/202612210829-8RADMK/README.md"
    - ".agentplane/tasks/202612210829-8RADMK/quality/20261221-083516802-recovery-context/quality-report.json"
    - ".agentplane/tasks/202612210829-8RADMK/quality/20261221-083516802-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202612210829-8RADMK/quality/20261221-083516802-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202612210829-8RADMK/blueprint/resolved-snapshot.json"
    - "apps/office/e2e/calc/colors.spec.ts"
    - "apps/office/e2e/writer-line-spacing.spec.ts"
  findings:
    - "Reproduced missing popup focus, verified owner return and real color application after the fix."
commit:
  hash: "02172c5a96d8a888a7b3af7fdaee2601042cd4c4"
  message: "🐛 8RADMK code: align toolbar dropdown keys and color and border grid focus"
comments:
  -
    author: "CODER"
    body: "Start: Compare connected toolbar interactions with the vendored keyboard handlers and reproduce differences before applying scoped repairs."
  -
    author: "CODER"
    body: "Verified: Existing formatting controls now follow toolbar dropdown keys, current choice focus and grid boundaries across the focused checks."
events:
  -
    type: "status"
    at: "2026-12-21T08:29:24.138Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Compare connected toolbar interactions with the vendored keyboard handlers and reproduce differences before applying scoped repairs."
  -
    type: "verify"
    at: "2026-12-21T08:35:16.306Z"
    author: "CODER"
    state: "ok"
    note: "Verified 02172c5a9 with nine targeted component checks, sixteen focused Chrome tests, office types, scoped lint and whitespace checks."
  -
    type: "status"
    at: "2026-12-21T08:36:29.938Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: Existing formatting controls now follow toolbar dropdown keys, current choice focus and grid boundaries across the focused checks."
doc_version: 3
doc_updated_at: "2026-12-21T08:36:29.939Z"
doc_updated_by: "CODER"
description: "Compare existing Writer and Calc formatting controls with vendored LibreOffice, fix reproduced keyboard and focus discrepancies and add targeted tests. Exclude dialogs and file flows."
sections:
  Summary: |-
    Audit keyboard and focus behavior on connected formatting controls

    Compare existing Writer and Calc formatting controls with vendored LibreOffice, fix reproduced keyboard and focus discrepancies and add targeted tests. Exclude dialogs and file flows.
  Scope: |-
    - In scope: Compare existing Writer and Calc formatting controls with vendored LibreOffice, fix reproduced keyboard and focus discrepancies and add targeted tests. Exclude dialogs and file flows.
    - Out of scope: unrelated refactors not required for "Audit keyboard and focus behavior on connected formatting controls".
  Plan: "Inspect shared formatting interactions, correct confirmed keyboard and focus issues in existing controls, verify with targeted tests and record residual limits. Exclude dialogs and file workflows."
  Verify Steps: |-
    1. Compare connected formatting controls with vendored toolbox and popup handlers.
    2. Reproduce discrepancies and verify selection, dismissal and focus with targeted component or browser tests for affected controls.
    3. Check office types, scoped ESLint and git diff --check.
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-12-21T08:35:16.306Z — VERIFY — ok

    By: CODER

    Note: Verified 02172c5a9 with nine targeted component checks, sixteen focused Chrome tests, office types, scoped lint and whitespace checks.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-21T08:35:14.502Z, excerpt_hash=sha256:7aecc46987e5314a6012873a8daa3a187a691f879819af3d43678435e6d247ac

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612210829-8RADMK/blueprint/resolved-snapshot.json
    - old_digest: 9cc374d1e50329e33deb77bff36b9b99d5809b5127e7eeb794e6c5ae795c73ae
    - current_digest: 9cc374d1e50329e33deb77bff36b9b99d5809b5127e7eeb794e6c5ae795c73ae
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202612210829-8RADMK

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202612210829-8RADMK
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
    Source anchors: vcl/source/window/toolbox.cxx ImplOpenItem and KeyInput, svtools/source/control/valueset.cxx KeyInput, svx/source/tbxctrls/tbcontrl.cxx GrabFocus, svx/uiconfig/ui/colorwindow.ui (12 columns) and vcl/source/treelist/iconviewimpl.cxx GoToNextRow. The controls previously failed to open with plain arrows, wrapped at grid edges or painted six columns.

    Command: npm run test:shared -- border-popup.test.tsx ColorControl.test.tsx (apps/office)
    Result: pass. Evidence: 9 passed after both new cases failed before implementation. Scope: keyboard activation, grid edges, disabled state, default and recent colors, Escape.
    Command: node_modules/.bin/playwright test --config apps/office/playwright.local.config.ts --reporter=list writer-line-spacing writer-table-navigation writer-search.spec.ts:113 calc/colors.spec calc/borders.spec calc/formatting-toolbar.spec --workers=2
    Result: pass. Evidence: 16 passed on a Vite build with installed Chrome through a temporary channel override. The new Writer focus case also failed on the prior build. Scope: desktop and mobile toolbar rendering, cell and document effects, keyboard and pointer interactions, Writer popup focus.
    Command: npm run typecheck (apps/office), ../../node_modules/.bin/eslint ${=files} --max-warnings 0 (changed files under apps/office), git diff --cached --check
    Result: pass. Evidence: zero errors. Scope: office types, lint on ten changed files, whitespace.
    No full suite or other browser engines. Dialog and file workflows were excluded from implementation.
id_source: "generated"
---
## Summary

Audit keyboard and focus behavior on connected formatting controls

Compare existing Writer and Calc formatting controls with vendored LibreOffice, fix reproduced keyboard and focus discrepancies and add targeted tests. Exclude dialogs and file flows.

## Scope

- In scope: Compare existing Writer and Calc formatting controls with vendored LibreOffice, fix reproduced keyboard and focus discrepancies and add targeted tests. Exclude dialogs and file flows.
- Out of scope: unrelated refactors not required for "Audit keyboard and focus behavior on connected formatting controls".

## Plan

Inspect shared formatting interactions, correct confirmed keyboard and focus issues in existing controls, verify with targeted tests and record residual limits. Exclude dialogs and file workflows.

## Verify Steps

1. Compare connected formatting controls with vendored toolbox and popup handlers.
2. Reproduce discrepancies and verify selection, dismissal and focus with targeted component or browser tests for affected controls.
3. Check office types, scoped ESLint and git diff --check.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-12-21T08:35:16.306Z — VERIFY — ok

By: CODER

Note: Verified 02172c5a9 with nine targeted component checks, sixteen focused Chrome tests, office types, scoped lint and whitespace checks.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-21T08:35:14.502Z, excerpt_hash=sha256:7aecc46987e5314a6012873a8daa3a187a691f879819af3d43678435e6d247ac

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612210829-8RADMK/blueprint/resolved-snapshot.json
- old_digest: 9cc374d1e50329e33deb77bff36b9b99d5809b5127e7eeb794e6c5ae795c73ae
- current_digest: 9cc374d1e50329e33deb77bff36b9b99d5809b5127e7eeb794e6c5ae795c73ae
- route_changed: no
- safe_command: agentplane blueprint snapshot 202612210829-8RADMK

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202612210829-8RADMK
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

Source anchors: vcl/source/window/toolbox.cxx ImplOpenItem and KeyInput, svtools/source/control/valueset.cxx KeyInput, svx/source/tbxctrls/tbcontrl.cxx GrabFocus, svx/uiconfig/ui/colorwindow.ui (12 columns) and vcl/source/treelist/iconviewimpl.cxx GoToNextRow. The controls previously failed to open with plain arrows, wrapped at grid edges or painted six columns.

Command: npm run test:shared -- border-popup.test.tsx ColorControl.test.tsx (apps/office)
Result: pass. Evidence: 9 passed after both new cases failed before implementation. Scope: keyboard activation, grid edges, disabled state, default and recent colors, Escape.
Command: node_modules/.bin/playwright test --config apps/office/playwright.local.config.ts --reporter=list writer-line-spacing writer-table-navigation writer-search.spec.ts:113 calc/colors.spec calc/borders.spec calc/formatting-toolbar.spec --workers=2
Result: pass. Evidence: 16 passed on a Vite build with installed Chrome through a temporary channel override. The new Writer focus case also failed on the prior build. Scope: desktop and mobile toolbar rendering, cell and document effects, keyboard and pointer interactions, Writer popup focus.
Command: npm run typecheck (apps/office), ../../node_modules/.bin/eslint ${=files} --max-warnings 0 (changed files under apps/office), git diff --cached --check
Result: pass. Evidence: zero errors. Scope: office types, lint on ten changed files, whitespace.
No full suite or other browser engines. Dialog and file workflows were excluded from implementation.

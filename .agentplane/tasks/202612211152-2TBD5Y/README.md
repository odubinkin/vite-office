---
id: "202612211152-2TBD5Y"
title: "Align Calc selection and aggregate status controls with upstream"
result_summary: "Restored Calc status selection icons, function menu semantics and keyboard focus."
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
  updated_at: "2026-12-21T11:53:04.239Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-12-21T11:58:59.459Z"
  updated_by: "CODER"
  note: "Verified b8bebed72 with eight targeted Calc unit tests, eight Chrome scenarios, asset comparison, build, typecheck, scoped lint and whitespace checks."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-12-21T11:58:59.960Z"
  updated_by: "EVALUATOR"
  note: "Calc selection and aggregate status menus follow SVX resources and dispatch semantics."
  evaluated_sha: "b8bebed72a0b097265c3f79674ac2b56df06fe6d"
  blueprint_digest: "e4777734b15e5700d46d866a4dcffeb052bd78dd3a2166c0a59f581ee3fa8959"
  evidence_refs:
    - ".agentplane/tasks/202612211152-2TBD5Y/README.md"
    - ".agentplane/tasks/202612211152-2TBD5Y/quality/20261221-115859960-recovery-context/quality-report.json"
    - ".agentplane/tasks/202612211152-2TBD5Y/quality/20261221-115859960-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202612211152-2TBD5Y/quality/20261221-115859960-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202612211152-2TBD5Y/blueprint/resolved-snapshot.json"
    - "apps/office/e2e/calc/status-controls.spec.ts"
    - "apps/office/src/sc/browser/presentation/CalcStatusBar.tsx"
  findings:
    - "Selection icons respond to keyboard locks. The checked functions menu closes on a choice and repeated None keeps the summary empty."
commit:
  hash: "b8bebed72a0b097265c3f79674ac2b56df06fe6d"
  message: "🐛 2TBD5Y code: restore native Calc selection icons and status popup behavior"
comments:
  -
    author: "CODER"
    body: "Start: inspect Calc selection and summary interactions."
  -
    author: "CODER"
    body: "Verified: Calc selection and summary status menus pass the targeted unit and Chrome checks."
events:
  -
    type: "status"
    at: "2026-12-21T11:53:04.626Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: inspect Calc selection and summary interactions."
  -
    type: "verify"
    at: "2026-12-21T11:58:59.459Z"
    author: "CODER"
    state: "ok"
    note: "Verified b8bebed72 with eight targeted Calc unit tests, eight Chrome scenarios, asset comparison, build, typecheck, scoped lint and whitespace checks."
  -
    type: "status"
    at: "2026-12-21T12:00:12.639Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: Calc selection and summary status menus pass the targeted unit and Chrome checks."
doc_version: 3
doc_updated_at: "2026-12-21T12:00:12.640Z"
doc_updated_by: "CODER"
description: "Audit and correct existing Calc status bar selection mode and aggregate interactions against vendored LibreOffice. Exclude dialogs and file workflows."
sections:
  Summary: |-
    Align Calc selection and aggregate status controls with upstream

    Audit and correct existing Calc status bar selection mode and aggregate interactions against vendored LibreOffice. Exclude dialogs and file workflows.
  Scope: |-
    - In scope: Audit and correct existing Calc status bar selection mode and aggregate interactions against vendored LibreOffice. Exclude dialogs and file workflows.
    - Out of scope: unrelated refactors not required for "Align Calc selection and aggregate status controls with upstream".
  Plan: "Check selection mode and summary status controls against native Calc and SVX, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior."
  Verify Steps: "Trace Calc and SVX status controls. Run targeted Calc status unit tests and browser checks. Run scoped lint, typecheck and whitespace validation."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-12-21T11:58:59.459Z — VERIFY — ok

    By: CODER

    Note: Verified b8bebed72 with eight targeted Calc unit tests, eight Chrome scenarios, asset comparison, build, typecheck, scoped lint and whitespace checks.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-21T11:58:58.819Z, excerpt_hash=sha256:adfbd53422eeba0a6a9b65db767a4abc2782f2e060dc0f30baeba0144cbf7972

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612211152-2TBD5Y/blueprint/resolved-snapshot.json
    - old_digest: e4777734b15e5700d46d866a4dcffeb052bd78dd3a2166c0a59f581ee3fa8959
    - current_digest: e4777734b15e5700d46d866a4dcffeb052bd78dd3a2166c0a59f581ee3fa8959
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202612211152-2TBD5Y

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202612211152-2TBD5Y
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
  Findings: "Scope: existing selection mode and summary status fields. Evidence: vendor/libreoffice-reference/svx/source/stbctrls/selctrl.cxx and pszctrl.cxx, selectionmenu.ui, functionmenu.ui and Calc statusbar.xml. Two unit regressions reproduced the text select and missing menu roles. Chrome exposed the opening press dismissing the menu, fixed before rerunning. All three SVG files compared byte-for-byte with Colibre Dark. Result: b8bebed72 passed npm run test:calc -- calc-status-bar.test.tsx calc-selection-mode.test.tsx calc-zoom.test.tsx --maxWorkers=2 (8 tests), typecheck, scoped lint, git diff --check and Vite build. node_modules/.bin/playwright test --config apps/office/playwright.local.config.ts --reporter=list calc/status-controls calc/cell-selection calc/zoom-status --workers=2 passed 8 Chrome checks including 390 and 1280 px. Local Chrome config removed. Keyboard activation retained for browser accessibility."
id_source: "generated"
---
## Summary

Align Calc selection and aggregate status controls with upstream

Audit and correct existing Calc status bar selection mode and aggregate interactions against vendored LibreOffice. Exclude dialogs and file workflows.

## Scope

- In scope: Audit and correct existing Calc status bar selection mode and aggregate interactions against vendored LibreOffice. Exclude dialogs and file workflows.
- Out of scope: unrelated refactors not required for "Align Calc selection and aggregate status controls with upstream".

## Plan

Check selection mode and summary status controls against native Calc and SVX, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior.

## Verify Steps

Trace Calc and SVX status controls. Run targeted Calc status unit tests and browser checks. Run scoped lint, typecheck and whitespace validation.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-12-21T11:58:59.459Z — VERIFY — ok

By: CODER

Note: Verified b8bebed72 with eight targeted Calc unit tests, eight Chrome scenarios, asset comparison, build, typecheck, scoped lint and whitespace checks.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-21T11:58:58.819Z, excerpt_hash=sha256:adfbd53422eeba0a6a9b65db767a4abc2782f2e060dc0f30baeba0144cbf7972

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612211152-2TBD5Y/blueprint/resolved-snapshot.json
- old_digest: e4777734b15e5700d46d866a4dcffeb052bd78dd3a2166c0a59f581ee3fa8959
- current_digest: e4777734b15e5700d46d866a4dcffeb052bd78dd3a2166c0a59f581ee3fa8959
- route_changed: no
- safe_command: agentplane blueprint snapshot 202612211152-2TBD5Y

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202612211152-2TBD5Y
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

Scope: existing selection mode and summary status fields. Evidence: vendor/libreoffice-reference/svx/source/stbctrls/selctrl.cxx and pszctrl.cxx, selectionmenu.ui, functionmenu.ui and Calc statusbar.xml. Two unit regressions reproduced the text select and missing menu roles. Chrome exposed the opening press dismissing the menu, fixed before rerunning. All three SVG files compared byte-for-byte with Colibre Dark. Result: b8bebed72 passed npm run test:calc -- calc-status-bar.test.tsx calc-selection-mode.test.tsx calc-zoom.test.tsx --maxWorkers=2 (8 tests), typecheck, scoped lint, git diff --check and Vite build. node_modules/.bin/playwright test --config apps/office/playwright.local.config.ts --reporter=list calc/status-controls calc/cell-selection calc/zoom-status --workers=2 passed 8 Chrome checks including 390 and 1280 px. Local Chrome config removed. Keyboard activation retained for browser accessibility.

---
id: "202612220320-E0DRQR"
title: "Audit connected toolbar dropdown mouse activation and choice"
result_summary: "Aligned toolbar press, drag selection, split button timing, arrow size and focus in Writer and Calc."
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
  updated_at: "2026-12-22T03:20:30.716Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-12-22T03:35:54.348Z"
  updated_by: "CODER"
  note: "Verified b07ba2d55 with 13 focused unit tests, 9 Chrome checks, typecheck, production build, scoped lint and whitespace checks."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-12-22T03:35:54.846Z"
  updated_by: "EVALUATOR"
  note: "Toolbar popup triggers preserve editor focus on mouse activation and support native press timing."
  evaluated_sha: "b07ba2d5561c9400a6c452d31eb10f91b1b51cf1"
  blueprint_digest: "634cf792adc06527869754646078aadb78612d02bccc6c9712e3966775d7ebc4"
  evidence_refs:
    - ".agentplane/tasks/202612220320-E0DRQR/README.md"
    - ".agentplane/tasks/202612220320-E0DRQR/quality/20261222-033554846-recovery-context/quality-report.json"
    - ".agentplane/tasks/202612220320-E0DRQR/quality/20261222-033554846-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202612220320-E0DRQR/quality/20261222-033554846-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202612220320-E0DRQR/blueprint/resolved-snapshot.json"
    - "apps/office/e2e/shared/toolbar-menu-press.spec.ts"
    - "apps/office/src/framework/browser/presentation/CommandPopupMenu.tsx"
    - "apps/office/src/sc/browser/presentation/ScAutoSumMenu.tsx"
  findings:
    - "Chrome confirmed previously failing press gestures, including the 249/250 ms AutoSum boundary and drag choice."
commit:
  hash: "b07ba2d5561c9400a6c452d31eb10f91b1b51cf1"
  message: "🐛 E0DRQR code: track Writer and Calc toolbar dropdowns from mouse press through selection"
comments:
  -
    author: "CODER"
    body: "Start: inspect toolbar dropdown mouse activation, gesture selection and editor focus."
  -
    author: "CODER"
    body: "Verified: Verified five dropdown controls with 13 focused unit tests and nine Chrome scenarios, including narrow layout and timed hold."
events:
  -
    type: "status"
    at: "2026-12-22T03:20:31.075Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: inspect toolbar dropdown mouse activation, gesture selection and editor focus."
  -
    type: "verify"
    at: "2026-12-22T03:35:54.348Z"
    author: "CODER"
    state: "ok"
    note: "Verified b07ba2d55 with 13 focused unit tests, 9 Chrome checks, typecheck, production build, scoped lint and whitespace checks."
  -
    type: "status"
    at: "2026-12-22T03:37:05.235Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: Verified five dropdown controls with 13 focused unit tests and nine Chrome scenarios, including narrow layout and timed hold."
doc_version: 3
doc_updated_at: "2026-12-22T03:37:05.236Z"
doc_updated_by: "CODER"
description: "Compare Writer and Calc dropdown gestures with LibreOffice toolbar and popup tracking. Correct existing button activation and focus without adding commands."
sections:
  Summary: |-
    Audit connected toolbar dropdown mouse activation and choice

    Compare Writer and Calc dropdown gestures with LibreOffice toolbar and popup tracking. Correct existing button activation and focus without adding commands.
  Scope: |-
    - In scope: Compare Writer and Calc dropdown gestures with LibreOffice toolbar and popup tracking. Correct existing button activation and focus without adding commands.
    - Out of scope: unrelated refactors not required for "Audit connected toolbar dropdown mouse activation and choice".
  Plan: "Check toolbar dropdown mouse activation, gesture selection and editor focus against upstream, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior."
  Verify Steps: "Trace VCL ToolBox and menu mouse handlers. Run targeted toolbar and menu unit and Chrome checks. Run scoped lint, typecheck and whitespace validation."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-12-22T03:35:54.348Z — VERIFY — ok

    By: CODER

    Note: Verified b07ba2d55 with 13 focused unit tests, 9 Chrome checks, typecheck, production build, scoped lint and whitespace checks.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-22T03:35:53.688Z, excerpt_hash=sha256:48f9293d50a43ba54f001c8cdf88cb40e3f102a0dafd6831d390973cc7b955f0

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612220320-E0DRQR/blueprint/resolved-snapshot.json
    - old_digest: 634cf792adc06527869754646078aadb78612d02bccc6c9712e3966775d7ebc4
    - current_digest: 634cf792adc06527869754646078aadb78612d02bccc6c9712e3966775d7ebc4
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202612220320-E0DRQR

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202612220320-E0DRQR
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
  Findings: "ToolBox::MouseButtonDown, ImplDropdownLongClickHdl and MenuFloatingWindow::MouseButtonUp in VCL open dropdowns on press and execute enabled leaf choices on release. TB_DROPDOWNARROWWIDTH adds 11 pixels. Writer and Calc inputwin.cxx distinguish dropdown-only Functions and split AutoSum. CharmapPopup::initialize specifies dropdown-only. Before b07ba2d55 Chrome found no menu while holding Field, Conditional, Symbol and the AutoSum arrow, nor at 250 ms on Sum. New checks cover return focus, release, drag selection, cancellation, keyboard input and actual glyph bounds. No picker dialog or document I/O changes. Ran test:writer WriterFormulaToolbar.test WriterCommandToolbar.test (8), test:calc calc-character-map.test calc-autosum-menu.test calc-conditional-format.test filtered for toolbar favorites, AutoSum, filtered SUBTOTAL and conditional commands (5). Vite build and Chrome toolbar-menu-press, writer-table-navigation and calc/formula-bar formula toolbar cases plus calc/formatting-toolbar native cell formatting toolbar cases (9 passed). Temporary Chrome config removed. Typecheck, scoped ESLint, Prettier and git diff --cached --check passed."
id_source: "generated"
---
## Summary

Audit connected toolbar dropdown mouse activation and choice

Compare Writer and Calc dropdown gestures with LibreOffice toolbar and popup tracking. Correct existing button activation and focus without adding commands.

## Scope

- In scope: Compare Writer and Calc dropdown gestures with LibreOffice toolbar and popup tracking. Correct existing button activation and focus without adding commands.
- Out of scope: unrelated refactors not required for "Audit connected toolbar dropdown mouse activation and choice".

## Plan

Check toolbar dropdown mouse activation, gesture selection and editor focus against upstream, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior.

## Verify Steps

Trace VCL ToolBox and menu mouse handlers. Run targeted toolbar and menu unit and Chrome checks. Run scoped lint, typecheck and whitespace validation.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-12-22T03:35:54.348Z — VERIFY — ok

By: CODER

Note: Verified b07ba2d55 with 13 focused unit tests, 9 Chrome checks, typecheck, production build, scoped lint and whitespace checks.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-22T03:35:53.688Z, excerpt_hash=sha256:48f9293d50a43ba54f001c8cdf88cb40e3f102a0dafd6831d390973cc7b955f0

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612220320-E0DRQR/blueprint/resolved-snapshot.json
- old_digest: 634cf792adc06527869754646078aadb78612d02bccc6c9712e3966775d7ebc4
- current_digest: 634cf792adc06527869754646078aadb78612d02bccc6c9712e3966775d7ebc4
- route_changed: no
- safe_command: agentplane blueprint snapshot 202612220320-E0DRQR

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202612220320-E0DRQR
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

ToolBox::MouseButtonDown, ImplDropdownLongClickHdl and MenuFloatingWindow::MouseButtonUp in VCL open dropdowns on press and execute enabled leaf choices on release. TB_DROPDOWNARROWWIDTH adds 11 pixels. Writer and Calc inputwin.cxx distinguish dropdown-only Functions and split AutoSum. CharmapPopup::initialize specifies dropdown-only. Before b07ba2d55 Chrome found no menu while holding Field, Conditional, Symbol and the AutoSum arrow, nor at 250 ms on Sum. New checks cover return focus, release, drag selection, cancellation, keyboard input and actual glyph bounds. No picker dialog or document I/O changes. Ran test:writer WriterFormulaToolbar.test WriterCommandToolbar.test (8), test:calc calc-character-map.test calc-autosum-menu.test calc-conditional-format.test filtered for toolbar favorites, AutoSum, filtered SUBTOTAL and conditional commands (5). Vite build and Chrome toolbar-menu-press, writer-table-navigation and calc/formula-bar formula toolbar cases plus calc/formatting-toolbar native cell formatting toolbar cases (9 passed). Temporary Chrome config removed. Typecheck, scoped ESLint, Prettier and git diff --cached --check passed.

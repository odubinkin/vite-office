---
id: "202612211059-3R84YD"
title: "Audit shared menu travel, dismissal and editor focus"
result_summary: "Aligned popup scrolling, highlight and keyboard movement across Writer and Calc."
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
  updated_at: "2026-12-21T10:59:51.254Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-12-21T11:06:34.359Z"
  updated_by: "CODER"
  note: "Verified d098da1c6 with 157 targeted unit checks and 16 Chrome tests, typecheck, build, scoped lint and whitespace."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-12-21T11:06:34.864Z"
  updated_by: "EVALUATOR"
  note: "Keyboard navigation now respects the native scrollable menu boundaries."
  evaluated_sha: "d098da1c62223e3f765fdcc0dd635b7c4100e43d"
  blueprint_digest: "b50e70d64e3457f563f5b2fe0a6cfdfe5db204170f1753bb327a1f3a03d69b3a"
  evidence_refs:
    - ".agentplane/tasks/202612211059-3R84YD/README.md"
    - ".agentplane/tasks/202612211059-3R84YD/quality/20261221-110634864-recovery-context/quality-report.json"
    - ".agentplane/tasks/202612211059-3R84YD/quality/20261221-110634864-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202612211059-3R84YD/quality/20261221-110634864-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202612211059-3R84YD/blueprint/resolved-snapshot.json"
    - "apps/office/e2e/shared/menu-travel.spec.ts"
    - "apps/office/src/framework/browser/presentation/CommandMenuBar-keyboard-ownership.test.tsx"
  findings:
    - "Short menu wrapping and visibility of disabled rows in clipped menus are covered."
commit:
  hash: "d098da1c62223e3f765fdcc0dd635b7c4100e43d"
  message: "🐛 3R84YD code: keep Writer and Calc keyboard highlights visible within scrollable menus"
comments:
  -
    author: "CODER"
    body: "Start: inspect shared menu navigation and restoration of focus after dismissal."
  -
    author: "CODER"
    body: "Verified: scrollable and short menu navigation passed focused unit and browser scenarios in both suites."
events:
  -
    type: "status"
    at: "2026-12-21T10:59:51.612Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: inspect shared menu navigation and restoration of focus after dismissal."
  -
    type: "verify"
    at: "2026-12-21T11:06:34.359Z"
    author: "CODER"
    state: "ok"
    note: "Verified d098da1c6 with 157 targeted unit checks and 16 Chrome tests, typecheck, build, scoped lint and whitespace."
  -
    type: "status"
    at: "2026-12-21T11:07:46.678Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: scrollable and short menu navigation passed focused unit and browser scenarios in both suites."
doc_version: 3
doc_updated_at: "2026-12-21T11:07:46.678Z"
doc_updated_by: "CODER"
description: "Compare connected Writer and Calc menu bar and popup interactions with VCL. Fix reproduced navigation, submenu or dismissal mismatches without adding commands or changing dialogs and file flows."
sections:
  Summary: |-
    Audit shared menu travel, dismissal and editor focus

    Compare connected Writer and Calc menu bar and popup interactions with VCL. Fix reproduced navigation, submenu or dismissal mismatches without adding commands or changing dialogs and file flows.
  Scope: |-
    - In scope: Compare connected Writer and Calc menu bar and popup interactions with VCL. Fix reproduced navigation, submenu or dismissal mismatches without adding commands or changing dialogs and file flows.
    - Out of scope: unrelated refactors not required for "Audit shared menu travel, dismissal and editor focus".
  Plan: "Check menu navigation, nested popup dismissal and editor focus in both suites against native VCL, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior."
  Verify Steps: "Trace VCL menu handlers. Run targeted shared menu unit tests and Writer and Calc browser checks. Run scoped lint, typecheck and whitespace validation."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-12-21T11:06:34.359Z — VERIFY — ok

    By: CODER

    Note: Verified d098da1c6 with 157 targeted unit checks and 16 Chrome tests, typecheck, build, scoped lint and whitespace.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-21T11:06:33.716Z, excerpt_hash=sha256:a695b8a686f750a065fddab08249f2d18576e73b827eef9a313b517262316f0e

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612211059-3R84YD/blueprint/resolved-snapshot.json
    - old_digest: b50e70d64e3457f563f5b2fe0a6cfdfe5db204170f1753bb327a1f3a03d69b3a
    - current_digest: b50e70d64e3457f563f5b2fe0a6cfdfe5db204170f1753bb327a1f3a03d69b3a
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202612211059-3R84YD

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202612211059-3R84YD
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
    Scope covers Writer and Calc root, nested and standalone popup movement. Native MenuFloatingWindow::ImplCursorUpDown in vcl/source/window/menufloatingwindow.cxx scrolls a selectable row into view, including disabled entries by default, and wraps only when the popup fits or has no selection. ChangeHighlightItem tracks pointer highlighting independently of keyboard focus. Before d098da1c6 the final disabled Edit entry in both applications had visibility ratio zero and the Calc sheet popup wrapped past the end. Tests cover mixed mouse and keyboard input and keep direct child events separate from the current focus owner.

    Command from apps/office was npm run test:shared -- CommandMenuBar menubar-overflow.test.tsx --maxWorkers=2 and npm run test:writer -- native-popup-delay.test.tsx native-popup-highlight.test.tsx native-disabled-popup.test.tsx native-popup-mouse.test.tsx native-empty-popup.test.tsx native-command-popup.test.tsx --maxWorkers=2
    Result pass. Evidence was 96 shared and 61 Writer unit checks, including empty submenus, disabled selection, short menu wrapping, focus restoration and timed pointer changes.
    Command from root was node_modules/.bin/playwright test --config apps/office/playwright.local.config.ts --reporter=list shared/menu-travel calc/sheet-context-menu writer-native-context-menu writer-native-disabled-menubar writer-submenu-keyboard writer-menu-saved-focus --workers=2
    Result pass. Evidence was 16 Chrome scenarios, including both directions through every Edit and sheet context menu row at 340px height. Temporary Chrome channel override removed.
    Commands from apps/office included npm run typecheck, ../../node_modules/.bin/vite build and ../../node_modules/.bin/eslint on all five changed files with --max-warnings 0. Ran git diff --cached --check at root.
    Result pass. Evidence was successful typecheck, build, scoped lint and whitespace. Full suite excluded by request.
id_source: "generated"
---
## Summary

Audit shared menu travel, dismissal and editor focus

Compare connected Writer and Calc menu bar and popup interactions with VCL. Fix reproduced navigation, submenu or dismissal mismatches without adding commands or changing dialogs and file flows.

## Scope

- In scope: Compare connected Writer and Calc menu bar and popup interactions with VCL. Fix reproduced navigation, submenu or dismissal mismatches without adding commands or changing dialogs and file flows.
- Out of scope: unrelated refactors not required for "Audit shared menu travel, dismissal and editor focus".

## Plan

Check menu navigation, nested popup dismissal and editor focus in both suites against native VCL, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior.

## Verify Steps

Trace VCL menu handlers. Run targeted shared menu unit tests and Writer and Calc browser checks. Run scoped lint, typecheck and whitespace validation.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-12-21T11:06:34.359Z — VERIFY — ok

By: CODER

Note: Verified d098da1c6 with 157 targeted unit checks and 16 Chrome tests, typecheck, build, scoped lint and whitespace.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-21T11:06:33.716Z, excerpt_hash=sha256:a695b8a686f750a065fddab08249f2d18576e73b827eef9a313b517262316f0e

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612211059-3R84YD/blueprint/resolved-snapshot.json
- old_digest: b50e70d64e3457f563f5b2fe0a6cfdfe5db204170f1753bb327a1f3a03d69b3a
- current_digest: b50e70d64e3457f563f5b2fe0a6cfdfe5db204170f1753bb327a1f3a03d69b3a
- route_changed: no
- safe_command: agentplane blueprint snapshot 202612211059-3R84YD

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202612211059-3R84YD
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

Scope covers Writer and Calc root, nested and standalone popup movement. Native MenuFloatingWindow::ImplCursorUpDown in vcl/source/window/menufloatingwindow.cxx scrolls a selectable row into view, including disabled entries by default, and wraps only when the popup fits or has no selection. ChangeHighlightItem tracks pointer highlighting independently of keyboard focus. Before d098da1c6 the final disabled Edit entry in both applications had visibility ratio zero and the Calc sheet popup wrapped past the end. Tests cover mixed mouse and keyboard input and keep direct child events separate from the current focus owner.

Command from apps/office was npm run test:shared -- CommandMenuBar menubar-overflow.test.tsx --maxWorkers=2 and npm run test:writer -- native-popup-delay.test.tsx native-popup-highlight.test.tsx native-disabled-popup.test.tsx native-popup-mouse.test.tsx native-empty-popup.test.tsx native-command-popup.test.tsx --maxWorkers=2
Result pass. Evidence was 96 shared and 61 Writer unit checks, including empty submenus, disabled selection, short menu wrapping, focus restoration and timed pointer changes.
Command from root was node_modules/.bin/playwright test --config apps/office/playwright.local.config.ts --reporter=list shared/menu-travel calc/sheet-context-menu writer-native-context-menu writer-native-disabled-menubar writer-submenu-keyboard writer-menu-saved-focus --workers=2
Result pass. Evidence was 16 Chrome scenarios, including both directions through every Edit and sheet context menu row at 340px height. Temporary Chrome channel override removed.
Commands from apps/office included npm run typecheck, ../../node_modules/.bin/vite build and ../../node_modules/.bin/eslint on all five changed files with --max-warnings 0. Ran git diff --cached --check at root.
Result pass. Evidence was successful typecheck, build, scoped lint and whitespace. Full suite excluded by request.

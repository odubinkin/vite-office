---
id: "202612211452-T9NS8T"
title: "Review mounted toolbar presentation and overflow"
result_summary: "Aligned Writer and Calc docked toolbars with native clipping and overflow command behavior."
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
  updated_at: "2026-12-21T14:52:40.973Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-12-21T15:06:18.302Z"
  updated_by: "CODER"
  note: "Verified 380ea6a2d against VCL ToolBox with 18 targeted unit and 39 Chrome checks plus build, typecheck, lint and whitespace."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-12-21T15:06:18.786Z"
  updated_by: "EVALUATOR"
  note: "Mounted command rows preserve toolbar actions through overflow."
  evaluated_sha: "380ea6a2d63776e2e7f13790f32076a6da16f618"
  blueprint_digest: "73cf4e6243eb49e56251df8040ff7299a9f1c7d5c0c888677b865e4b5915e851"
  evidence_refs:
    - ".agentplane/tasks/202612211452-T9NS8T/README.md"
    - ".agentplane/tasks/202612211452-T9NS8T/quality/20261221-150618786-recovery-context/quality-report.json"
    - ".agentplane/tasks/202612211452-T9NS8T/quality/20261221-150618786-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202612211452-T9NS8T/quality/20261221-150618786-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202612211452-T9NS8T/blueprint/resolved-snapshot.json"
    - "apps/office/e2e/shared/toolbar-navigation.spec.ts"
    - "apps/office/src/framework/browser/presentation/ToolbarOverflow.tsx"
  findings:
    - "Whole split controls and native menu focus verified at narrow and desktop widths."
commit:
  hash: "380ea6a2d63776e2e7f13790f32076a6da16f618"
  message: "🐛 T9NS8T code: align docked toolbar clipping and menu travel with VCL"
comments:
  -
    author: "CODER"
    body: "Start: inspect toolbar display and clipped command access."
  -
    author: "CODER"
    body: "Verified: Whole toolbar controls, overflow commands and menu travel passed 18 focused unit and 39 Chrome checks, lint, build and typecheck."
events:
  -
    type: "status"
    at: "2026-12-21T14:52:41.334Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: inspect toolbar display and clipped command access."
  -
    type: "verify"
    at: "2026-12-21T15:06:18.302Z"
    author: "CODER"
    state: "ok"
    note: "Verified 380ea6a2d against VCL ToolBox with 18 targeted unit and 39 Chrome checks plus build, typecheck, lint and whitespace."
  -
    type: "status"
    at: "2026-12-21T15:07:27.548Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: Whole toolbar controls, overflow commands and menu travel passed 18 focused unit and 39 Chrome checks, lint, build and typecheck."
doc_version: 3
doc_updated_at: "2026-12-21T15:07:27.548Z"
doc_updated_by: "CODER"
description: "Check Writer and Calc connected toolbars against upstream ToolBox behavior for clipped controls, command images and popup access. Correct observed mismatches without adding commands or changing dialogues or file workflows."
sections:
  Summary: |-
    Review mounted toolbar presentation and overflow

    Check Writer and Calc connected toolbars against upstream ToolBox behavior for clipped controls, command images and popup access. Correct observed mismatches without adding commands or changing dialogues or file workflows.
  Scope: |-
    - In scope: Check Writer and Calc connected toolbars against upstream ToolBox behavior for clipped controls, command images and popup access. Correct observed mismatches without adding commands or changing dialogues or file workflows.
    - Out of scope: unrelated refactors not required for "Review mounted toolbar presentation and overflow".
  Plan: "Check connected Writer and Calc toolbar presentation, clipping and popup access against native VCL, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior."
  Verify Steps: "Trace ToolBox clipping, images and command popup handlers. Run targeted shared toolbar unit tests and Writer and Calc browser checks. Run scoped lint, typecheck and whitespace validation."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-12-21T15:06:18.302Z — VERIFY — ok

    By: CODER

    Note: Verified 380ea6a2d against VCL ToolBox with 18 targeted unit and 39 Chrome checks plus build, typecheck, lint and whitespace.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-21T15:06:17.673Z, excerpt_hash=sha256:97b9a572b4acd825ecdccfb2a252a92a237316885a70534a83adc2b5b912aa12

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612211452-T9NS8T/blueprint/resolved-snapshot.json
    - old_digest: 73cf4e6243eb49e56251df8040ff7299a9f1c7d5c0c888677b865e4b5915e851
    - current_digest: 73cf4e6243eb49e56251df8040ff7299a9f1c7d5c0c888677b865e4b5915e851
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202612211452-T9NS8T

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202612211452-T9NS8T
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
  Findings: "VCL toolbox2.cxx UpdateCustomMenu and ImplCustomMenuListener use clipped items in command order with current images, check state and enablement. toolbox.cxx ImplOpenItem and ImplChangeHighlightUpDn route navigation through the menu indicator. At 390px Writer and Calc standard rows were 669px and 637px, while formatting wrapped onto multiple lines. Commit 380ea6a2d keeps whole placements on a single row and routes clipped controls to their original handlers. Checked before and after Writer screenshots, real page break at a mid-word caret, combo list bounds, menu resize and split actions. Passed vite build, npm run typecheck, scoped eslint, git diff --cached --check, npm run test:shared -- OfficeWorkspaceHeader.test.tsx CommandToolbar.test.tsx menubar-overflow.test.tsx CommandMenuBar-keyboard-ownership.test.tsx --maxWorkers=1 (18) and targeted Playwright Chrome (39) shared/toolbar-navigation shared/icon-tooltips shared/popup-pointer writer-table-navigation writer-numbering-toolbar writer-font-sizing calc/standard-toolbar calc/formatting-toolbar calc/font-size calc/colors calc/borders. A previous run overlapped an asset rebuild and failed navigation. All 39 passed against the stable build. Removed the temporary browser configuration. No new commands or file workflow changes."
id_source: "generated"
---
## Summary

Review mounted toolbar presentation and overflow

Check Writer and Calc connected toolbars against upstream ToolBox behavior for clipped controls, command images and popup access. Correct observed mismatches without adding commands or changing dialogues or file workflows.

## Scope

- In scope: Check Writer and Calc connected toolbars against upstream ToolBox behavior for clipped controls, command images and popup access. Correct observed mismatches without adding commands or changing dialogues or file workflows.
- Out of scope: unrelated refactors not required for "Review mounted toolbar presentation and overflow".

## Plan

Check connected Writer and Calc toolbar presentation, clipping and popup access against native VCL, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior.

## Verify Steps

Trace ToolBox clipping, images and command popup handlers. Run targeted shared toolbar unit tests and Writer and Calc browser checks. Run scoped lint, typecheck and whitespace validation.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-12-21T15:06:18.302Z — VERIFY — ok

By: CODER

Note: Verified 380ea6a2d against VCL ToolBox with 18 targeted unit and 39 Chrome checks plus build, typecheck, lint and whitespace.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-21T15:06:17.673Z, excerpt_hash=sha256:97b9a572b4acd825ecdccfb2a252a92a237316885a70534a83adc2b5b912aa12

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612211452-T9NS8T/blueprint/resolved-snapshot.json
- old_digest: 73cf4e6243eb49e56251df8040ff7299a9f1c7d5c0c888677b865e4b5915e851
- current_digest: 73cf4e6243eb49e56251df8040ff7299a9f1c7d5c0c888677b865e4b5915e851
- route_changed: no
- safe_command: agentplane blueprint snapshot 202612211452-T9NS8T

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202612211452-T9NS8T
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

VCL toolbox2.cxx UpdateCustomMenu and ImplCustomMenuListener use clipped items in command order with current images, check state and enablement. toolbox.cxx ImplOpenItem and ImplChangeHighlightUpDn route navigation through the menu indicator. At 390px Writer and Calc standard rows were 669px and 637px, while formatting wrapped onto multiple lines. Commit 380ea6a2d keeps whole placements on a single row and routes clipped controls to their original handlers. Checked before and after Writer screenshots, real page break at a mid-word caret, combo list bounds, menu resize and split actions. Passed vite build, npm run typecheck, scoped eslint, git diff --cached --check, npm run test:shared -- OfficeWorkspaceHeader.test.tsx CommandToolbar.test.tsx menubar-overflow.test.tsx CommandMenuBar-keyboard-ownership.test.tsx --maxWorkers=1 (18) and targeted Playwright Chrome (39) shared/toolbar-navigation shared/icon-tooltips shared/popup-pointer writer-table-navigation writer-numbering-toolbar writer-font-sizing calc/standard-toolbar calc/formatting-toolbar calc/font-size calc/colors calc/borders. A previous run overlapped an asset rebuild and failed navigation. All 39 passed against the stable build. Removed the temporary browser configuration. No new commands or file workflow changes.

---
id: "202612212301-GF3EYW"
title: "Audit connected font toolbar selection and keyboard handling"
result_summary: "Aligned font family and size keyboard handling and missing font warnings in Writer and Calc."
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
  updated_at: "2026-12-21T23:01:09.905Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-12-21T23:07:29.044Z"
  updated_by: "CODER"
  note: "Verified 4b2d7b460 with 26 targeted tests and 14 Chrome checks including selection retention, Undo, history and preview on two widths. Typecheck, lint and build passed."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-12-21T23:07:29.537Z"
  updated_by: "EVALUATOR"
  note: "Font controls preserve draft selection and honor native travel, acceptance and missing font behavior."
  evaluated_sha: "4b2d7b460c6a227a948b0f6582c929e37eac37da"
  blueprint_digest: "cbf0de24f03864bb833cbe5263d8cfc22c014363ea2342779c502673ab742d1a"
  evidence_refs:
    - ".agentplane/tasks/202612212301-GF3EYW/README.md"
    - ".agentplane/tasks/202612212301-GF3EYW/quality/20261221-230729537-recovery-context/quality-report.json"
    - ".agentplane/tasks/202612212301-GF3EYW/quality/20261221-230729537-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202612212301-GF3EYW/quality/20261221-230729537-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202612212301-GF3EYW/blueprint/resolved-snapshot.json"
    - "apps/office/e2e/shared/toolbar-navigation.spec.ts"
    - "apps/office/src/svx/browser/tbxctrls/FontNameBox.test.tsx"
  findings:
    - "Both editors accept typed replacements with an open dropdown, keep selected content and allow immediate Undo."
commit:
  hash: "4b2d7b460c6a227a948b0f6582c929e37eac37da"
  message: "🐛 GF3EYW code: align font combo travel, typed size acceptance and missing font warnings"
comments:
  -
    author: "CODER"
    body: "Start: inspect Writer and Calc font toolbar selection, input and focus."
  -
    author: "CODER"
    body: "Verified: Passed 26 targeted tests and 14 Chrome font scenarios plus build, lint and typecheck."
events:
  -
    type: "status"
    at: "2026-12-21T23:01:10.262Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: inspect Writer and Calc font toolbar selection, input and focus."
  -
    type: "verify"
    at: "2026-12-21T23:07:29.044Z"
    author: "CODER"
    state: "ok"
    note: "Verified 4b2d7b460 with 26 targeted tests and 14 Chrome checks including selection retention, Undo, history and preview on two widths. Typecheck, lint and build passed."
  -
    type: "status"
    at: "2026-12-21T23:08:37.467Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: Passed 26 targeted tests and 14 Chrome font scenarios plus build, lint and typecheck."
doc_version: 3
doc_updated_at: "2026-12-21T23:08:37.467Z"
doc_updated_by: "CODER"
description: "Compare Writer and Calc font family and size controls against native toolbar handlers. Repair confirmed input, selection and focus mismatches without expanding command coverage."
sections:
  Summary: |-
    Audit connected font toolbar selection and keyboard handling

    Compare Writer and Calc font family and size controls against native toolbar handlers. Repair confirmed input, selection and focus mismatches without expanding command coverage.
  Scope: |-
    - In scope: Compare Writer and Calc font family and size controls against native toolbar handlers. Repair confirmed input, selection and focus mismatches without expanding command coverage.
    - Out of scope: unrelated refactors not required for "Audit connected font toolbar selection and keyboard handling".
  Plan: "Check Writer and Calc font toolbar selection, input and focus against upstream, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior."
  Verify Steps: "Trace native font toolbar handlers and connected controls. Run targeted font toolbar and browser checks. Run scoped lint, typecheck and whitespace validation."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-12-21T23:07:29.044Z — VERIFY — ok

    By: CODER

    Note: Verified 4b2d7b460 with 26 targeted tests and 14 Chrome checks including selection retention, Undo, history and preview on two widths. Typecheck, lint and build passed.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-21T23:07:28.405Z, excerpt_hash=sha256:fc18c0c4f13e6a57541f9ff6b5c5bc4c2aa5477a81987de0a6747b27692b95b2

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612212301-GF3EYW/blueprint/resolved-snapshot.json
    - old_digest: cbf0de24f03864bb833cbe5263d8cfc22c014363ea2342779c502673ab742d1a
    - current_digest: cbf0de24f03864bb833cbe5263d8cfc22c014363ea2342779c502673ab742d1a
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202612212301-GF3EYW

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202612212301-GF3EYW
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
  Findings: "Traced VCL combobox.cxx and imp_listbox.cxx travel, SvxFontSizeBox_Base in tbunocontroller.cxx and SvxFontNameBox_Base in tbcontrl.cxx. Four new Chrome checks failed initially. Size arrows now update selected text without dispatch, Tab accepts that draft and Enter accepts custom text even with the list open. Alt arrows toggle both popups and PageUp/Down use visible options. Updated MRU tests to reach the top using successive pages. Missing accepted families use the native warning text and italic styling after inventory publication. npm run test:shared -- native-font-size-box.test FontNameBox.test ComboBox.test (22) and npm run test:writer -- FontCommandSelects.test (4) passed. Vite build and Chrome Playwright shared/toolbar-navigation.spec shared/font-mru.spec shared/font-name-preview.spec filtered by font|Font passed 14 cases. Temporary Chrome channel config removed. Typecheck, scoped ESLint, Prettier and git diff --check passed."
id_source: "generated"
---
## Summary

Audit connected font toolbar selection and keyboard handling

Compare Writer and Calc font family and size controls against native toolbar handlers. Repair confirmed input, selection and focus mismatches without expanding command coverage.

## Scope

- In scope: Compare Writer and Calc font family and size controls against native toolbar handlers. Repair confirmed input, selection and focus mismatches without expanding command coverage.
- Out of scope: unrelated refactors not required for "Audit connected font toolbar selection and keyboard handling".

## Plan

Check Writer and Calc font toolbar selection, input and focus against upstream, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior.

## Verify Steps

Trace native font toolbar handlers and connected controls. Run targeted font toolbar and browser checks. Run scoped lint, typecheck and whitespace validation.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-12-21T23:07:29.044Z — VERIFY — ok

By: CODER

Note: Verified 4b2d7b460 with 26 targeted tests and 14 Chrome checks including selection retention, Undo, history and preview on two widths. Typecheck, lint and build passed.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-21T23:07:28.405Z, excerpt_hash=sha256:fc18c0c4f13e6a57541f9ff6b5c5bc4c2aa5477a81987de0a6747b27692b95b2

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612212301-GF3EYW/blueprint/resolved-snapshot.json
- old_digest: cbf0de24f03864bb833cbe5263d8cfc22c014363ea2342779c502673ab742d1a
- current_digest: cbf0de24f03864bb833cbe5263d8cfc22c014363ea2342779c502673ab742d1a
- route_changed: no
- safe_command: agentplane blueprint snapshot 202612212301-GF3EYW

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202612212301-GF3EYW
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

Traced VCL combobox.cxx and imp_listbox.cxx travel, SvxFontSizeBox_Base in tbunocontroller.cxx and SvxFontNameBox_Base in tbcontrl.cxx. Four new Chrome checks failed initially. Size arrows now update selected text without dispatch, Tab accepts that draft and Enter accepts custom text even with the list open. Alt arrows toggle both popups and PageUp/Down use visible options. Updated MRU tests to reach the top using successive pages. Missing accepted families use the native warning text and italic styling after inventory publication. npm run test:shared -- native-font-size-box.test FontNameBox.test ComboBox.test (22) and npm run test:writer -- FontCommandSelects.test (4) passed. Vite build and Chrome Playwright shared/toolbar-navigation.spec shared/font-mru.spec shared/font-name-preview.spec filtered by font|Font passed 14 cases. Temporary Chrome channel config removed. Typecheck, scoped ESLint, Prettier and git diff --check passed.

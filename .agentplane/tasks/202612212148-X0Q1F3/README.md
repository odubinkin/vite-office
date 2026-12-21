---
id: "202612212148-X0Q1F3"
title: "Audit mounted Writer and Calc toolbar icon rendering"
result_summary: "Aligned Writer Find and shared sidebar images with Colibre."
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
  updated_at: "2026-12-21T21:48:54.642Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-12-21T21:53:11.298Z"
  updated_by: "CODER"
  note: "Verified 56fc1a105 with 8 focused Chrome cases, 1 targeted Vitest and binary comparison of the 5 images. Build, lint and typecheck passed."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-12-21T21:53:11.788Z"
  updated_by: "EVALUATOR"
  note: "Find and More Options now use the original Colibre assets and native sizes."
  evaluated_sha: "56fc1a1055f759f64167f4ed735d982ecbd1457b"
  blueprint_digest: "6f0d442f8d63e33a36e7213c36fc4e020821717b016642b1ee7063670a358fd1"
  evidence_refs:
    - ".agentplane/tasks/202612212148-X0Q1F3/README.md"
    - ".agentplane/tasks/202612212148-X0Q1F3/quality/20261221-215311788-recovery-context/quality-report.json"
    - ".agentplane/tasks/202612212148-X0Q1F3/quality/20261221-215311788-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202612212148-X0Q1F3/quality/20261221-215311788-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202612212148-X0Q1F3/blueprint/resolved-snapshot.json"
    - "apps/office/e2e/writer-search-toolbar.spec.ts"
    - "apps/office/e2e/shared/command-images.ts"
    - "apps/office/e2e/calc/formatting-toolbar.spec.ts"
  findings:
    - "Generic SVG tests did not distinguish substitute drawings from bundled images. Assertions now decode resources and measure actual extents."
commit:
  hash: "56fc1a1055f759f64167f4ed735d982ecbd1457b"
  message: "🐛 X0Q1F3 code: use Colibre images on Writer Find and shared sidebar options"
comments:
  -
    author: "CODER"
    body: "Start: inspect Writer and Calc mounted toolbar images and text at regular and narrow widths."
  -
    author: "CODER"
    body: "Verified: Eight focused Chrome cases and a Writer Find test passed with exact upstream images and toolbar focus."
events:
  -
    type: "status"
    at: "2026-12-21T21:48:55.000Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: inspect Writer and Calc mounted toolbar images and text at regular and narrow widths."
  -
    type: "verify"
    at: "2026-12-21T21:53:11.298Z"
    author: "CODER"
    state: "ok"
    note: "Verified 56fc1a105 with 8 focused Chrome cases, 1 targeted Vitest and binary comparison of the 5 images. Build, lint and typecheck passed."
  -
    type: "status"
    at: "2026-12-21T21:54:20.083Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: Eight focused Chrome cases and a Writer Find test passed with exact upstream images and toolbar focus."
doc_version: 3
doc_updated_at: "2026-12-21T21:54:20.084Z"
doc_updated_by: "CODER"
description: "Inspect connected toolbars at regular and narrow widths, including contextual controls. Compare visible labels, image assets and button rendering with LibreOffice and fix confirmed fallback mismatches without adding commands."
sections:
  Summary: |-
    Audit mounted Writer and Calc toolbar icon rendering

    Inspect connected toolbars at regular and narrow widths, including contextual controls. Compare visible labels, image assets and button rendering with LibreOffice and fix confirmed fallback mismatches without adding commands.
  Scope: |-
    - In scope: Inspect connected toolbars at regular and narrow widths, including contextual controls. Compare visible labels, image assets and button rendering with LibreOffice and fix confirmed fallback mismatches without adding commands.
    - Out of scope: unrelated refactors not required for "Audit mounted Writer and Calc toolbar icon rendering".
  Plan: "Check Writer and Calc mounted toolbar images and text at regular and narrow widths against upstream, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior."
  Verify Steps: "Trace LibreOffice toolbar configurations and icon themes. Run targeted Writer and Calc toolbar rendering and browser checks. Run scoped lint, typecheck and whitespace validation."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-12-21T21:53:11.298Z — VERIFY — ok

    By: CODER

    Note: Verified 56fc1a105 with 8 focused Chrome cases, 1 targeted Vitest and binary comparison of the 5 images. Build, lint and typecheck passed.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-21T21:53:10.661Z, excerpt_hash=sha256:66d86be5c88fe166ef215b7b6955a8e7184fedca3cdb74f67b14bc620044411d

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612212148-X0Q1F3/blueprint/resolved-snapshot.json
    - old_digest: 6f0d442f8d63e33a36e7213c36fc4e020821717b016642b1ee7063670a358fd1
    - current_digest: 6f0d442f8d63e33a36e7213c36fc4e020821717b016642b1ee7063670a358fd1
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202612212148-X0Q1F3

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202612212148-X0Q1F3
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
  Findings: "Probed mounted Writer and Calc buttons at widths 1650 and 390 including Writer table and Find. Standard and formatting command images were present. Writer Find used generic Lucide shapes and the shared sidebar panel used an ellipsis. sw/uiconfig/swriter/toolbar/findbar.xml and GenericCommands.xcu designate four image buttons and a text Find All. Colibre links ExitSearch to ClosePreview. sfx2/uiconfig/ui/panel.ui specifies symphony/morebutton. Compared all five SVGs byte for byte with the pinned sources. Eight focused Chrome cases passed for Writer Find, Writer Paragraph and Table panels at both widths 1280 and 390, Calc Number Format and both suites' narrow toolbar traversal. Temporary probe and local config removed. One focused WriterSearchPreferences test, Vite build, scoped lint, typecheck and diff checks passed."
id_source: "generated"
---
## Summary

Audit mounted Writer and Calc toolbar icon rendering

Inspect connected toolbars at regular and narrow widths, including contextual controls. Compare visible labels, image assets and button rendering with LibreOffice and fix confirmed fallback mismatches without adding commands.

## Scope

- In scope: Inspect connected toolbars at regular and narrow widths, including contextual controls. Compare visible labels, image assets and button rendering with LibreOffice and fix confirmed fallback mismatches without adding commands.
- Out of scope: unrelated refactors not required for "Audit mounted Writer and Calc toolbar icon rendering".

## Plan

Check Writer and Calc mounted toolbar images and text at regular and narrow widths against upstream, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior.

## Verify Steps

Trace LibreOffice toolbar configurations and icon themes. Run targeted Writer and Calc toolbar rendering and browser checks. Run scoped lint, typecheck and whitespace validation.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-12-21T21:53:11.298Z — VERIFY — ok

By: CODER

Note: Verified 56fc1a105 with 8 focused Chrome cases, 1 targeted Vitest and binary comparison of the 5 images. Build, lint and typecheck passed.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-21T21:53:10.661Z, excerpt_hash=sha256:66d86be5c88fe166ef215b7b6955a8e7184fedca3cdb74f67b14bc620044411d

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612212148-X0Q1F3/blueprint/resolved-snapshot.json
- old_digest: 6f0d442f8d63e33a36e7213c36fc4e020821717b016642b1ee7063670a358fd1
- current_digest: 6f0d442f8d63e33a36e7213c36fc4e020821717b016642b1ee7063670a358fd1
- route_changed: no
- safe_command: agentplane blueprint snapshot 202612212148-X0Q1F3

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202612212148-X0Q1F3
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

Probed mounted Writer and Calc buttons at widths 1650 and 390 including Writer table and Find. Standard and formatting command images were present. Writer Find used generic Lucide shapes and the shared sidebar panel used an ellipsis. sw/uiconfig/swriter/toolbar/findbar.xml and GenericCommands.xcu designate four image buttons and a text Find All. Colibre links ExitSearch to ClosePreview. sfx2/uiconfig/ui/panel.ui specifies symphony/morebutton. Compared all five SVGs byte for byte with the pinned sources. Eight focused Chrome cases passed for Writer Find, Writer Paragraph and Table panels at both widths 1280 and 390, Calc Number Format and both suites' narrow toolbar traversal. Temporary probe and local config removed. One focused WriterSearchPreferences test, Vite build, scoped lint, typecheck and diff checks passed.

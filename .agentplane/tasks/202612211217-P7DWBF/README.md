---
id: "202612211217-P7DWBF"
title: "Align remaining Writer and Calc standard toolbar imagery and dropdown affordances"
result_summary: "Bundled original command icons, restored drag selection and canceled persistent Calc brush on Escape."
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
  updated_at: "2026-12-21T12:17:15.454Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-12-21T12:26:31.010Z"
  updated_by: "CODER"
  note: "Verified 9f7b013aa with 14 focused Chrome cases, 14 unit cases, typecheck, asset comparison, scoped lint and build."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-12-21T12:26:32.695Z"
  updated_by: "EVALUATOR"
  note: "Standard toolbar images, picker gestures and paintbrush cancellation validated."
  evaluated_sha: "9f7b013aac6c03f9f9dc2675aabe4b09b68ebc1a"
  blueprint_digest: "3a1e5373d5bdb70c2ea698b91ac7bd0a70d46ca20128e07f2f807ac1c9c6faa8"
  evidence_refs:
    - ".agentplane/tasks/202612211217-P7DWBF/README.md"
    - ".agentplane/tasks/202612211217-P7DWBF/quality/20261221-122632695-recovery-context/quality-report.json"
    - ".agentplane/tasks/202612211217-P7DWBF/quality/20261221-122632695-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202612211217-P7DWBF/quality/20261221-122632695-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202612211217-P7DWBF/blueprint/resolved-snapshot.json"
    - "apps/office/e2e/shared/toolbar-navigation.spec.ts"
    - "apps/office/e2e/writer-table-navigation.spec.ts"
  findings:
    - "Local theme imports replace ignored vendor paths for the toolbar vocabulary. All 38 displayed standard commands decode with 16 pixel images."
commit:
  hash: "9f7b013aac6c03f9f9dc2675aabe4b09b68ebc1a"
  message: "🐛 P7DWBF code: bundle Colibre toolbar images and align table picker and paintbrush input"
comments:
  -
    author: "CODER"
    body: "Start: inspect standard toolbar command images and dropdown interaction."
  -
    author: "CODER"
    body: "Verified: standard toolbars and table picker input passed the targeted browser and unit tests."
events:
  -
    type: "status"
    at: "2026-12-21T12:17:15.848Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: inspect standard toolbar command images and dropdown interaction."
  -
    type: "verify"
    at: "2026-12-21T12:26:31.010Z"
    author: "CODER"
    state: "ok"
    note: "Verified 9f7b013aa with 14 focused Chrome cases, 14 unit cases, typecheck, asset comparison, scoped lint and build."
  -
    type: "status"
    at: "2026-12-21T12:27:49.937Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: standard toolbars and table picker input passed the targeted browser and unit tests."
doc_version: 3
doc_updated_at: "2026-12-21T12:27:49.940Z"
doc_updated_by: "CODER"
description: "Audit connected standard toolbars against vendored LibreOffice command resources and interactions. Fix existing controls without expanding command scope or changing dialog and file workflows."
sections:
  Summary: |-
    Align remaining Writer and Calc standard toolbar imagery and dropdown affordances

    Audit connected standard toolbars against vendored LibreOffice command resources and interactions. Fix existing controls without expanding command scope or changing dialog and file workflows.
  Scope: |-
    - In scope: Audit connected standard toolbars against vendored LibreOffice command resources and interactions. Fix existing controls without expanding command scope or changing dialog and file workflows.
    - Out of scope: unrelated refactors not required for "Align remaining Writer and Calc standard toolbar imagery and dropdown affordances".
  Plan: "Check existing standard toolbar command images and popup gestures against native resources in Writer and Calc, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior."
  Verify Steps: "Trace Colibre command and dropdown resources. Run targeted toolbar unit tests and Writer and Calc browser checks. Run scoped lint, typecheck and whitespace validation."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-12-21T12:26:31.010Z — VERIFY — ok

    By: CODER

    Note: Verified 9f7b013aa with 14 focused Chrome cases, 14 unit cases, typecheck, asset comparison, scoped lint and build.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-21T12:26:29.970Z, excerpt_hash=sha256:598ec87921a7422d88e1c04a11dc9c24c97fd5b1957b4cf7483c5e7305bd78ab

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612211217-P7DWBF/blueprint/resolved-snapshot.json
    - old_digest: 3a1e5373d5bdb70c2ea698b91ac7bd0a70d46ca20128e07f2f807ac1c9c6faa8
    - current_digest: 3a1e5373d5bdb70c2ea698b91ac7bd0a70d46ca20128e07f2f807ac1c9c6faa8
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202612211217-P7DWBF

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202612211217-P7DWBF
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
  Findings: "Scope: existing Writer and Calc standard toolbars, picker and brush. Evidence: vendor/libreoffice-reference/icon-themes/colibre/links.txt, svx/source/tbxctrls/layctrl.cxx, vcl/source/window/toolbox.cxx and sc/source/ui/view/cellsh3.cxx. Initial Chrome checks found only 2 and 1 Colibre images across 19 buttons per suite and a failed table drag. Existing paintbrush Escape test exposed swallowed SID_CANCEL. Result: 9f7b013aa passed npm run test:writer -- WriterCommandToolbar.test.tsx WriterUpstreamQuickControls.test.tsx --maxWorkers=2 (4), npm run test:calc -- calc-format-paintbrush.test.tsx calc-character-map.test.tsx calc-optional-icons.test.tsx --maxWorkers=2 (10), Vite build, typecheck, scoped lint and diff checks. node_modules/.bin/playwright test --config apps/office/playwright.local.config.ts --reporter=list shared/toolbar-navigation writer-table-navigation calc/standard-toolbar shared/icon-tooltips --workers=2 passed 14 Chrome checks. Both drag tests also passed twice. Temporary config removed. Compared all 102 packaged SVGs with originals because vendor is ignored by git and Docker."
id_source: "generated"
---
## Summary

Align remaining Writer and Calc standard toolbar imagery and dropdown affordances

Audit connected standard toolbars against vendored LibreOffice command resources and interactions. Fix existing controls without expanding command scope or changing dialog and file workflows.

## Scope

- In scope: Audit connected standard toolbars against vendored LibreOffice command resources and interactions. Fix existing controls without expanding command scope or changing dialog and file workflows.
- Out of scope: unrelated refactors not required for "Align remaining Writer and Calc standard toolbar imagery and dropdown affordances".

## Plan

Check existing standard toolbar command images and popup gestures against native resources in Writer and Calc, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior.

## Verify Steps

Trace Colibre command and dropdown resources. Run targeted toolbar unit tests and Writer and Calc browser checks. Run scoped lint, typecheck and whitespace validation.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-12-21T12:26:31.010Z — VERIFY — ok

By: CODER

Note: Verified 9f7b013aa with 14 focused Chrome cases, 14 unit cases, typecheck, asset comparison, scoped lint and build.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-21T12:26:29.970Z, excerpt_hash=sha256:598ec87921a7422d88e1c04a11dc9c24c97fd5b1957b4cf7483c5e7305bd78ab

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612211217-P7DWBF/blueprint/resolved-snapshot.json
- old_digest: 3a1e5373d5bdb70c2ea698b91ac7bd0a70d46ca20128e07f2f807ac1c9c6faa8
- current_digest: 3a1e5373d5bdb70c2ea698b91ac7bd0a70d46ca20128e07f2f807ac1c9c6faa8
- route_changed: no
- safe_command: agentplane blueprint snapshot 202612211217-P7DWBF

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202612211217-P7DWBF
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

Scope: existing Writer and Calc standard toolbars, picker and brush. Evidence: vendor/libreoffice-reference/icon-themes/colibre/links.txt, svx/source/tbxctrls/layctrl.cxx, vcl/source/window/toolbox.cxx and sc/source/ui/view/cellsh3.cxx. Initial Chrome checks found only 2 and 1 Colibre images across 19 buttons per suite and a failed table drag. Existing paintbrush Escape test exposed swallowed SID_CANCEL. Result: 9f7b013aa passed npm run test:writer -- WriterCommandToolbar.test.tsx WriterUpstreamQuickControls.test.tsx --maxWorkers=2 (4), npm run test:calc -- calc-format-paintbrush.test.tsx calc-character-map.test.tsx calc-optional-icons.test.tsx --maxWorkers=2 (10), Vite build, typecheck, scoped lint and diff checks. node_modules/.bin/playwright test --config apps/office/playwright.local.config.ts --reporter=list shared/toolbar-navigation writer-table-navigation calc/standard-toolbar shared/icon-tooltips --workers=2 passed 14 Chrome checks. Both drag tests also passed twice. Temporary config removed. Compared all 102 packaged SVGs with originals because vendor is ignored by git and Docker.

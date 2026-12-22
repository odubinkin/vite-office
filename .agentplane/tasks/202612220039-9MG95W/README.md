---
id: "202612220039-9MG95W"
title: "Audit remaining Writer and Calc toolbar image fallbacks"
result_summary: "Restored Calc Functions sidebar controls and category filter transitions."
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
  updated_at: "2026-12-22T00:39:14.275Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-12-22T00:43:06.341Z"
  updated_by: "CODER"
  note: "Verified 7dd5411c3 with 6 focused unit checks and 3 Chrome cases, typecheck and lint."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-12-22T00:43:06.851Z"
  updated_by: "EVALUATOR"
  note: "Restored the native fx control and selection behavior on the Calc Functions deck."
  evaluated_sha: "7dd5411c37bb04a5a3db12fde859ea68653b7170"
  blueprint_digest: "59cf4faf3b9dac0dbcf6c8360dc6f245a528bf02463c41ec5c59bd996d00649c"
  evidence_refs:
    - ".agentplane/tasks/202612220039-9MG95W/README.md"
    - ".agentplane/tasks/202612220039-9MG95W/quality/20261222-004306851-recovery-context/quality-report.json"
    - ".agentplane/tasks/202612220039-9MG95W/quality/20261222-004306851-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202612220039-9MG95W/quality/20261222-004306851-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202612220039-9MG95W/blueprint/resolved-snapshot.json"
    - "apps/office/e2e/calc/functions-sidebar.spec.ts"
    - "apps/office/src/sc/browser/presentation/calc-functions-sidebar.test.tsx"
  findings:
    - "Button matches the shared function image and inserts a SUM template. Filter reset and retention verified."
commit:
  hash: "7dd5411c37bb04a5a3db12fde859ea68653b7170"
  message: "🐛 9MG95W code: restore Calc Functions fx image and native control order"
comments:
  -
    author: "CODER"
    body: "Start: inspect Writer and Calc toolbar text and image fallbacks including contextual controls."
  -
    author: "CODER"
    body: "Verified: Verified Calc function control order, fx image, filters and insertion with 6 unit tests and 3 Chrome scenarios, typecheck and lint."
events:
  -
    type: "status"
    at: "2026-12-22T00:39:14.637Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: inspect Writer and Calc toolbar text and image fallbacks including contextual controls."
  -
    type: "verify"
    at: "2026-12-22T00:43:06.341Z"
    author: "CODER"
    state: "ok"
    note: "Verified 7dd5411c3 with 6 focused unit checks and 3 Chrome cases, typecheck and lint."
  -
    type: "status"
    at: "2026-12-22T00:44:15.942Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: Verified Calc function control order, fx image, filters and insertion with 6 unit tests and 3 Chrome scenarios, typecheck and lint."
doc_version: 3
doc_updated_at: "2026-12-22T00:44:15.942Z"
doc_updated_by: "CODER"
description: "Inspect live toolbar controls including contextual tables, compare text and icons with vendored toolbars and correct remaining mismatches on existing controls."
sections:
  Summary: |-
    Audit remaining Writer and Calc toolbar image fallbacks

    Inspect live toolbar controls including contextual tables, compare text and icons with vendored toolbars and correct remaining mismatches on existing controls.
  Scope: |-
    - In scope: Inspect live toolbar controls including contextual tables, compare text and icons with vendored toolbars and correct remaining mismatches on existing controls.
    - Out of scope: unrelated refactors not required for "Audit remaining Writer and Calc toolbar image fallbacks".
  Plan: "Check Writer and Calc toolbar text and image fallbacks including contextual controls against upstream, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior."
  Verify Steps: "Trace native toolbar configuration and Colibre image mapping. Run targeted toolbar unit and Chrome checks. Run scoped lint, typecheck and whitespace validation."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-12-22T00:43:06.341Z — VERIFY — ok

    By: CODER

    Note: Verified 7dd5411c3 with 6 focused unit checks and 3 Chrome cases, typecheck and lint.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-22T00:43:05.730Z, excerpt_hash=sha256:c82968282688e7f45245f7da89482459dd85d7a84fe873b92cb60d7b49ec4871

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612220039-9MG95W/blueprint/resolved-snapshot.json
    - old_digest: 59cf4faf3b9dac0dbcf6c8360dc6f245a528bf02463c41ec5c59bd996d00649c
    - current_digest: 59cf4faf3b9dac0dbcf6c8360dc6f245a528bf02463c41ec5c59bd996d00649c
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202612220039-9MG95W

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202612220039-9MG95W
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
  Findings: "Inspected visible control text and SVG/image presence in Chrome at 2400 px for both standard and formatting toolbars, Writer tables and Find, Calc formula input and sidebar decks. No text fallback observed on the surveyed compact main toolbars. The Calc Functions sidebar used a generic plus. sc/uiconfig/scalc/ui/functionpanel.ui assigns sc/res/fx.png mapped by Colibre links.txt to cmd/sc_dbviewfunctions.png. Restored the shared SVG, native row ordering and labels. Matched dwfunctr.cxx SelComboHdl filter clearing for Last Used and Favorites only. Before correction the insertion button had zero SVG images. New Chrome checks assert identical image href to Function Wizard, dimensions, placement, hover, category reset and SUM insertion. npm run test:calc -- calc-functions-sidebar.test function-list.test --maxWorkers=1 passed 6 tests in the matching sidebar suite. Vite build and Playwright calc/functions-sidebar.spec shared/icon-tooltips.spec passed 3 Chrome cases. Temporary Chrome configuration removed. Scoped Prettier, ESLint, typecheck and whitespace validation passed."
id_source: "generated"
---
## Summary

Audit remaining Writer and Calc toolbar image fallbacks

Inspect live toolbar controls including contextual tables, compare text and icons with vendored toolbars and correct remaining mismatches on existing controls.

## Scope

- In scope: Inspect live toolbar controls including contextual tables, compare text and icons with vendored toolbars and correct remaining mismatches on existing controls.
- Out of scope: unrelated refactors not required for "Audit remaining Writer and Calc toolbar image fallbacks".

## Plan

Check Writer and Calc toolbar text and image fallbacks including contextual controls against upstream, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior.

## Verify Steps

Trace native toolbar configuration and Colibre image mapping. Run targeted toolbar unit and Chrome checks. Run scoped lint, typecheck and whitespace validation.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-12-22T00:43:06.341Z — VERIFY — ok

By: CODER

Note: Verified 7dd5411c3 with 6 focused unit checks and 3 Chrome cases, typecheck and lint.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-22T00:43:05.730Z, excerpt_hash=sha256:c82968282688e7f45245f7da89482459dd85d7a84fe873b92cb60d7b49ec4871

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612220039-9MG95W/blueprint/resolved-snapshot.json
- old_digest: 59cf4faf3b9dac0dbcf6c8360dc6f245a528bf02463c41ec5c59bd996d00649c
- current_digest: 59cf4faf3b9dac0dbcf6c8360dc6f245a528bf02463c41ec5c59bd996d00649c
- route_changed: no
- safe_command: agentplane blueprint snapshot 202612220039-9MG95W

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202612220039-9MG95W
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

Inspected visible control text and SVG/image presence in Chrome at 2400 px for both standard and formatting toolbars, Writer tables and Find, Calc formula input and sidebar decks. No text fallback observed on the surveyed compact main toolbars. The Calc Functions sidebar used a generic plus. sc/uiconfig/scalc/ui/functionpanel.ui assigns sc/res/fx.png mapped by Colibre links.txt to cmd/sc_dbviewfunctions.png. Restored the shared SVG, native row ordering and labels. Matched dwfunctr.cxx SelComboHdl filter clearing for Last Used and Favorites only. Before correction the insertion button had zero SVG images. New Chrome checks assert identical image href to Function Wizard, dimensions, placement, hover, category reset and SUM insertion. npm run test:calc -- calc-functions-sidebar.test function-list.test --maxWorkers=1 passed 6 tests in the matching sidebar suite. Vite build and Playwright calc/functions-sidebar.spec shared/icon-tooltips.spec passed 3 Chrome cases. Temporary Chrome configuration removed. Scoped Prettier, ESLint, typecheck and whitespace validation passed.

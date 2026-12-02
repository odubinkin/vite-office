---
id: "202612021059-DPDSN7"
title: "Connect the Calc status bar to native worksheet and document state"
result_summary: "Connected Calc status fields, original selection metrics and status actions"
status: "DONE"
priority: "med"
owner: "CODER"
revision: 9
origin:
  system: "manual"
depends_on:
  - "202612021050-DSH0A7"
tags:
  - "code"
verify: []
plan_approval:
  state: "approved"
  updated_at: "2026-12-02T11:00:09.439Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-12-02T11:10:33.775Z"
  updated_by: "CODER"
  note: "48 targeted Calc scenarios passed, including the native selection function acceptance port and mounted status workflows. Office typecheck, scoped lint, formatting and JSDoc, routing, dependencies, file size, provenance and Calc registry passed."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-12-02T11:10:34.513Z"
  updated_by: "EVALUATOR"
  note: "Native status fields reach the live Calc frame and the selection summary uses actual workbook marks and cell values."
  evaluated_sha: "0cfffd6c0a4d19293d07fe58d79f373014ba7c11"
  blueprint_digest: "3ac7d7f06b84f10b7e01f722fdbd1e3685d7c69c21f283efe366bfe140fd2f38"
  evidence_refs:
    - ".agentplane/tasks/202612021059-DPDSN7/README.md"
    - ".agentplane/tasks/202612021059-DPDSN7/quality/20261202-111034513-recovery-context/quality-report.json"
    - ".agentplane/tasks/202612021059-DPDSN7/quality/20261202-111034513-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202612021059-DPDSN7/quality/20261202-111034513-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202612021059-DPDSN7/blueprint/resolved-snapshot.json"
    - "output/calc-next/DPDSN7-retest.log"
    - "output/calc-next/DPDSN7-retest-inventory.log"
  findings:
    - "The mounted and native fixture tests cover status commands, visibility semantics, profile persistence, filtered layout and grouped sheet aggregation. Findings records remaining widget and formatting differences."
commit:
  hash: "0cfffd6c0a4d19293d07fe58d79f373014ba7c11"
  message: "🧩 DPDSN7 code: connect Calc status commands and selection summary"
comments:
  -
    author: "CODER"
    body: "Start: connect native Calc status bar fields and actions."
  -
    author: "CODER"
    body: "Verified: connected the Calc frame status fields and ported the source selection summary acceptance. Passed 48 targeted scenarios."
events:
  -
    type: "status"
    at: "2026-12-02T11:00:10.022Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: connect native Calc status bar fields and actions."
  -
    type: "verify"
    at: "2026-12-02T11:10:33.775Z"
    author: "CODER"
    state: "ok"
    note: "48 targeted Calc scenarios passed, including the native selection function acceptance port and mounted status workflows. Office typecheck, scoped lint, formatting and JSDoc, routing, dependencies, file size, provenance and Calc registry passed."
  -
    type: "status"
    at: "2026-12-02T11:11:40.329Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: connected the Calc frame status fields and ported the source selection summary acceptance. Passed 48 targeted scenarios."
doc_version: 3
doc_updated_at: "2026-12-02T11:11:40.330Z"
doc_updated_by: "CODER"
description: "Project the native ModifiedStatus, StatusDocPos, RowColSelCount, StatusPageStyle, AutomaticCalculation and Size status entries. Use native Sfx state and actions, application status function defaults, marked range aggregation, and explicit visibility requests. Preserve browser save behavior."
sections:
  Summary: |-
    Connect the Calc status bar to native worksheet and document state

    Project the native ModifiedStatus, StatusDocPos, RowColSelCount, StatusPageStyle, AutomaticCalculation and Size status entries. Use native Sfx state and actions, application status function defaults, marked range aggregation, and explicit visibility requests. Preserve browser save behavior.
  Scope: |-
    - In scope: Project the native ModifiedStatus, StatusDocPos, RowColSelCount, StatusPageStyle, AutomaticCalculation and Size status entries. Use native Sfx state and actions, application status function defaults, marked range aggregation, and explicit visibility requests. Preserve browser save behavior.
    - Out of scope: unrelated refactors not required for "Connect the Calc status bar to native worksheet and document state".
  Plan: "Add source status state in the Calc view/domain owners and use the same Sfx slots for browser rendering and interaction. Implement source selection summary and existing configuration persistence, preserve current UI document lifecycle, and record any ambiguous native contracts."
  Verify Steps: "Compare native status order, slots, sheet/range count, function mask defaults and selection aggregation. Exercise live status from the mounted workbench, visibility, navigator and page style actions, calculation state, and selection aggregation over hidden rows and different input cells. Run only related Calc tests and normal scoped static and inventory gates."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-12-02T11:10:33.775Z — VERIFY — ok

    By: CODER

    Note: 48 targeted Calc scenarios passed, including the native selection function acceptance port and mounted status workflows. Office typecheck, scoped lint, formatting and JSDoc, routing, dependencies, file size, provenance and Calc registry passed.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-02T11:10:20.423Z, excerpt_hash=sha256:8b3efb02c9dceaf79a76378fff850c812cc3917eaea6fc079c31d8cb56aa3da1

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office-calc/.agentplane/tasks/202612021059-DPDSN7/blueprint/resolved-snapshot.json
    - old_digest: 3ac7d7f06b84f10b7e01f722fdbd1e3685d7c69c21f283efe366bfe140fd2f38
    - current_digest: 3ac7d7f06b84f10b7e01f722fdbd1e3685d7c69c21f283efe366bfe140fd2f38
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202612021059-DPDSN7

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202612021059-DPDSN7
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
    - Command: `cd apps/office && DEBUG_PRINT_LIMIT=600 ../../node_modules/.bin/vitest run -c ../../output/calc-next/vitest.GE34WV.config.ts --project calc --maxWorkers 1 src/sc/browser/presentation/calc-{status-bar,workbench,recalculation,page-style,view-options,options}.test.tsx src/sc/source/core/data/documen4.selection.test.ts src/sc/source/ui/view/view-options.test.ts`
    - Result: pass.
    - Evidence: 48 passed in 8 files. The mounted test demonstrates sheet and selection state, calculation, Navigator, page style, argument-free and explicit status visibility, and profile persistence. The source selection test covers the LibreOffice disjoint-range fixture, hidden rows, cursor fallback and selected sheet groups.
    - Scope: Status bar, sheet workbench, active view/profile and core selection functions.

    - Command: `npm run typecheck --workspace @vite-office/office`, `git diff --check`, `node .agentplane/policy/check-routing.mjs`, `npm run check:dependencies`, `npm run check:file-size`, scoped JSDoc, ESLint and Prettier, and Calc registry and scoped source provenance/semantics.
    - Result: pass.
    - Evidence: Calc inventory reports zero semantic violations. Eleven runtime owner records have validated provenance and thirteen authored sources pass JSDoc.
    - Scope: Approved implementation, documentation and registry records.

    The initial mounted test found the former static footer. It was removed and its feedback role was kept separately. The broader selected tests found a duplicate alert and a frame lifecycle regression. Status subscriptions now live in the status component and input feedback retains the prior status role. The second targeted run passed cleanly.

    CALC-941 and CALC-942 document the original no-argument visibility and allocated-column selection count behaviors. The existing browser save lifecycle supplies modification state. Native signature, language, selection and insert modes, and zoom remain outside the represented status fields. The summary uses available native number formats and existing formula error labels, with native duration selection and long error strings still pending.

    - Skipped: Full workspace test suite.
    - Reason: User directs affected test suites only because a full run overloads the workstation.
    - Risk: The verification excludes unrelated suites.
    - Approval: Current goal instructions.
id_source: "generated"
---
## Summary

Connect the Calc status bar to native worksheet and document state

Project the native ModifiedStatus, StatusDocPos, RowColSelCount, StatusPageStyle, AutomaticCalculation and Size status entries. Use native Sfx state and actions, application status function defaults, marked range aggregation, and explicit visibility requests. Preserve browser save behavior.

## Scope

- In scope: Project the native ModifiedStatus, StatusDocPos, RowColSelCount, StatusPageStyle, AutomaticCalculation and Size status entries. Use native Sfx state and actions, application status function defaults, marked range aggregation, and explicit visibility requests. Preserve browser save behavior.
- Out of scope: unrelated refactors not required for "Connect the Calc status bar to native worksheet and document state".

## Plan

Add source status state in the Calc view/domain owners and use the same Sfx slots for browser rendering and interaction. Implement source selection summary and existing configuration persistence, preserve current UI document lifecycle, and record any ambiguous native contracts.

## Verify Steps

Compare native status order, slots, sheet/range count, function mask defaults and selection aggregation. Exercise live status from the mounted workbench, visibility, navigator and page style actions, calculation state, and selection aggregation over hidden rows and different input cells. Run only related Calc tests and normal scoped static and inventory gates.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-12-02T11:10:33.775Z — VERIFY — ok

By: CODER

Note: 48 targeted Calc scenarios passed, including the native selection function acceptance port and mounted status workflows. Office typecheck, scoped lint, formatting and JSDoc, routing, dependencies, file size, provenance and Calc registry passed.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-02T11:10:20.423Z, excerpt_hash=sha256:8b3efb02c9dceaf79a76378fff850c812cc3917eaea6fc079c31d8cb56aa3da1

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office-calc/.agentplane/tasks/202612021059-DPDSN7/blueprint/resolved-snapshot.json
- old_digest: 3ac7d7f06b84f10b7e01f722fdbd1e3685d7c69c21f283efe366bfe140fd2f38
- current_digest: 3ac7d7f06b84f10b7e01f722fdbd1e3685d7c69c21f283efe366bfe140fd2f38
- route_changed: no
- safe_command: agentplane blueprint snapshot 202612021059-DPDSN7

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202612021059-DPDSN7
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

- Command: `cd apps/office && DEBUG_PRINT_LIMIT=600 ../../node_modules/.bin/vitest run -c ../../output/calc-next/vitest.GE34WV.config.ts --project calc --maxWorkers 1 src/sc/browser/presentation/calc-{status-bar,workbench,recalculation,page-style,view-options,options}.test.tsx src/sc/source/core/data/documen4.selection.test.ts src/sc/source/ui/view/view-options.test.ts`
- Result: pass.
- Evidence: 48 passed in 8 files. The mounted test demonstrates sheet and selection state, calculation, Navigator, page style, argument-free and explicit status visibility, and profile persistence. The source selection test covers the LibreOffice disjoint-range fixture, hidden rows, cursor fallback and selected sheet groups.
- Scope: Status bar, sheet workbench, active view/profile and core selection functions.

- Command: `npm run typecheck --workspace @vite-office/office`, `git diff --check`, `node .agentplane/policy/check-routing.mjs`, `npm run check:dependencies`, `npm run check:file-size`, scoped JSDoc, ESLint and Prettier, and Calc registry and scoped source provenance/semantics.
- Result: pass.
- Evidence: Calc inventory reports zero semantic violations. Eleven runtime owner records have validated provenance and thirteen authored sources pass JSDoc.
- Scope: Approved implementation, documentation and registry records.

The initial mounted test found the former static footer. It was removed and its feedback role was kept separately. The broader selected tests found a duplicate alert and a frame lifecycle regression. Status subscriptions now live in the status component and input feedback retains the prior status role. The second targeted run passed cleanly.

CALC-941 and CALC-942 document the original no-argument visibility and allocated-column selection count behaviors. The existing browser save lifecycle supplies modification state. Native signature, language, selection and insert modes, and zoom remain outside the represented status fields. The summary uses available native number formats and existing formula error labels, with native duration selection and long error strings still pending.

- Skipped: Full workspace test suite.
- Reason: User directs affected test suites only because a full run overloads the workstation.
- Risk: The verification excludes unrelated suites.
- Approval: Current goal instructions.

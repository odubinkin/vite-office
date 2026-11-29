---
id: "202611290819-YVFRWH"
title: "Connect Calc Standard Filter criteria and in-place query options"
result_summary: "Connected the Calc Standard Filter criteria editor, in-place query options, AutoFilter integration and query history"
status: "DONE"
priority: "med"
owner: "CODER"
revision: 10
origin:
  system: "manual"
depends_on: []
tags:
  - "calc"
  - "filter"
  - "ui"
verify: []
plan_approval:
  state: "approved"
  updated_at: "2026-11-29T08:20:09.253Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-11-29T08:31:12.491Z"
  updated_by: "CODER"
  note: "35 affected Calc scenarios in 8 files and Office types plus formatting, scoped lint and JSDoc, dependencies, file size, routing, Calc inventory and scoped provenance passed. The in-place scope and reserved Empty labels are recorded in Findings."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-11-29T08:31:24.594Z"
  updated_by: "EVALUATOR"
  note: "The original Standard Filter child window and represented in-place criteria are connected through native workbook query history."
  evaluated_sha: "61ae967c55933656e0a792705bac12e010dfee1f"
  blueprint_digest: "dabc28387111b6a48f9909386ce3da89fc3ec83fabaf5bf8e319e3087d26cc4a"
  evidence_refs:
    - ".agentplane/tasks/202611290819-YVFRWH/README.md"
    - ".agentplane/tasks/202611290819-YVFRWH/quality/20261129-083124594-recovery-context/quality-report.json"
    - ".agentplane/tasks/202611290819-YVFRWH/quality/20261129-083124594-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202611290819-YVFRWH/quality/20261129-083124594-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202611290819-YVFRWH/blueprint/resolved-snapshot.json"
    - "35 affected Calc tests through the frame and core, Office types, scoped source provenance and inventory with zero semantic violations"
  findings:
    - "Verified menu and header entry, ordered conditions, native typed values, case, regex, uniqueness and visibility/history on live Calc sheets."
commit:
  hash: "61ae967c55933656e0a792705bac12e010dfee1f"
  message: "🧩 YVFRWH code: connect native Calc Standard Filter criteria"
comments:
  -
    author: "CODER"
    body: "Start: connect the pinned Calc Standard Filter window and original ordered in-place query options with workbook history."
  -
    author: "CODER"
    body: "Verified: native Calc Standard Filter dialog, query options and worksheet history passed the affected tests, type and registry checks."
events:
  -
    type: "status"
    at: "2026-11-29T08:20:09.625Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: connect the pinned Calc Standard Filter window and original ordered in-place query options with workbook history."
  -
    type: "verify"
    at: "2026-11-29T08:31:12.491Z"
    author: "CODER"
    state: "ok"
    note: "35 affected Calc scenarios in 8 files and Office types plus formatting, scoped lint and JSDoc, dependencies, file size, routing, Calc inventory and scoped provenance passed. The in-place scope and reserved Empty labels are recorded in Findings."
  -
    type: "status"
    at: "2026-11-29T08:32:32.356Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: native Calc Standard Filter dialog, query options and worksheet history passed the affected tests, type and registry checks."
doc_version: 3
doc_updated_at: "2026-11-29T08:32:32.359Z"
doc_updated_by: "CODER"
description: "Port the native Standard Filter child window and workflow from Calc Data and AutoFilter, including ordered conditions, initial and reopened values, scalar and regular-expression matching with the configured search service, and worksheet query history. Scope covers in-place filtering; retain positions of unsupported query modes in the native structure. Verify affected suites only."
sections:
  Summary: |-
    Connect Calc Standard Filter criteria and in-place query options

    Port the native Standard Filter child window and workflow from Calc Data and AutoFilter, including ordered conditions, initial and reopened values, scalar and regular-expression matching with the configured search service, and worksheet query history. Scope covers in-place filtering; retain positions of unsupported query modes in the native structure. Verify affected suites only.
  Scope: "Use the existing Calc database discovery, query descriptors, native slot registration and query undo. Add ScFilterDlg criterion model and browser child surface for field, connector, condition, typed or selected value, remove/reset and Options. Connect Data Standard Filter and AutoFilter submenu. Implement case, headers, distinct results and in-place regular expression search through existing services. Maintain the native locations of out-of-place copy, color and top/bottom query controls for their dedicated owners. Limit edits to Calc query/evaluator owners, Calc filter view and browser workflow/presentation, related tests, and Calc parity records and upstream findings."
  Plan: "Port the native child-window input and output query contract; extend shared evaluator search and route existing query Undo; project the criteria and Options; verify upstream UI cases against real workbook state and record parity evidence."
  Verify Steps: "Inspect the pinned child wrapper, Standard Filter resources and filter tests. Verify chosen/default field, logical connector, more than four rows and clearing, string relations, case, regex, duplicate and header, reopen, Undo, and AutoFilter entry. Use one-worker affected tests, Office types, scoped ESLint/format/JSDoc, dependencies, size, routing, Calc inventory and changed provenance. No full suite."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-11-29T08:31:12.491Z — VERIFY — ok

    By: CODER

    Note: 35 affected Calc scenarios in 8 files and Office types plus formatting, scoped lint and JSDoc, dependencies, file size, routing, Calc inventory and scoped provenance passed. The in-place scope and reserved Empty labels are recorded in Findings.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-11-29T08:31:08.837Z, excerpt_hash=sha256:20ba81f63aaafcb6579ee96e7306e50ddb2982f36cf55a83023398fc0955be54

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office-calc/.agentplane/tasks/202611290819-YVFRWH/blueprint/resolved-snapshot.json
    - old_digest: dabc28387111b6a48f9909386ce3da89fc3ec83fabaf5bf8e319e3087d26cc4a
    - current_digest: dabc28387111b6a48f9909386ce3da89fc3ec83fabaf5bf8e319e3087d26cc4a
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202611290819-YVFRWH

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202611290819-YVFRWH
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
    The native Standard Filter slot and AutoFilter condition entry open the existing sheet frame's modeless child. Ordered conditions preserve their fields, connectors and unchanged multi-value operands. The child uses the workbook number format parser for numeric input, including percentage values. It supports scrolling through the source criterion rows, clearing and removing criteria, original empty choices, header preview and named-range header protection, case and duplicate options. The workbook text search service applies regex and wildcard query semantics with the original comparison edge rules. The original worksheet query action updates row state and descriptors for both filter surfaces and restores the prior header setting on undo.

    The native sentinel comparison for the localized Empty and Not Empty labels is recorded as CALC-914. Out-of-place destination copying, native Help and query modes for ranking, date trees, colors and advanced criteria are outside this in-place slice. Only affected modules were tested with one worker.

    - Command: vitest run -c ../../output/calc-next/vitest.GE34WV.config.ts --project calc --maxWorkers 1 --reporter verbose --testTimeout 120000 src/sc/browser/presentation/{calc-autofilter,calc-database-range,calc-sheet-protection,calc-workbench}.test.tsx src/sc/source/filter/xml/{ods-database-ranges,ods-database-descriptors}.test.ts src/sc/source/core/{data/queryiter.lookup,tool/lookup-formula}.test.ts
      Result: pass. Evidence: 35 tests in 8 files. Scope: standard filter condition and option cases, refreshed AutoFilter, Calc frame, protection, database descriptors, ODS and prior lookup consumers.
    - Command: npm run typecheck --workspace @vite-office/office, npm run check:dependencies, npm run check:file-size, node .agentplane/policy/check-routing.mjs, npm run inventory:parity:calc, scoped eslint, prettier --check, JSDoc, source provenance and semantics, git diff --check.
      Result: pass. Evidence: 12 authored source files passed scoped JSDoc, 11 source provenance records checked, zero Calc inventory semantic violations. Scope: implementation, policy route and Calc runtime registry.
id_source: "generated"
---
## Summary

Connect Calc Standard Filter criteria and in-place query options

Port the native Standard Filter child window and workflow from Calc Data and AutoFilter, including ordered conditions, initial and reopened values, scalar and regular-expression matching with the configured search service, and worksheet query history. Scope covers in-place filtering; retain positions of unsupported query modes in the native structure. Verify affected suites only.

## Scope

Use the existing Calc database discovery, query descriptors, native slot registration and query undo. Add ScFilterDlg criterion model and browser child surface for field, connector, condition, typed or selected value, remove/reset and Options. Connect Data Standard Filter and AutoFilter submenu. Implement case, headers, distinct results and in-place regular expression search through existing services. Maintain the native locations of out-of-place copy, color and top/bottom query controls for their dedicated owners. Limit edits to Calc query/evaluator owners, Calc filter view and browser workflow/presentation, related tests, and Calc parity records and upstream findings.

## Plan

Port the native child-window input and output query contract; extend shared evaluator search and route existing query Undo; project the criteria and Options; verify upstream UI cases against real workbook state and record parity evidence.

## Verify Steps

Inspect the pinned child wrapper, Standard Filter resources and filter tests. Verify chosen/default field, logical connector, more than four rows and clearing, string relations, case, regex, duplicate and header, reopen, Undo, and AutoFilter entry. Use one-worker affected tests, Office types, scoped ESLint/format/JSDoc, dependencies, size, routing, Calc inventory and changed provenance. No full suite.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-11-29T08:31:12.491Z — VERIFY — ok

By: CODER

Note: 35 affected Calc scenarios in 8 files and Office types plus formatting, scoped lint and JSDoc, dependencies, file size, routing, Calc inventory and scoped provenance passed. The in-place scope and reserved Empty labels are recorded in Findings.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-11-29T08:31:08.837Z, excerpt_hash=sha256:20ba81f63aaafcb6579ee96e7306e50ddb2982f36cf55a83023398fc0955be54

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office-calc/.agentplane/tasks/202611290819-YVFRWH/blueprint/resolved-snapshot.json
- old_digest: dabc28387111b6a48f9909386ce3da89fc3ec83fabaf5bf8e319e3087d26cc4a
- current_digest: dabc28387111b6a48f9909386ce3da89fc3ec83fabaf5bf8e319e3087d26cc4a
- route_changed: no
- safe_command: agentplane blueprint snapshot 202611290819-YVFRWH

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202611290819-YVFRWH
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

The native Standard Filter slot and AutoFilter condition entry open the existing sheet frame's modeless child. Ordered conditions preserve their fields, connectors and unchanged multi-value operands. The child uses the workbook number format parser for numeric input, including percentage values. It supports scrolling through the source criterion rows, clearing and removing criteria, original empty choices, header preview and named-range header protection, case and duplicate options. The workbook text search service applies regex and wildcard query semantics with the original comparison edge rules. The original worksheet query action updates row state and descriptors for both filter surfaces and restores the prior header setting on undo.

The native sentinel comparison for the localized Empty and Not Empty labels is recorded as CALC-914. Out-of-place destination copying, native Help and query modes for ranking, date trees, colors and advanced criteria are outside this in-place slice. Only affected modules were tested with one worker.

- Command: vitest run -c ../../output/calc-next/vitest.GE34WV.config.ts --project calc --maxWorkers 1 --reporter verbose --testTimeout 120000 src/sc/browser/presentation/{calc-autofilter,calc-database-range,calc-sheet-protection,calc-workbench}.test.tsx src/sc/source/filter/xml/{ods-database-ranges,ods-database-descriptors}.test.ts src/sc/source/core/{data/queryiter.lookup,tool/lookup-formula}.test.ts
  Result: pass. Evidence: 35 tests in 8 files. Scope: standard filter condition and option cases, refreshed AutoFilter, Calc frame, protection, database descriptors, ODS and prior lookup consumers.
- Command: npm run typecheck --workspace @vite-office/office, npm run check:dependencies, npm run check:file-size, node .agentplane/policy/check-routing.mjs, npm run inventory:parity:calc, scoped eslint, prettier --check, JSDoc, source provenance and semantics, git diff --check.
  Result: pass. Evidence: 12 authored source files passed scoped JSDoc, 11 source provenance records checked, zero Calc inventory semantic violations. Scope: implementation, policy route and Calc runtime registry.

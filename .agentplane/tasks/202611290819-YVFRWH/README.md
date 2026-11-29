---
id: "202611290819-YVFRWH"
title: "Connect Calc Standard Filter criteria and in-place query options"
status: "DOING"
priority: "med"
owner: "CODER"
revision: 6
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
  state: "pending"
  updated_at: null
  updated_by: null
  note: null
  attempts: 0
commit: null
comments:
  -
    author: "CODER"
    body: "Start: connect the pinned Calc Standard Filter window and original ordered in-place query options with workbook history."
events:
  -
    type: "status"
    at: "2026-11-29T08:20:09.625Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: connect the pinned Calc Standard Filter window and original ordered in-place query options with workbook history."
doc_version: 3
doc_updated_at: "2026-11-29T08:20:09.625Z"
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
    <!-- END VERIFICATION RESULTS -->
  Rollback Plan: |-
    - Revert task-related commit(s).
    - Re-run required checks to confirm rollback safety.
  Findings: ""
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
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings

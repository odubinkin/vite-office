---
id: "202611290819-YVFRWH"
title: "Connect Calc Standard Filter criteria and in-place query options"
status: "DOING"
priority: "med"
owner: "CODER"
revision: 7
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
doc_updated_at: "2026-11-29T08:31:08.837Z"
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

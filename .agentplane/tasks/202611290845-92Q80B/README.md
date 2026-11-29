---
id: "202611290845-92Q80B"
title: "Connect Calc date AutoFilter hierarchy and persisted day predicates"
result_summary: "Connected Calc grouped date AutoFilter, date-only query evaluation and ODS persistence"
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
  updated_at: "2026-11-29T08:45:50.101Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-11-29T08:55:54.775Z"
  updated_by: "CODER"
  note: "49 affected Calc tests in 8 files plus Office types, formatting, scoped lint and JSDoc, dependencies, file size, routing, Calc inventory and scoped provenance passed."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-11-29T08:56:09.547Z"
  updated_by: "EVALUATOR"
  note: "Calc renders the native date filter hierarchy and uses the persisted typed date condition in worksheet queries."
  evaluated_sha: "8b47fb5143272f5775315b91b2766160bea2f646"
  blueprint_digest: "606158e4450882947c2a1082330aaed57dfa3d4444b17252dbbccc5a050d21e6"
  evidence_refs:
    - ".agentplane/tasks/202611290845-92Q80B/README.md"
    - ".agentplane/tasks/202611290845-92Q80B/quality/20261129-085609547-recovery-context/quality-report.json"
    - ".agentplane/tasks/202611290845-92Q80B/quality/20261129-085609547-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202611290845-92Q80B/quality/20261129-085609547-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202611290845-92Q80B/blueprint/resolved-snapshot.json"
    - "49 affected Calc tests in 8 files and completed static, type, Calc inventory and source provenance checks"
  findings:
    - "Verified localized date search, custom null date, parent checkbox semantics, distinct date-time leaves, date edits, Undo and ODS persistence."
commit:
  hash: "8b47fb5143272f5775315b91b2766160bea2f646"
  message: "🧩 92Q80B code: connect Calc calendar date AutoFilter"
comments:
  -
    author: "CODER"
    body: "Start: connect native date grouping and represented date-only comparison with Calc filtering and ODS."
  -
    author: "CODER"
    body: "Verified: native Calc date hierarchy and typed date predicates passed the affected worksheet, history, formatter and ODS checks."
events:
  -
    type: "status"
    at: "2026-11-29T08:45:50.603Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: connect native date grouping and represented date-only comparison with Calc filtering and ODS."
  -
    type: "verify"
    at: "2026-11-29T08:55:54.775Z"
    author: "CODER"
    state: "ok"
    note: "49 affected Calc tests in 8 files plus Office types, formatting, scoped lint and JSDoc, dependencies, file size, routing, Calc inventory and scoped provenance passed."
  -
    type: "status"
    at: "2026-11-29T08:58:12.496Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: native Calc date hierarchy and typed date predicates passed the affected worksheet, history, formatter and ODS checks."
doc_version: 3
doc_updated_at: "2026-11-29T08:58:12.496Z"
doc_updated_by: "CODER"
description: "Bind native date-only year/month/day group selection, localized month search and day predicates to original Calc query descriptors, numeric date-time leaves, worksheet history and ODS. Verify only affected modules."
sections:
  Summary: |-
    Connect Calc date AutoFilter hierarchy and persisted day predicates

    Bind native date-only year/month/day group selection, localized month search and day predicates to original Calc query descriptors, numeric date-time leaves, worksheet history and ODS. Verify only affected modules.
  Scope: "Activate original Calc date-only hierarchy in AutoFilter, selection and search, mixed numeric/date/date-time entries, ISO condition preservation and evaluation using the document null date and number format type. Reuse native query history and workbook filter descriptors in AutoFilter and Standard Filter. Scope covers affected Calc core query and checklist, browser filter workflow, tests and Calc parity records or upstream findings."
  Plan: "Port date format classification and input for original date predicates. Construct date year/month/day groups for the browser checklist with original bulk and per-leaf selection. Verify date and date-time visibility, mixed values, ODS round trip and Undo."
  Verify Steps: "Read pinned column3, table3, queryevaluator, gridwin and checklistmenu. Verify year/month/day selection, active and mixed states, localized month search, date-only versus date-time numeric evaluation, null date, saved ODS predicates, Standard Filter reopen and filter history. Run only affected tests with one worker and Office types, scoped ESLint/format/JSDoc, dependencies, size, routing, Calc inventory and changed provenance."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-11-29T08:55:54.775Z — VERIFY — ok

    By: CODER

    Note: 49 affected Calc tests in 8 files plus Office types, formatting, scoped lint and JSDoc, dependencies, file size, routing, Calc inventory and scoped provenance passed.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-11-29T08:55:47.191Z, excerpt_hash=sha256:978091fcdc8e86d8bc2f4e2bc751d234c403d8130d2af319bc8270141aba650a

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office-calc/.agentplane/tasks/202611290845-92Q80B/blueprint/resolved-snapshot.json
    - old_digest: 606158e4450882947c2a1082330aaed57dfa3d4444b17252dbbccc5a050d21e6
    - current_digest: 606158e4450882947c2a1082330aaed57dfa3d4444b17252dbbccc5a050d21e6
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202611290845-92Q80B

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202611290845-92Q80B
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
    The Calc AutoFilter distinguishes plain values, date-only cells and date-time cells using the worksheet's original number format type. Date-only members are grouped by year, localized month and day and use the actual document null date. Date-time members remain flat, carry their native ISO date-time spelling and store the full numeric value. Search matches original day ISO spelling and the localized month label. Branches and leaves share the existing checked-value, availability and Only/Hide behavior.

    Worksheet queries prepare date operands using the original number formatter. A day comparison drops the fractional portion only for date-only candidate formats. ODS retains original date operand spelling and type, and the existing filter history and Standard Filter edit the same descriptor. The browser uses focusable disclosure buttons and native tri-state checkboxes. The represented calendar dates rely on the existing number formatter and workbook locale services.

    - Command: vitest run -c ../../output/calc-next/vitest.GE34WV.config.ts --project calc --maxWorkers 1 --testTimeout 120000 --reporter verbose src/sc/browser/presentation/{calc-autofilter,calc-database-range,calc-workbench}.test.tsx src/sc/source/filter/xml/{ods-database-ranges,ods-database-descriptors}.test.ts src/sc/source/core/{data/queryiter.lookup,data/clipboard-resources,tool/lookup-formula}.test.ts
      Result: pass. Evidence: 49 tests in 8 files. Scope: date hierarchy, month search, custom null date, date-time and typed day selection, editing in Standard Filter, ODS and related query or formatter owners.
    - Command: npm run typecheck --workspace @vite-office/office, npm run check:dependencies, npm run check:file-size, node .agentplane/policy/check-routing.mjs, npm run inventory:parity:calc, scoped eslint, prettier --check, JSDoc, source provenance and semantics, git diff --check.
      Result: pass. Evidence: 10 authored source files passed scoped JSDoc, 9 provenance records checked, zero Calc inventory semantic violations. Scope: implementation, policy route and Calc registry.
id_source: "generated"
---
## Summary

Connect Calc date AutoFilter hierarchy and persisted day predicates

Bind native date-only year/month/day group selection, localized month search and day predicates to original Calc query descriptors, numeric date-time leaves, worksheet history and ODS. Verify only affected modules.

## Scope

Activate original Calc date-only hierarchy in AutoFilter, selection and search, mixed numeric/date/date-time entries, ISO condition preservation and evaluation using the document null date and number format type. Reuse native query history and workbook filter descriptors in AutoFilter and Standard Filter. Scope covers affected Calc core query and checklist, browser filter workflow, tests and Calc parity records or upstream findings.

## Plan

Port date format classification and input for original date predicates. Construct date year/month/day groups for the browser checklist with original bulk and per-leaf selection. Verify date and date-time visibility, mixed values, ODS round trip and Undo.

## Verify Steps

Read pinned column3, table3, queryevaluator, gridwin and checklistmenu. Verify year/month/day selection, active and mixed states, localized month search, date-only versus date-time numeric evaluation, null date, saved ODS predicates, Standard Filter reopen and filter history. Run only affected tests with one worker and Office types, scoped ESLint/format/JSDoc, dependencies, size, routing, Calc inventory and changed provenance.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-11-29T08:55:54.775Z — VERIFY — ok

By: CODER

Note: 49 affected Calc tests in 8 files plus Office types, formatting, scoped lint and JSDoc, dependencies, file size, routing, Calc inventory and scoped provenance passed.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-11-29T08:55:47.191Z, excerpt_hash=sha256:978091fcdc8e86d8bc2f4e2bc751d234c403d8130d2af319bc8270141aba650a

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office-calc/.agentplane/tasks/202611290845-92Q80B/blueprint/resolved-snapshot.json
- old_digest: 606158e4450882947c2a1082330aaed57dfa3d4444b17252dbbccc5a050d21e6
- current_digest: 606158e4450882947c2a1082330aaed57dfa3d4444b17252dbbccc5a050d21e6
- route_changed: no
- safe_command: agentplane blueprint snapshot 202611290845-92Q80B

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202611290845-92Q80B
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

The Calc AutoFilter distinguishes plain values, date-only cells and date-time cells using the worksheet's original number format type. Date-only members are grouped by year, localized month and day and use the actual document null date. Date-time members remain flat, carry their native ISO date-time spelling and store the full numeric value. Search matches original day ISO spelling and the localized month label. Branches and leaves share the existing checked-value, availability and Only/Hide behavior.

Worksheet queries prepare date operands using the original number formatter. A day comparison drops the fractional portion only for date-only candidate formats. ODS retains original date operand spelling and type, and the existing filter history and Standard Filter edit the same descriptor. The browser uses focusable disclosure buttons and native tri-state checkboxes. The represented calendar dates rely on the existing number formatter and workbook locale services.

- Command: vitest run -c ../../output/calc-next/vitest.GE34WV.config.ts --project calc --maxWorkers 1 --testTimeout 120000 --reporter verbose src/sc/browser/presentation/{calc-autofilter,calc-database-range,calc-workbench}.test.tsx src/sc/source/filter/xml/{ods-database-ranges,ods-database-descriptors}.test.ts src/sc/source/core/{data/queryiter.lookup,data/clipboard-resources,tool/lookup-formula}.test.ts
  Result: pass. Evidence: 49 tests in 8 files. Scope: date hierarchy, month search, custom null date, date-time and typed day selection, editing in Standard Filter, ODS and related query or formatter owners.
- Command: npm run typecheck --workspace @vite-office/office, npm run check:dependencies, npm run check:file-size, node .agentplane/policy/check-routing.mjs, npm run inventory:parity:calc, scoped eslint, prettier --check, JSDoc, source provenance and semantics, git diff --check.
  Result: pass. Evidence: 10 authored source files passed scoped JSDoc, 9 provenance records checked, zero Calc inventory semantic violations. Scope: implementation, policy route and Calc registry.

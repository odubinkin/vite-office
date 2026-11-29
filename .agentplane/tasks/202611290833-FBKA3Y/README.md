---
id: "202611290833-FBKA3Y"
title: "Connect Calc ranked and color filter criteria"
result_summary: "Connected Calc ranked and font and background color criteria in AutoFilter and Standard Filter"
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
  updated_at: "2026-11-29T08:33:56.190Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-11-29T08:42:35.296Z"
  updated_by: "CODER"
  note: "44 affected Calc tests in 10 files plus Office types, formatting, scoped lint and JSDoc, dependencies, file size, routing, Calc inventory and scoped provenance passed."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-11-29T08:42:48.044Z"
  updated_by: "EVALUATOR"
  note: "Native Calc ranked and color conditions are connected to both filter surfaces and the workbook query."
  evaluated_sha: "c2c59234998c2c98d764db6ccc13a3e26a5a0217"
  blueprint_digest: "be7b3fbb411254ff63ebabdf6a204a438bbd18845c247703d9a03ad1321a72cd"
  evidence_refs:
    - ".agentplane/tasks/202611290833-FBKA3Y/README.md"
    - ".agentplane/tasks/202611290833-FBKA3Y/quality/20261129-084248044-recovery-context/quality-report.json"
    - ".agentplane/tasks/202611290833-FBKA3Y/quality/20261129-084248044-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202611290833-FBKA3Y/quality/20261129-084248044-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202611290833-FBKA3Y/blueprint/resolved-snapshot.json"
    - "44 affected Calc scenarios, Office types, dependency and file-size checks, Calc inventory and scoped source provenance"
  findings:
    - "Verified inclusive ranks, repeated active-color behavior, styled empty cells, conditional and direct colors, query Undo and ODS persistence."
commit:
  hash: "c2c59234998c2c98d764db6ccc13a3e26a5a0217"
  message: "🧩 FBKA3Y code: connect Calc ranked and color filters"
comments:
  -
    author: "CODER"
    body: "Start: activate original Calc rank and filter color criteria in the grid popup and Standard Filter."
  -
    author: "CODER"
    body: "Verified: original ranked and color filters are active in Calc and passed affected worksheet, history and descriptor checks."
events:
  -
    type: "status"
    at: "2026-11-29T08:33:56.554Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: activate original Calc rank and filter color criteria in the grid popup and Standard Filter."
  -
    type: "verify"
    at: "2026-11-29T08:42:35.296Z"
    author: "CODER"
    state: "ok"
    note: "44 affected Calc tests in 10 files plus Office types, formatting, scoped lint and JSDoc, dependencies, file size, routing, Calc inventory and scoped provenance passed."
  -
    type: "status"
    at: "2026-11-29T08:43:58.348Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: original ranked and color filters are active in Calc and passed affected worksheet, history and descriptor checks."
doc_version: 3
doc_updated_at: "2026-11-29T08:43:58.349Z"
doc_updated_by: "CODER"
description: "Apply original ranked and text/background color predicates through native query history. Enable Top/Bottom 10 and Filter by Color in the AutoFilter popup and ranked and color controls in the Standard Filter dialog. Preserve ODS descriptors and verify affected modules only."
sections:
  Summary: |-
    Connect Calc ranked and color filter criteria

    Apply original ranked and text/background color predicates through native query history. Enable Top/Bottom 10 and Filter by Color in the AutoFilter popup and ranked and color controls in the Standard Filter dialog. Preserve ODS descriptors and verify affected modules only.
  Scope: "Port native query rank threshold preparation and concrete cell font and background criteria. Connect existing ODS typed properties to the native AutoFilter submenu, including selected color toggle and top/bottom ten, and Standard Filter operators, including percentages and source colors. Preserve query history and criteria reloading. Scope is in-place Calc filtering, its existing core style and query owners, browser filter workflows, affected tests and Calc parity records or upstream findings."
  Plan: "Resolve actual worksheet filter colors and native ranked numeric thresholds; share that evaluation across worksheet query and checklist; bind both filter surfaces and verify the in-place commands, Undo and ODS persistence."
  Verify Steps: "Confirm pinned table3, table5, queryevaluator and gridwin source. Verify top/bottom rank thresholds and ties, percentages including pinned bottom boundary, direct and conditional colors, automatic/no fill, color toggle, Standard Filter reopen, history and ODS. Run only affected cases with one worker and Office types, scoped ESLint/format/JSDoc, dependencies, file size, routing, Calc inventory and scoped provenance."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-11-29T08:42:35.296Z — VERIFY — ok

    By: CODER

    Note: 44 affected Calc tests in 10 files plus Office types, formatting, scoped lint and JSDoc, dependencies, file size, routing, Calc inventory and scoped provenance passed.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-11-29T08:42:32.272Z, excerpt_hash=sha256:2ea0af9a8a11688650708a0bdd597616ab712a348eee4bd8182ee72d6eec8fec

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office-calc/.agentplane/tasks/202611290833-FBKA3Y/blueprint/resolved-snapshot.json
    - old_digest: be7b3fbb411254ff63ebabdf6a204a438bbd18845c247703d9a03ad1321a72cd
    - current_digest: be7b3fbb411254ff63ebabdf6a204a438bbd18845c247703d9a03ad1321a72cd
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202611290833-FBKA3Y

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202611290833-FBKA3Y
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
    AutoFilter now exposes the original Top 10 and Bottom 10 actions and the fill and font filter menu sections. Standard Filter accepts original ranked counts and percentages as well as typed font and background colors. Worksheet colors use the native pattern and conditional style, first conditional format's last applicable scale, numeric formatter color and automatic values. The ranked evaluation prepares inclusive thresholds without altering document order or the retained database descriptors. Both surfaces use the same row visibility, database query history and existing ODS transport.

    CALC-915 records the pinned Bottom Percent inclusive index and CALC-916 records the Standard Filter RGB conversion of automatic choices. Both are reproduced. Sorting by color, date grouping and copying filter output remain separate owners. Only affected Calc modules were tested.

    - Command: vitest run -c ../../output/calc-next/vitest.GE34WV.config.ts --project calc --maxWorkers 1 --testTimeout 120000 --reporter verbose src/sc/browser/presentation/{calc-autofilter,calc-database-range,calc-sheet-protection,calc-workbench,calc-color}.test.tsx src/sc/source/filter/xml/{ods-database-ranges,ods-database-descriptors}.test.ts src/sc/source/core/{data/queryiter.lookup,data/fillinfo,tool/lookup-formula}.test.ts
      Result: pass. Evidence: 44 tests in 10 files. Scope: ranked and color queries and both user surfaces, protected sheet and existing document, style, lookup and descriptor owners.
    - Command: npm run typecheck --workspace @vite-office/office, npm run check:dependencies, npm run check:file-size, node .agentplane/policy/check-routing.mjs, npm run inventory:parity:calc, scoped eslint, prettier --check, JSDoc, source provenance and semantics, git diff --check.
      Result: pass. Evidence: 12 authored source files passed scoped JSDoc, 11 provenance records checked, zero Calc inventory semantic violations. Scope: implementation, policy route and Calc registry.
id_source: "generated"
---
## Summary

Connect Calc ranked and color filter criteria

Apply original ranked and text/background color predicates through native query history. Enable Top/Bottom 10 and Filter by Color in the AutoFilter popup and ranked and color controls in the Standard Filter dialog. Preserve ODS descriptors and verify affected modules only.

## Scope

Port native query rank threshold preparation and concrete cell font and background criteria. Connect existing ODS typed properties to the native AutoFilter submenu, including selected color toggle and top/bottom ten, and Standard Filter operators, including percentages and source colors. Preserve query history and criteria reloading. Scope is in-place Calc filtering, its existing core style and query owners, browser filter workflows, affected tests and Calc parity records or upstream findings.

## Plan

Resolve actual worksheet filter colors and native ranked numeric thresholds; share that evaluation across worksheet query and checklist; bind both filter surfaces and verify the in-place commands, Undo and ODS persistence.

## Verify Steps

Confirm pinned table3, table5, queryevaluator and gridwin source. Verify top/bottom rank thresholds and ties, percentages including pinned bottom boundary, direct and conditional colors, automatic/no fill, color toggle, Standard Filter reopen, history and ODS. Run only affected cases with one worker and Office types, scoped ESLint/format/JSDoc, dependencies, file size, routing, Calc inventory and scoped provenance.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-11-29T08:42:35.296Z — VERIFY — ok

By: CODER

Note: 44 affected Calc tests in 10 files plus Office types, formatting, scoped lint and JSDoc, dependencies, file size, routing, Calc inventory and scoped provenance passed.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-11-29T08:42:32.272Z, excerpt_hash=sha256:2ea0af9a8a11688650708a0bdd597616ab712a348eee4bd8182ee72d6eec8fec

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office-calc/.agentplane/tasks/202611290833-FBKA3Y/blueprint/resolved-snapshot.json
- old_digest: be7b3fbb411254ff63ebabdf6a204a438bbd18845c247703d9a03ad1321a72cd
- current_digest: be7b3fbb411254ff63ebabdf6a204a438bbd18845c247703d9a03ad1321a72cd
- route_changed: no
- safe_command: agentplane blueprint snapshot 202611290833-FBKA3Y

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202611290833-FBKA3Y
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

AutoFilter now exposes the original Top 10 and Bottom 10 actions and the fill and font filter menu sections. Standard Filter accepts original ranked counts and percentages as well as typed font and background colors. Worksheet colors use the native pattern and conditional style, first conditional format's last applicable scale, numeric formatter color and automatic values. The ranked evaluation prepares inclusive thresholds without altering document order or the retained database descriptors. Both surfaces use the same row visibility, database query history and existing ODS transport.

CALC-915 records the pinned Bottom Percent inclusive index and CALC-916 records the Standard Filter RGB conversion of automatic choices. Both are reproduced. Sorting by color, date grouping and copying filter output remain separate owners. Only affected Calc modules were tested.

- Command: vitest run -c ../../output/calc-next/vitest.GE34WV.config.ts --project calc --maxWorkers 1 --testTimeout 120000 --reporter verbose src/sc/browser/presentation/{calc-autofilter,calc-database-range,calc-sheet-protection,calc-workbench,calc-color}.test.tsx src/sc/source/filter/xml/{ods-database-ranges,ods-database-descriptors}.test.ts src/sc/source/core/{data/queryiter.lookup,data/fillinfo,tool/lookup-formula}.test.ts
  Result: pass. Evidence: 44 tests in 10 files. Scope: ranked and color queries and both user surfaces, protected sheet and existing document, style, lookup and descriptor owners.
- Command: npm run typecheck --workspace @vite-office/office, npm run check:dependencies, npm run check:file-size, node .agentplane/policy/check-routing.mjs, npm run inventory:parity:calc, scoped eslint, prettier --check, JSDoc, source provenance and semantics, git diff --check.
  Result: pass. Evidence: 12 authored source files passed scoped JSDoc, 11 provenance records checked, zero Calc inventory semantic violations. Scope: implementation, policy route and Calc registry.

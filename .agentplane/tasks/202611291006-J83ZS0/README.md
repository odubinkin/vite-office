---
id: "202611291006-J83ZS0"
title: "Connect saved Calc scenarios to grid frames and selection history"
result_summary: "Connected saved scenario frames and native scenario application in Calc."
status: "DONE"
priority: "med"
owner: "CODER"
revision: 10
origin:
  system: "manual"
depends_on: []
tags:
  - "calc"
  - "code"
  - "scenarios"
verify: []
plan_approval:
  state: "approved"
  updated_at: "2026-11-29T10:06:19.677Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-11-29T10:20:22.139Z"
  updated_by: "CODER"
  note: "42 Calc tests passed in 10 affected files with one worker. Office types, dependencies, file size, scoped formatting, ESLint and JSDoc, policy routing, Calc inventory and provenance passed."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-11-29T10:20:23.309Z"
  updated_by: "EVALUATOR"
  note: "Imported Calc scenarios switch through the native grid and slot workflows with protected and two-way history."
  evaluated_sha: "d6dfda68fbb58d4cd0890fbe9201b3dd35110021"
  blueprint_digest: "301ebeb1853d65288f2a46adee4b8e4f74802065957150fc36d7c5d10603575a"
  evidence_refs:
    - ".agentplane/tasks/202611291006-J83ZS0/README.md"
    - ".agentplane/tasks/202611291006-J83ZS0/quality/20261129-102023309-recovery-context/quality-report.json"
    - ".agentplane/tasks/202611291006-J83ZS0/quality/20261129-102023309-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202611291006-J83ZS0/quality/20261129-102023309-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202611291006-J83ZS0/blueprint/resolved-snapshot.json"
    - "42 affected tests in 10 files and 14 scoped source provenance owners"
  findings:
    - "Mounted scenario marks, value and formula/note copy, protection, active metadata, Undo/Redo, and ODS reopening passed. CALC-922 records the source column allocation boundary."
commit:
  hash: "d6dfda68fbb58d4cd0890fbe9201b3dd35110021"
  message: "🧩 J83ZS0 code: connect saved Calc scenario switching"
comments:
  -
    author: "CODER"
    body: "Start: continue direct-mode task in current checkout."
  -
    author: "CODER"
    body: "Verified: saved Calc scenario frames, native selection and copy-back, protection, history and ODS passed 42 affected tests and static gates."
events:
  -
    type: "status"
    at: "2026-11-29T10:06:30.049Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: continue direct-mode task in current checkout."
  -
    type: "verify"
    at: "2026-11-29T10:20:22.139Z"
    author: "CODER"
    state: "ok"
    note: "42 Calc tests passed in 10 affected files with one worker. Office types, dependencies, file size, scoped formatting, ESLint and JSDoc, policy routing, Calc inventory and provenance passed."
  -
    type: "status"
    at: "2026-11-29T10:21:46.099Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: saved Calc scenario frames, native selection and copy-back, protection, history and ODS passed 42 affected tests and static gates."
doc_version: 3
doc_updated_at: "2026-11-29T10:21:46.100Z"
doc_updated_by: "CODER"
description: "Expose the native saved scenario marks, range frames and selection, apply original content-copy and two-way lifecycle through Undo and Redo."
sections:
  Summary: |-
    Connect saved Calc scenarios to grid frames and selection history

    Expose the native saved scenario marks, range frames and selection, apply original content-copy and two-way lifecycle through Undo and Redo.
  Scope: "Apply saved contiguous scenario sheets, original marked ranges, editable-destination checks, two-way write-back, range frame and selector, SelectScenario slot and Undo/Redo. Preserve current file and scenario metadata ownership. Include affected tests, registry, source findings. Scenario creation and modification dialogs are a separate workflow."
  Plan: "Reuse original scenario marks and copy owners, port ScDocument::CopyScenario and ScDocShell::UseScenario with history, and expose native range selector in each applicable grid pane. Keep existing file policies."
  Verify Steps: "Mount scenario metadata from ODS, verify native visible frames and names, switch one-way and two-way scenarios, active flags, note/value/formula contents, protection, marks, Undo/Redo and ODS reopening. Run affected Vitest files with one worker, Office typecheck, scoped formatting lint JSDoc, dependency and size gates, routing, Calc registry and provenance."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-11-29T10:20:22.139Z — VERIFY — ok

    By: CODER

    Note: 42 Calc tests passed in 10 affected files with one worker. Office types, dependencies, file size, scoped formatting, ESLint and JSDoc, policy routing, Calc inventory and provenance passed.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-11-29T10:20:08.213Z, excerpt_hash=sha256:a725101401da3ca30adab9c9c7adb85587abf64b77ec563c42e3f3f840ddf5a9

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office-calc/.agentplane/tasks/202611291006-J83ZS0/blueprint/resolved-snapshot.json
    - old_digest: 301ebeb1853d65288f2a46adee4b8e4f74802065957150fc36d7c5d10603575a
    - current_digest: 301ebeb1853d65288f2a46adee4b8e4f74802065957150fc36d7c5d10603575a
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202611291006-J83ZS0

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202611291006-J83ZS0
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
    The base sheet draws the original union of Show Frame scenario ranges, names the active scheme and offers only intersecting scenario sheets from its contiguous group. SelectScenario accepts the original Name property, produces the original name/comment/protection list, and returns the typed name item. Protection is evaluated over the incoming scenario marks before any copy-back begins.

    CopyScenario updates overlapping active scenarios in workbook order, performs TwoWay write-back, and copies marked values, formulas and notes with existing column clone and reference owners. Undo captures the affected contents and original scenario metadata in a native Undo document and restores the base sheet and block mode. Redo runs the original scenario operation. CALC-922 records the native reverse-copy extra allocation and the sheet-boundary guard. The original scenarios.py B1:B4 selection and A1/B1 scenario names are represented as a saved ODS fixture here. Its creation dialog belongs to the separate scenario creation workflow.

    - Command: vitest run -c ../../output/calc-next/vitest.GE34WV.config.ts --project calc --maxWorkers 1 --testTimeout 120000 --reporter verbose src/sc/browser/presentation/{calc-scenarios,calc-workbench,calc-sheet-protection}.test.tsx src/sc/source/filter/xml/{ods-what-if,ods-cell-notes}.test.ts src/sc/source/ui/view/{tabview3,paste-editability}.test.ts src/sc/source/core/data/{clipboard-attribute-copy,merge-cells,reference-protocol}.test.ts
      Result: pass. Evidence: 42 tests in 10 files. Scope: saved ODS scenario switching, formula/note copy and history, native protection, attribute and merge copy and view setup.
    - Command: npm run typecheck --workspace @vite-office/office, npm run check:dependencies, npm run check:file-size, node .agentplane/policy/check-routing.mjs, npm run inventory:parity:calc, scoped Prettier, ESLint and JSDoc, provenance and semantics, git diff --check.
      Result: pass. Evidence: 15 authored sources passed scoped JSDoc, 14 runtime owners passed provenance and Calc inventory reported zero semantic violations.
id_source: "generated"
---
## Summary

Connect saved Calc scenarios to grid frames and selection history

Expose the native saved scenario marks, range frames and selection, apply original content-copy and two-way lifecycle through Undo and Redo.

## Scope

Apply saved contiguous scenario sheets, original marked ranges, editable-destination checks, two-way write-back, range frame and selector, SelectScenario slot and Undo/Redo. Preserve current file and scenario metadata ownership. Include affected tests, registry, source findings. Scenario creation and modification dialogs are a separate workflow.

## Plan

Reuse original scenario marks and copy owners, port ScDocument::CopyScenario and ScDocShell::UseScenario with history, and expose native range selector in each applicable grid pane. Keep existing file policies.

## Verify Steps

Mount scenario metadata from ODS, verify native visible frames and names, switch one-way and two-way scenarios, active flags, note/value/formula contents, protection, marks, Undo/Redo and ODS reopening. Run affected Vitest files with one worker, Office typecheck, scoped formatting lint JSDoc, dependency and size gates, routing, Calc registry and provenance.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-11-29T10:20:22.139Z — VERIFY — ok

By: CODER

Note: 42 Calc tests passed in 10 affected files with one worker. Office types, dependencies, file size, scoped formatting, ESLint and JSDoc, policy routing, Calc inventory and provenance passed.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-11-29T10:20:08.213Z, excerpt_hash=sha256:a725101401da3ca30adab9c9c7adb85587abf64b77ec563c42e3f3f840ddf5a9

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office-calc/.agentplane/tasks/202611291006-J83ZS0/blueprint/resolved-snapshot.json
- old_digest: 301ebeb1853d65288f2a46adee4b8e4f74802065957150fc36d7c5d10603575a
- current_digest: 301ebeb1853d65288f2a46adee4b8e4f74802065957150fc36d7c5d10603575a
- route_changed: no
- safe_command: agentplane blueprint snapshot 202611291006-J83ZS0

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202611291006-J83ZS0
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

The base sheet draws the original union of Show Frame scenario ranges, names the active scheme and offers only intersecting scenario sheets from its contiguous group. SelectScenario accepts the original Name property, produces the original name/comment/protection list, and returns the typed name item. Protection is evaluated over the incoming scenario marks before any copy-back begins.

CopyScenario updates overlapping active scenarios in workbook order, performs TwoWay write-back, and copies marked values, formulas and notes with existing column clone and reference owners. Undo captures the affected contents and original scenario metadata in a native Undo document and restores the base sheet and block mode. Redo runs the original scenario operation. CALC-922 records the native reverse-copy extra allocation and the sheet-boundary guard. The original scenarios.py B1:B4 selection and A1/B1 scenario names are represented as a saved ODS fixture here. Its creation dialog belongs to the separate scenario creation workflow.

- Command: vitest run -c ../../output/calc-next/vitest.GE34WV.config.ts --project calc --maxWorkers 1 --testTimeout 120000 --reporter verbose src/sc/browser/presentation/{calc-scenarios,calc-workbench,calc-sheet-protection}.test.tsx src/sc/source/filter/xml/{ods-what-if,ods-cell-notes}.test.ts src/sc/source/ui/view/{tabview3,paste-editability}.test.ts src/sc/source/core/data/{clipboard-attribute-copy,merge-cells,reference-protocol}.test.ts
  Result: pass. Evidence: 42 tests in 10 files. Scope: saved ODS scenario switching, formula/note copy and history, native protection, attribute and merge copy and view setup.
- Command: npm run typecheck --workspace @vite-office/office, npm run check:dependencies, npm run check:file-size, node .agentplane/policy/check-routing.mjs, npm run inventory:parity:calc, scoped Prettier, ESLint and JSDoc, provenance and semantics, git diff --check.
  Result: pass. Evidence: 15 authored sources passed scoped JSDoc, 14 runtime owners passed provenance and Calc inventory reported zero semantic violations.

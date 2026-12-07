---
id: "202612071144-RKMNQP"
title: "Connect native Calc Duplicate Sheet and grouped sheet-copy history"
result_summary: "Calc duplicates marked worksheets and their represented document state from both original menus."
status: "DONE"
priority: "med"
owner: "CODER"
revision: 9
origin:
  system: "manual"
depends_on: []
tags:
  - "calc"
  - "sheet"
verify: []
plan_approval:
  state: "approved"
  updated_at: "2026-12-07T11:44:37.498Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-12-07T12:03:29.610Z"
  updated_by: "CODER"
  note: "85 affected tests across 13 suites with one worker; static checks and 42 provenance markers passed. Pinned Navigator sequence and two source copy/redo differences verified."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-12-07T12:03:48.902Z"
  updated_by: "EVALUATOR"
  note: "Native Duplicate Sheet dispatch, names, grouping, and history match the represented baseline."
  evaluated_sha: "2f9b6af05a5d9eb872cc9d8509c2fbccfc05b11e"
  blueprint_digest: "f12dc592a1729390bd6a590e728cec52bfb746aa73b72d136abe51334c4d7447"
  evidence_refs:
    - ".agentplane/tasks/202612071144-RKMNQP/README.md"
    - ".agentplane/tasks/202612071144-RKMNQP/quality/20261207-120348902-recovery-context/quality-report.json"
    - ".agentplane/tasks/202612071144-RKMNQP/quality/20261207-120348902-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202612071144-RKMNQP/quality/20261207-120348902-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202612071144-RKMNQP/blueprint/resolved-snapshot.json"
    - "85 tests with one worker across 13 affected suites"
    - "42 validated markers across 12 covered runtime modules"
    - "docs/program/calc-upstream-suspected-issues.md#calc-1065"
  findings:
    - "Persistent scenario settings and view data follow the original initial copy and redo lookup rules."
commit:
  hash: "2f9b6af05a5d9eb872cc9d8509c2fbccfc05b11e"
  message: "✨ RKMNQP calc: connect native sheet duplication and history"
comments:
  -
    author: "CODER"
    body: "Start: continue direct-mode task in current checkout."
  -
    author: "CODER"
    body: "Verified: native duplicate command, grouped history, Navigator and preservation of the source copy/redo behavior."
events:
  -
    type: "status"
    at: "2026-12-07T11:44:48.118Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: continue direct-mode task in current checkout."
  -
    type: "verify"
    at: "2026-12-07T12:03:29.610Z"
    author: "CODER"
    state: "ok"
    note: "85 affected tests across 13 suites with one worker; static checks and 42 provenance markers passed. Pinned Navigator sequence and two source copy/redo differences verified."
  -
    type: "status"
    at: "2026-12-07T12:05:21.891Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: native duplicate command, grouped history, Navigator and preservation of the source copy/redo behavior."
doc_version: 3
doc_updated_at: "2026-12-07T12:05:21.892Z"
doc_updated_by: "CODER"
description: "Expose the existing sheet-copy mechanisms through Duplicate Sheet, with source multi-selection, valid copy names, formula and sheet metadata, selection, and undo and redo."
sections:
  Summary: |-
    Connect native Calc Duplicate Sheet and grouped sheet-copy history

    Expose the existing sheet-copy mechanisms through Duplicate Sheet, with source multi-selection, valid copy names, formula and sheet metadata, selection, and undo and redo.
  Scope: |-
    - In scope: Expose the existing sheet-copy mechanisms through Duplicate Sheet, with source multi-selection, valid copy names, formula and sheet metadata, selection, and undo and redo.
    - Out of scope: unrelated refactors not required for "Connect native Calc Duplicate Sheet and grouped sheet-copy history".
  Plan: "Connect the original Duplicate Sheet command in the Sheet menu and sheet-tab context menu. Follow LibreOffice's selected-sheet copy order, insertion anchor, source naming, protection and change-tracking gates, and copy-history ownership. Reuse existing sheet insertion/reference updates, table copying, name copying and native undo infrastructure. Include copied formulas, local/global used names, sheet formats and worksheet metadata supported by the current model. Port tdf150307 and cover multiple selected sheets, history, menu routing and navigation. Keep testing restricted to affected Calc suites."
  Verify Steps: |-
    1. Port tdf150307 and verify registered command/menu behavior, duplicate naming, multi-sheet ordering and selection, independent formatting and formula references, and grouped undo/redo.
    2. Run affected sheet-copy, named-range, insertion/deletion, menu, and persistence tests with one worker. Run typecheck, scoped lint and formatting, docs, resources, dependency and file-size checks, scoped provenance and diff checks.
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-12-07T12:03:29.610Z — VERIFY — ok

    By: CODER

    Note: 85 affected tests across 13 suites with one worker; static checks and 42 provenance markers passed. Pinned Navigator sequence and two source copy/redo differences verified.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-07T12:03:28.533Z, excerpt_hash=sha256:fc31db68ef4ed8eb3376e458f19891780534eaef63ee6679b4c4c083ba7f4148

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office-calc/.agentplane/tasks/202612071144-RKMNQP/blueprint/resolved-snapshot.json
    - old_digest: f12dc592a1729390bd6a590e728cec52bfb746aa73b72d136abe51334c4d7447
    - current_digest: f12dc592a1729390bd6a590e728cec52bfb746aa73b72d136abe51334c4d7447
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202612071144-RKMNQP

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202612071144-RKMNQP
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
    - Command: From apps/office, `NODE_OPTIONS=--max-old-space-size=1536 ../../node_modules/.bin/vitest run --config ../../output/calc-next/XDPBX1-vitest.config.ts --maxWorkers=1 --testTimeout=90000 src/sc/browser/presentation/calc-{duplicate-sheet,sheet-delete,named-ranges,scenarios}.test.tsx src/sc/source/core/data/{native-table-undo,clipboard-undo-init}.test.ts src/sc/source/core/tool/token-copy.test.ts src/sc/source/ui/view/viewdata.settings.test.ts src/sc/uiconfig/scalc/ui-resources.test.tsx src/sc/source/filter/xml/ods-{named-expressions,database-descriptors,sheet-protection,cell-notes}.test.ts`.
    - Result: pass, 85 tests across 13 affected suites with one worker.
    - Evidence: The pinned tdf150307 and tdf150829 Navigator sequence passes. Both original menu entries invoke the native slot. Marked copies preserve insertion order, live formulas and local name scopes, original database token lookup, sheet layout, and undo/redo. Workbook protection and change tracking gate the command.
    - Scope: browser sheet navigation and history, native table and reference owners, generated menus, and the ODS owners of copied names, database ranges, protection, and notes.

    - Commands: `npm run typecheck`, `xargs node_modules/.bin/eslint < output/calc-next/duplicate-source-paths.txt`, `xargs node_modules/.bin/prettier --check < output/calc-next/duplicate-source-paths.txt`, `npm run check:docs`, `npm run check:calc-resources`, `npm run check:dependencies`, `npm run check:file-size`, `node_modules/.bin/tsx output/calc-next/duplicate-provenance.ts`, `git diff --check`.
    - Result: pass. Scoped provenance resolves 42 markers across 12 runtime modules with zero semantic violations.
    - Upstream findings: CALC-1065 records the change in scenario lookup between initial copy and Redo. CALC-1066 records the switch from copying to moving per-tab view data on Redo. Both behaviors are preserved and covered by browser tests.
    - Scope limitation: embedded chart and pivot drawings and macro modules need their respective document models.
    - Skipped: full suite. Reason: user requires affected suites only to avoid machine overload. Risk: unrelated suites were outside verification scope. Approval: user.
id_source: "generated"
---
## Summary

Connect native Calc Duplicate Sheet and grouped sheet-copy history

Expose the existing sheet-copy mechanisms through Duplicate Sheet, with source multi-selection, valid copy names, formula and sheet metadata, selection, and undo and redo.

## Scope

- In scope: Expose the existing sheet-copy mechanisms through Duplicate Sheet, with source multi-selection, valid copy names, formula and sheet metadata, selection, and undo and redo.
- Out of scope: unrelated refactors not required for "Connect native Calc Duplicate Sheet and grouped sheet-copy history".

## Plan

Connect the original Duplicate Sheet command in the Sheet menu and sheet-tab context menu. Follow LibreOffice's selected-sheet copy order, insertion anchor, source naming, protection and change-tracking gates, and copy-history ownership. Reuse existing sheet insertion/reference updates, table copying, name copying and native undo infrastructure. Include copied formulas, local/global used names, sheet formats and worksheet metadata supported by the current model. Port tdf150307 and cover multiple selected sheets, history, menu routing and navigation. Keep testing restricted to affected Calc suites.

## Verify Steps

1. Port tdf150307 and verify registered command/menu behavior, duplicate naming, multi-sheet ordering and selection, independent formatting and formula references, and grouped undo/redo.
2. Run affected sheet-copy, named-range, insertion/deletion, menu, and persistence tests with one worker. Run typecheck, scoped lint and formatting, docs, resources, dependency and file-size checks, scoped provenance and diff checks.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-12-07T12:03:29.610Z — VERIFY — ok

By: CODER

Note: 85 affected tests across 13 suites with one worker; static checks and 42 provenance markers passed. Pinned Navigator sequence and two source copy/redo differences verified.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-07T12:03:28.533Z, excerpt_hash=sha256:fc31db68ef4ed8eb3376e458f19891780534eaef63ee6679b4c4c083ba7f4148

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office-calc/.agentplane/tasks/202612071144-RKMNQP/blueprint/resolved-snapshot.json
- old_digest: f12dc592a1729390bd6a590e728cec52bfb746aa73b72d136abe51334c4d7447
- current_digest: f12dc592a1729390bd6a590e728cec52bfb746aa73b72d136abe51334c4d7447
- route_changed: no
- safe_command: agentplane blueprint snapshot 202612071144-RKMNQP

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202612071144-RKMNQP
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

- Command: From apps/office, `NODE_OPTIONS=--max-old-space-size=1536 ../../node_modules/.bin/vitest run --config ../../output/calc-next/XDPBX1-vitest.config.ts --maxWorkers=1 --testTimeout=90000 src/sc/browser/presentation/calc-{duplicate-sheet,sheet-delete,named-ranges,scenarios}.test.tsx src/sc/source/core/data/{native-table-undo,clipboard-undo-init}.test.ts src/sc/source/core/tool/token-copy.test.ts src/sc/source/ui/view/viewdata.settings.test.ts src/sc/uiconfig/scalc/ui-resources.test.tsx src/sc/source/filter/xml/ods-{named-expressions,database-descriptors,sheet-protection,cell-notes}.test.ts`.
- Result: pass, 85 tests across 13 affected suites with one worker.
- Evidence: The pinned tdf150307 and tdf150829 Navigator sequence passes. Both original menu entries invoke the native slot. Marked copies preserve insertion order, live formulas and local name scopes, original database token lookup, sheet layout, and undo/redo. Workbook protection and change tracking gate the command.
- Scope: browser sheet navigation and history, native table and reference owners, generated menus, and the ODS owners of copied names, database ranges, protection, and notes.

- Commands: `npm run typecheck`, `xargs node_modules/.bin/eslint < output/calc-next/duplicate-source-paths.txt`, `xargs node_modules/.bin/prettier --check < output/calc-next/duplicate-source-paths.txt`, `npm run check:docs`, `npm run check:calc-resources`, `npm run check:dependencies`, `npm run check:file-size`, `node_modules/.bin/tsx output/calc-next/duplicate-provenance.ts`, `git diff --check`.
- Result: pass. Scoped provenance resolves 42 markers across 12 runtime modules with zero semantic violations.
- Upstream findings: CALC-1065 records the change in scenario lookup between initial copy and Redo. CALC-1066 records the switch from copying to moving per-tab view data on Redo. Both behaviors are preserved and covered by browser tests.
- Scope limitation: embedded chart and pivot drawings and macro modules need their respective document models.
- Skipped: full suite. Reason: user requires affected suites only to avoid machine overload. Risk: unrelated suites were outside verification scope. Approval: user.

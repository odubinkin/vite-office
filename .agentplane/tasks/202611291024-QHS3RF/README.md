---
id: "202611291024-QHS3RF"
title: "Connect Calc scenario creation and range extension"
result_summary: "connected scenario creation and range extension in Calc"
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
  updated_at: "2026-11-29T10:24:58.700Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-11-29T10:39:45.666Z"
  updated_by: "CODER"
  note: "46 Calc tests passed in 10 affected files with one worker. The dialog-specific recheck passed all 5 tests after a lint cleanup. Office typecheck, formatting, ESLint, JSDoc, dependency, size, routing, pinned provenance and Calc inventory passed."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-11-29T10:40:00.068Z"
  updated_by: "EVALUATOR"
  note: "Scenario creation and range extension use the native Calc commands, dialog defaults, marked sheet copy, and tab history."
  evaluated_sha: "237bc1c59bce6b6734a4c446b27174c6acf68bdc"
  blueprint_digest: "7271f459d023f8316ed1caa42cc3abf95a18e7ef8d5eadfee7b556cccc306862"
  evidence_refs:
    - ".agentplane/tasks/202611291024-QHS3RF/README.md"
    - ".agentplane/tasks/202611291024-QHS3RF/quality/20261129-104000068-recovery-context/quality-report.json"
    - ".agentplane/tasks/202611291024-QHS3RF/quality/20261129-104000068-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202611291024-QHS3RF/quality/20261129-104000068-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202611291024-QHS3RF/blueprint/resolved-snapshot.json"
    - "46 Vitest cases in 10 affected Calc files; 5 scenario tests after lint cleanup; Office types, module policy, registry, and provenance pass"
  findings:
    - "The ported LibreOffice B1:B4 interaction and affected Calc checks passed. ODS preserves scenario marks, and adjacent sheet formula listeners and database references survive creation, undo, and redo."
commit:
  hash: "237bc1c59bce6b6734a4c446b27174c6acf68bdc"
  message: "🧩 QHS3RF code: connect Calc scenario creation and extension"
comments:
  -
    author: "CODER"
    body: "Start: continue direct-mode task in current checkout."
  -
    author: "CODER"
    body: "Verified: ported the native Calc scenario creation interactions and checked range extension, sheet history, and ODS roundtrips in 46 focused tests."
events:
  -
    type: "status"
    at: "2026-11-29T10:25:06.725Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: continue direct-mode task in current checkout."
  -
    type: "verify"
    at: "2026-11-29T10:39:45.666Z"
    author: "CODER"
    state: "ok"
    note: "46 Calc tests passed in 10 affected files with one worker. The dialog-specific recheck passed all 5 tests after a lint cleanup. Office typecheck, formatting, ESLint, JSDoc, dependency, size, routing, pinned provenance and Calc inventory passed."
  -
    type: "status"
    at: "2026-11-29T10:41:46.096Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: ported the native Calc scenario creation interactions and checked range extension, sheet history, and ODS roundtrips in 46 focused tests."
doc_version: 3
doc_updated_at: "2026-11-29T10:41:46.097Z"
doc_updated_by: "CODER"
description: "Port Scenario Manager, copy and insertion lifecycle, scenario options, creation history and native extension through the existing saved-scenario model."
sections:
  Summary: |-
    Connect Calc scenario creation and range extension

    Port Scenario Manager, copy and insertion lifecycle, scenario options, creation history and native extension through the existing saved-scenario model.
  Scope: "Scenario Manager create and extend command, dialog and native defaults, selected versus whole-sheet copy, scenario marks/protection, adjacent insertion and reference/selection integrity, creation and extension Undo/Redo and ODS. Include relevant tests, registry and documented source findings. Existing saved selection and file policies remain as before."
  Plan: "Use pinned ScNewScenarioDlg, ScViewFunc, ScDocShell, TableContentCopier and original scenario history contracts. Reuse existing sheet copying, reference updates, pattern operations, sheet modal and ODS owners. Port native creation interaction and critical edge cases."
  Verify Steps: "Port both Scenario Manager calls from native scenarios.py, verify defaults and validation, named scenarios, copy bounds, copy-back, whole-sheet visibility and extension, source formulas and sheets after insertion, Undo/Redo and ODS. Run affected Vitest files with one worker, Office typecheck, scoped formatting lint JSDoc, dependencies, file size, policy routing, Calc inventory and provenance."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-11-29T10:39:45.666Z — VERIFY — ok

    By: CODER

    Note: 46 Calc tests passed in 10 affected files with one worker. The dialog-specific recheck passed all 5 tests after a lint cleanup. Office typecheck, formatting, ESLint, JSDoc, dependency, size, routing, pinned provenance and Calc inventory passed.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-11-29T10:39:33.479Z, excerpt_hash=sha256:9b7c77018e38bd605dba50facb491279cc7199f1dc4fb7c74525bc186033da6c

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office-calc/.agentplane/tasks/202611291024-QHS3RF/blueprint/resolved-snapshot.json
    - old_digest: 7271f459d023f8316ed1caa42cc3abf95a18e7ef8d5eadfee7b556cccc306862
    - current_digest: 7271f459d023f8316ed1caa42cc3abf95a18e7ef8d5eadfee7b556cccc306862
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202611291024-QHS3RF

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202611291024-QHS3RF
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
    - Command: From apps/office, `../../node_modules/.bin/vitest run -c ../../output/calc-next/vitest.GE34WV.config.ts --project calc --maxWorkers 1 --testTimeout 120000 --reporter verbose src/sc/browser/presentation/{calc-scenarios,calc-workbench,calc-sheet-protection,calc-database-range}.test.tsx src/sc/source/filter/xml/{ods-what-if,ods-named-expressions,ods-database-ranges}.test.ts src/sc/source/core/data/{reference-protocol,clipboard-attribute-copy}.test.ts src/sc/source/ui/view/tabview3.test.ts`.
    - Result: pass.
    - Evidence: 10 files, 46 tests. Both native Scenario Manager interactions using B1:B4 are ported. Coverage includes warning and default options, range extension, whole-sheet visibility, typed arguments, copy-back, ODS roundtrip, Undo and Redo, database owner indices, and formula listeners on surviving sheets.
    - Scope: scenario UI, sheet state and protocol, and affected document filters. The targeted configuration restricts this run to Calc as requested.

    - Command: `npm run typecheck --workspace @vite-office/office`; `git diff --check`; `xargs node_modules/.bin/prettier --check < output/calc-next/QHS3RF-paths.txt`; `xargs node_modules/.bin/eslint < output/calc-next/QHS3RF-source-paths.txt`; `node output/calc-next/QHS3RF-jsdoc.mjs`; `node .agentplane/policy/check-routing.mjs`; `npm run check:dependencies`; `npm run check:file-size`; `node_modules/.bin/tsx output/calc-next/QHS3RF-provenance.ts`; `node_modules/.bin/tsx output/calc-next/QHS3RF-semantics.ts`; `npm run inventory:parity:calc`.
    - Result: pass.
    - Evidence: 17 authored files passed JSDoc, 16 runtime owners have provenance (11 mapped), and Calc inventory reported zero semantic violations.
    - Scope: source, policy, dependencies, file size, registry and pinned LibreOffice responsibility mappings.

    - CALC-923 through CALC-925 document pinned native behavior retained for the protected option default, scenario balance after Undo, and tab selection after Redo.
    - Browser profile availability leaves the author blank in default comments. Arbitrary drawing object transfer and Navigator scenario property editing lie beyond this command's implementation scope.
id_source: "generated"
---
## Summary

Connect Calc scenario creation and range extension

Port Scenario Manager, copy and insertion lifecycle, scenario options, creation history and native extension through the existing saved-scenario model.

## Scope

Scenario Manager create and extend command, dialog and native defaults, selected versus whole-sheet copy, scenario marks/protection, adjacent insertion and reference/selection integrity, creation and extension Undo/Redo and ODS. Include relevant tests, registry and documented source findings. Existing saved selection and file policies remain as before.

## Plan

Use pinned ScNewScenarioDlg, ScViewFunc, ScDocShell, TableContentCopier and original scenario history contracts. Reuse existing sheet copying, reference updates, pattern operations, sheet modal and ODS owners. Port native creation interaction and critical edge cases.

## Verify Steps

Port both Scenario Manager calls from native scenarios.py, verify defaults and validation, named scenarios, copy bounds, copy-back, whole-sheet visibility and extension, source formulas and sheets after insertion, Undo/Redo and ODS. Run affected Vitest files with one worker, Office typecheck, scoped formatting lint JSDoc, dependencies, file size, policy routing, Calc inventory and provenance.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-11-29T10:39:45.666Z — VERIFY — ok

By: CODER

Note: 46 Calc tests passed in 10 affected files with one worker. The dialog-specific recheck passed all 5 tests after a lint cleanup. Office typecheck, formatting, ESLint, JSDoc, dependency, size, routing, pinned provenance and Calc inventory passed.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-11-29T10:39:33.479Z, excerpt_hash=sha256:9b7c77018e38bd605dba50facb491279cc7199f1dc4fb7c74525bc186033da6c

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office-calc/.agentplane/tasks/202611291024-QHS3RF/blueprint/resolved-snapshot.json
- old_digest: 7271f459d023f8316ed1caa42cc3abf95a18e7ef8d5eadfee7b556cccc306862
- current_digest: 7271f459d023f8316ed1caa42cc3abf95a18e7ef8d5eadfee7b556cccc306862
- route_changed: no
- safe_command: agentplane blueprint snapshot 202611291024-QHS3RF

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202611291024-QHS3RF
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

- Command: From apps/office, `../../node_modules/.bin/vitest run -c ../../output/calc-next/vitest.GE34WV.config.ts --project calc --maxWorkers 1 --testTimeout 120000 --reporter verbose src/sc/browser/presentation/{calc-scenarios,calc-workbench,calc-sheet-protection,calc-database-range}.test.tsx src/sc/source/filter/xml/{ods-what-if,ods-named-expressions,ods-database-ranges}.test.ts src/sc/source/core/data/{reference-protocol,clipboard-attribute-copy}.test.ts src/sc/source/ui/view/tabview3.test.ts`.
- Result: pass.
- Evidence: 10 files, 46 tests. Both native Scenario Manager interactions using B1:B4 are ported. Coverage includes warning and default options, range extension, whole-sheet visibility, typed arguments, copy-back, ODS roundtrip, Undo and Redo, database owner indices, and formula listeners on surviving sheets.
- Scope: scenario UI, sheet state and protocol, and affected document filters. The targeted configuration restricts this run to Calc as requested.

- Command: `npm run typecheck --workspace @vite-office/office`; `git diff --check`; `xargs node_modules/.bin/prettier --check < output/calc-next/QHS3RF-paths.txt`; `xargs node_modules/.bin/eslint < output/calc-next/QHS3RF-source-paths.txt`; `node output/calc-next/QHS3RF-jsdoc.mjs`; `node .agentplane/policy/check-routing.mjs`; `npm run check:dependencies`; `npm run check:file-size`; `node_modules/.bin/tsx output/calc-next/QHS3RF-provenance.ts`; `node_modules/.bin/tsx output/calc-next/QHS3RF-semantics.ts`; `npm run inventory:parity:calc`.
- Result: pass.
- Evidence: 17 authored files passed JSDoc, 16 runtime owners have provenance (11 mapped), and Calc inventory reported zero semantic violations.
- Scope: source, policy, dependencies, file size, registry and pinned LibreOffice responsibility mappings.

- CALC-923 through CALC-925 document pinned native behavior retained for the protected option default, scenario balance after Undo, and tab selection after Redo.
- Browser profile availability leaves the author blank in default comments. Arbitrary drawing object transfer and Navigator scenario property editing lie beyond this command's implementation scope.

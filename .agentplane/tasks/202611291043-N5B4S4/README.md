---
id: "202611291043-N5B4S4"
title: "Connect Calc Navigator scenario selection and properties"
result_summary: "connected Calc Navigator scenario selection and properties"
status: "DONE"
priority: "med"
owner: "CODER"
revision: 9
origin:
  system: "manual"
depends_on:
  - "202611291024-QHS3RF"
tags:
  - "code"
verify:
  - "Run affected Calc UI and ODS Vitest files with one worker, Office typecheck, formatting, ESLint, JSDoc, policy routing, dependencies, source size, Calc inventory and source provenance."
plan_approval:
  state: "approved"
  updated_at: "2026-11-29T10:43:41.653Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-11-29T10:51:27.731Z"
  updated_by: "CODER"
  note: "42 Calc tests passed in six affected files with one worker. Office types, scoped formatting, ESLint, JSDoc, dependency, size, routing, pinned provenance and Calc inventory passed."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-11-29T10:51:29.346Z"
  updated_by: "EVALUATOR"
  note: "Calc Navigator consumes native scenario state, applies named scenarios, and opens the original properties flow with metadata history."
  evaluated_sha: "2e8e68b996e72eb01b083f68e5a33fddad6c73de"
  blueprint_digest: "955137b8010285d8a5c6e242618a6bde0f2e99557820aaa8e64039ac1694e7e3"
  evidence_refs:
    - ".agentplane/tasks/202611291043-N5B4S4/README.md"
    - ".agentplane/tasks/202611291043-N5B4S4/quality/20261129-105129346-recovery-context/quality-report.json"
    - ".agentplane/tasks/202611291043-N5B4S4/quality/20261129-105129346-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202611291043-N5B4S4/quality/20261129-105129346-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202611291043-N5B4S4/blueprint/resolved-snapshot.json"
    - "42 passing tests in 6 affected Calc files, 15 JSDoc-checked sources and zero semantic inventory violations"
  findings:
    - "Targeted UI and ODS cases cover both Navigator entry points, comments, activation, edit initialization, protection, name collisions and persistence. The task isolates scenario deletion and broader contents for separate work."
commit:
  hash: "2e8e68b996e72eb01b083f68e5a33fddad6c73de"
  message: "🧩 N5B4S4 code: connect Calc Navigator scenario selection and properties"
comments:
  -
    author: "CODER"
    body: "Start: connect the native Navigator scenario state and property editing to the Calc workbench."
  -
    author: "CODER"
    body: "Verified: native Calc Navigator scenario selection and properties passed 42 targeted tests, including keyboard activation, metadata history, and ODS persistence."
events:
  -
    type: "status"
    at: "2026-11-29T10:43:55.537Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: connect the native Navigator scenario state and property editing to the Calc workbench."
  -
    type: "verify"
    at: "2026-11-29T10:51:27.731Z"
    author: "CODER"
    state: "ok"
    note: "42 Calc tests passed in six affected files with one worker. Office types, scoped formatting, ESLint, JSDoc, dependency, size, routing, pinned provenance and Calc inventory passed."
  -
    type: "status"
    at: "2026-11-29T10:52:43.939Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: native Calc Navigator scenario selection and properties passed 42 targeted tests, including keyboard activation, metadata history, and ODS persistence."
doc_version: 3
doc_updated_at: "2026-11-29T10:52:43.940Z"
doc_updated_by: "CODER"
description: "Connect the native Calc Navigator scenario list and comment, scenario activation, and original scenario properties dialog and history using existing document state."
sections:
  Summary: |-
    Connect Calc Navigator scenario selection and properties

    Connect the native Calc Navigator scenario list and comment, scenario activation, and original scenario properties dialog and history using existing document state.
  Scope: |-
    - In scope: Connect the native Calc Navigator scenario list and comment, scenario activation, and original scenario properties dialog and history using existing document state.
    - Out of scope: unrelated refactors not required for "Connect Calc Navigator scenario selection and properties".
  Plan: "Trace Navigator panel, ScScenarioWindow and document shell to the pinned sources. Implement the existing Navigator command and its scenario list and comment mode, apply scenarios using the native slot, and edit scenario properties via the original slot, dialog state and metadata undo. Keep the default sheet content mode navigable through the available sheet model. Scope scenario management to selection and edit; generic sheet deletion with native reference restoration and other Navigator categories remain separate. Record preserved source quirks and update Calc provenance and inventory."
  Verify Steps: "Verify F5 and View Navigator, native scenario list/selection/comment/keyboard, property edit and protection, name collision, undo/redo and ODS through affected Calc UI and filter suites with one worker. Run Office types, scoped Prettier, ESLint and JSDoc, routing, dependencies, source size, inventory and pinned provenance."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-11-29T10:51:27.731Z — VERIFY — ok

    By: CODER

    Note: 42 Calc tests passed in six affected files with one worker. Office types, scoped formatting, ESLint, JSDoc, dependency, size, routing, pinned provenance and Calc inventory passed.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-11-29T10:51:13.869Z, excerpt_hash=sha256:ca7638ad5092c88856b7280c988b7d160b819f237cbfe7aea307332cffdf5786

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office-calc/.agentplane/tasks/202611291043-N5B4S4/blueprint/resolved-snapshot.json
    - old_digest: 955137b8010285d8a5c6e242618a6bde0f2e99557820aaa8e64039ac1694e7e3
    - current_digest: 955137b8010285d8a5c6e242618a6bde0f2e99557820aaa8e64039ac1694e7e3
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202611291043-N5B4S4

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202611291043-N5B4S4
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
    - Command: From apps/office, `../../node_modules/.bin/vitest run -c ../../output/calc-next/vitest.GE34WV.config.ts --project calc --maxWorkers 1 --testTimeout 120000 --reporter verbose src/sc/browser/presentation/{calc-scenarios,calc-workbench,calc-sheet-protection,calc-sheet-popup}.test.tsx src/sc/source/filter/xml/ods-what-if.test.ts src/sc/source/core/data/document.sheet-names.test.ts`.
    - Result: pass.
    - Evidence: 42 tests in 6 affected Calc files, including 8 scenario cases. Navigator opens through F5 and the View menu, lists sheet scenarios, routes scenario-sheet entries to their base, shows a selected scenario comment or the scenario sheet's sole comment, and applies a scenario on Return. Properties cover protection, cancellation, valid rename, name collision, CopyAll initialization, Undo, Redo, and ODS persistence.
    - Scope: mounted Calc UI, source sheet-name boundary and ODS scenario state. The targeted run uses a single worker as requested.

    - Command: `npm run typecheck --workspace @vite-office/office`; `git diff --check`; `xargs node_modules/.bin/prettier --check < output/calc-next/N5B4S4-paths.txt`; `xargs node_modules/.bin/eslint < output/calc-next/N5B4S4-source-paths.txt`; `node output/calc-next/N5B4S4-jsdoc.mjs`; `node .agentplane/policy/check-routing.mjs`; `npm run check:dependencies`; `npm run check:file-size`; `node_modules/.bin/tsx output/calc-next/N5B4S4-provenance.ts`; `node_modules/.bin/tsx output/calc-next/N5B4S4-semantics.ts`; `npm run inventory:parity:calc`.
    - Result: pass.
    - Evidence: 15 authored files passed JSDoc, 14 runtime owners have provenance (5 mapped), and Calc inventory reported zero semantic violations.
    - Scope: source, policy, dependencies, file size and pinned LibreOffice mappings.

    - CALC-926 and CALC-927 record the original behavior when a requested edit name collides and when the editor initializes a saved CopyAll scenario.
    - Navigator uses an independent browser dock and the current workbook's Sheets contents. Scenario deletion, other content categories and selection across documents remain separate work.
    - The pinned Graphify file exceeds the installed CLI's 512 MiB parser limit. The local Calc Graphify query and direct pinned source inspection supplied source context for this change.
id_source: "generated"
---
## Summary

Connect Calc Navigator scenario selection and properties

Connect the native Calc Navigator scenario list and comment, scenario activation, and original scenario properties dialog and history using existing document state.

## Scope

- In scope: Connect the native Calc Navigator scenario list and comment, scenario activation, and original scenario properties dialog and history using existing document state.
- Out of scope: unrelated refactors not required for "Connect Calc Navigator scenario selection and properties".

## Plan

Trace Navigator panel, ScScenarioWindow and document shell to the pinned sources. Implement the existing Navigator command and its scenario list and comment mode, apply scenarios using the native slot, and edit scenario properties via the original slot, dialog state and metadata undo. Keep the default sheet content mode navigable through the available sheet model. Scope scenario management to selection and edit; generic sheet deletion with native reference restoration and other Navigator categories remain separate. Record preserved source quirks and update Calc provenance and inventory.

## Verify Steps

Verify F5 and View Navigator, native scenario list/selection/comment/keyboard, property edit and protection, name collision, undo/redo and ODS through affected Calc UI and filter suites with one worker. Run Office types, scoped Prettier, ESLint and JSDoc, routing, dependencies, source size, inventory and pinned provenance.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-11-29T10:51:27.731Z — VERIFY — ok

By: CODER

Note: 42 Calc tests passed in six affected files with one worker. Office types, scoped formatting, ESLint, JSDoc, dependency, size, routing, pinned provenance and Calc inventory passed.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-11-29T10:51:13.869Z, excerpt_hash=sha256:ca7638ad5092c88856b7280c988b7d160b819f237cbfe7aea307332cffdf5786

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office-calc/.agentplane/tasks/202611291043-N5B4S4/blueprint/resolved-snapshot.json
- old_digest: 955137b8010285d8a5c6e242618a6bde0f2e99557820aaa8e64039ac1694e7e3
- current_digest: 955137b8010285d8a5c6e242618a6bde0f2e99557820aaa8e64039ac1694e7e3
- route_changed: no
- safe_command: agentplane blueprint snapshot 202611291043-N5B4S4

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202611291043-N5B4S4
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

- Command: From apps/office, `../../node_modules/.bin/vitest run -c ../../output/calc-next/vitest.GE34WV.config.ts --project calc --maxWorkers 1 --testTimeout 120000 --reporter verbose src/sc/browser/presentation/{calc-scenarios,calc-workbench,calc-sheet-protection,calc-sheet-popup}.test.tsx src/sc/source/filter/xml/ods-what-if.test.ts src/sc/source/core/data/document.sheet-names.test.ts`.
- Result: pass.
- Evidence: 42 tests in 6 affected Calc files, including 8 scenario cases. Navigator opens through F5 and the View menu, lists sheet scenarios, routes scenario-sheet entries to their base, shows a selected scenario comment or the scenario sheet's sole comment, and applies a scenario on Return. Properties cover protection, cancellation, valid rename, name collision, CopyAll initialization, Undo, Redo, and ODS persistence.
- Scope: mounted Calc UI, source sheet-name boundary and ODS scenario state. The targeted run uses a single worker as requested.

- Command: `npm run typecheck --workspace @vite-office/office`; `git diff --check`; `xargs node_modules/.bin/prettier --check < output/calc-next/N5B4S4-paths.txt`; `xargs node_modules/.bin/eslint < output/calc-next/N5B4S4-source-paths.txt`; `node output/calc-next/N5B4S4-jsdoc.mjs`; `node .agentplane/policy/check-routing.mjs`; `npm run check:dependencies`; `npm run check:file-size`; `node_modules/.bin/tsx output/calc-next/N5B4S4-provenance.ts`; `node_modules/.bin/tsx output/calc-next/N5B4S4-semantics.ts`; `npm run inventory:parity:calc`.
- Result: pass.
- Evidence: 15 authored files passed JSDoc, 14 runtime owners have provenance (5 mapped), and Calc inventory reported zero semantic violations.
- Scope: source, policy, dependencies, file size and pinned LibreOffice mappings.

- CALC-926 and CALC-927 record the original behavior when a requested edit name collides and when the editor initializes a saved CopyAll scenario.
- Navigator uses an independent browser dock and the current workbook's Sheets contents. Scenario deletion, other content categories and selection across documents remain separate work.
- The pinned Graphify file exceeds the installed CLI's 512 MiB parser limit. The local Calc Graphify query and direct pinned source inspection supplied source context for this change.

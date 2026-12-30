---
id: "202612300211-9J4H00"
title: "Audit Writer merged cell navigation after paragraph splits and joins"
result_summary: "Preserve Writer traversal row through selected paragraph deletion and replay"
status: "DONE"
priority: "med"
owner: "CODER"
revision: 9
origin:
  system: "manual"
depends_on: []
tags:
  - "code"
verify: []
plan_approval:
  state: "approved"
  updated_at: "2026-12-30T02:11:36.669Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-12-30T02:15:02.395Z"
  updated_by: "CODER"
  note: "Passed 2593 targeted tests, five focused cases including cross-cell deletion, 14 Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-12-30T02:15:02.914Z"
  updated_by: "EVALUATOR"
  note: "Preserve Writer traversal row through selected paragraph deletion and replay"
  evaluated_sha: "c6807268e1c88ccf4ec3bafbf392e0e62d59ffa7"
  blueprint_digest: "3e5fa1b893a735ebc065c27d8d2425da4a11e5030d1a73cd5c0b8523b047bb66"
  evidence_refs:
    - ".agentplane/tasks/202612300211-9J4H00/README.md"
    - ".agentplane/tasks/202612300211-9J4H00/quality/20261230-021502914-recovery-context/quality-report.json"
    - ".agentplane/tasks/202612300211-9J4H00/quality/20261230-021502914-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202612300211-9J4H00/quality/20261230-021502914-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202612300211-9J4H00/blueprint/resolved-snapshot.json"
    - "c6807268e1c88ccf4ec3bafbf392e0e62d59ffa7"
  findings:
    - "Passed 2593 targeted tests, five focused cases including cross-cell deletion, 14 Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
commit:
  hash: "c6807268e1c88ccf4ec3bafbf392e0e62d59ffa7"
  message: "🐛 9J4H00 code: Preserve Writer traversal row through selected paragraph deletion and replay"
comments:
  -
    author: "CODER"
    body: "Start: Check Writer paragraph edits and navigation through vertical merges."
  -
    author: "CODER"
    body: "Verified: Passed 2593 targeted tests, five focused cases including cross-cell deletion, 14 Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
events:
  -
    type: "status"
    at: "2026-12-30T02:11:37.025Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Check Writer paragraph edits and navigation through vertical merges."
  -
    type: "verify"
    at: "2026-12-30T02:15:02.395Z"
    author: "CODER"
    state: "ok"
    note: "Passed 2593 targeted tests, five focused cases including cross-cell deletion, 14 Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
  -
    type: "status"
    at: "2026-12-30T02:16:08.425Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: Passed 2593 targeted tests, five focused cases including cross-cell deletion, 14 Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
doc_version: 3
doc_updated_at: "2026-12-30T02:16:08.426Z"
doc_updated_by: "CODER"
description: "Compare connected Enter and Backspace paths and history with pinned Writer sources and correct confirmed cursor or traversal errors."
sections:
  Summary: |-
    Audit Writer merged cell navigation after paragraph splits and joins

    Compare connected Enter and Backspace paths and history with pinned Writer sources and correct confirmed cursor or traversal errors.
  Scope: |-
    - In scope: Compare connected Enter and Backspace paths and history with pinned Writer sources and correct confirmed cursor or traversal errors.
    - Out of scope: unrelated refactors not required for "Audit Writer merged cell navigation after paragraph splits and joins".
  Plan: "Trace paragraph splitting and joining inside vertical merges through undo, redo and Tab. Reproduce and fix confirmed traversal mismatches and cover normal navigation."
  Verify Steps: "Compare pinned Writer sources. Run targeted Writer table and paragraph tests and Chrome traversal scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-12-30T02:15:02.395Z — VERIFY — ok

    By: CODER

    Note: Passed 2593 targeted tests, five focused cases including cross-cell deletion, 14 Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-30T02:15:01.747Z, excerpt_hash=sha256:24105ef1c681245eb55ce92359e20e0f3bb4d18c8c53c977d3cac2680e74e5b8

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612300211-9J4H00/blueprint/resolved-snapshot.json
    - old_digest: 3e5fa1b893a735ebc065c27d8d2425da4a11e5030d1a73cd5c0b8523b047bb66
    - current_digest: 3e5fa1b893a735ebc065c27d8d2425da4a11e5030d1a73cd5c0b8523b047bb66
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202612300211-9J4H00

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202612300211-9J4H00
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
    Command: node_modules/.bin/playwright test --config apps/office/playwright.9J4H00.config.ts --project writer --workers=1 --timeout=35000 writer-table-travel.spec.ts -g "merged paragraph"
    Command: cd apps/office && npm run test:writer -- native-table-traversal -t "merged paragraph" --maxWorkers=1 --testTimeout=120000
    Result: fail before fix for selected breaks. Chrome reached Right0 instead of Right1. Both selection directions lost the signed offset. Ordinary joins passed.
    Command: cd apps/office && ../../node_modules/.bin/vite build
    Command: node_modules/.bin/playwright test --config apps/office/playwright.9J4H00.config.ts --project writer --workers=1 --timeout=35000 writer-table-travel.spec.ts -g "merged paragraph|merged cell text|final covered|Tab traverses|Tab and Shift Tab|Writer Tab|after Tab|resume the covered|paragraph arrows skip a covered"
    Command: cd apps/office && npm run test:writer -- native-table-traversal native-table-shell-owner native-insert-table-history native-table-selection-ownership undobj.test native-split-history eddel.test native-table-delete native-table-editing native-selected-insertion native-shell-insert-modes wrtsh1.test --maxWorkers=1 --testTimeout=120000
    Command: cd apps/office && npm run test:writer -- native-table-traversal -t "merged paragraph" --maxWorkers=1 --testTimeout=120000
    Command: git diff --check && node_modules/.bin/eslint apps/office/src/sw/source/core/edit/eddel.ts apps/office/src/sw/source/uibase/wrtsh/native-table-traversal.test.ts apps/office/e2e/writer-table-travel.spec.ts --max-warnings 0 && node_modules/.bin/prettier --check apps/office/src/sw/source/core/edit/eddel.ts apps/office/src/sw/source/uibase/wrtsh/native-table-traversal.test.ts apps/office/e2e/writer-table-travel.spec.ts
    Command: node -e 'const ts=require("typescript"), path=require("path"), cf=ts.readConfigFile("apps/office/tsconfig.json",ts.sys.readFile), config=ts.parseJsonConfigFileContent(cf.config,ts.sys,path.resolve("apps/office")), names=process.argv.slice(1).map(f=>path.resolve(f)), prog=ts.createProgram([...names,"apps/office/src/test/setup.ts",...config.fileNames.filter(x=>x.endsWith(".d.ts"))],{...config.options,types:[...config.options.types,"node"],noEmit:true}); for(const n of names){const f=prog.getSourceFile(n);for(const d of [...prog.getSyntacticDiagnostics(f),...prog.getSemanticDiagnostics(f)]){console.log(n,d.code,ts.flattenDiagnosticMessageText(d.messageText," "));process.exitCode=1}}' apps/office/src/sw/source/core/edit/eddel.ts apps/office/src/sw/source/uibase/wrtsh/native-table-traversal.test.ts apps/office/e2e/writer-table-travel.spec.ts
    Result: pass. 2593 tests and 14 Chrome scenarios, plus five focused tests after adding cross-cell coverage.
    Evidence: Pinned eddel.cxx DeleteSel normalizes the existing PaM after DeleteAndJoin. unspnd.cxx and crsrsh.cxx use the current shell cursor for split history. swcrsr.cxx GoPrevNextCell resolves the covered row on travel.
    Scope: Preserve Writer row offsets on deletion endpoints within the same master. Inferred native behavior from sources without live desktop execution. Temporary Chrome config copied from .agentplane/tmp/playwright.local.config.ts and removed.
id_source: "generated"
---
## Summary

Audit Writer merged cell navigation after paragraph splits and joins

Compare connected Enter and Backspace paths and history with pinned Writer sources and correct confirmed cursor or traversal errors.

## Scope

- In scope: Compare connected Enter and Backspace paths and history with pinned Writer sources and correct confirmed cursor or traversal errors.
- Out of scope: unrelated refactors not required for "Audit Writer merged cell navigation after paragraph splits and joins".

## Plan

Trace paragraph splitting and joining inside vertical merges through undo, redo and Tab. Reproduce and fix confirmed traversal mismatches and cover normal navigation.

## Verify Steps

Compare pinned Writer sources. Run targeted Writer table and paragraph tests and Chrome traversal scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-12-30T02:15:02.395Z — VERIFY — ok

By: CODER

Note: Passed 2593 targeted tests, five focused cases including cross-cell deletion, 14 Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-30T02:15:01.747Z, excerpt_hash=sha256:24105ef1c681245eb55ce92359e20e0f3bb4d18c8c53c977d3cac2680e74e5b8

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612300211-9J4H00/blueprint/resolved-snapshot.json
- old_digest: 3e5fa1b893a735ebc065c27d8d2425da4a11e5030d1a73cd5c0b8523b047bb66
- current_digest: 3e5fa1b893a735ebc065c27d8d2425da4a11e5030d1a73cd5c0b8523b047bb66
- route_changed: no
- safe_command: agentplane blueprint snapshot 202612300211-9J4H00

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202612300211-9J4H00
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

Command: node_modules/.bin/playwright test --config apps/office/playwright.9J4H00.config.ts --project writer --workers=1 --timeout=35000 writer-table-travel.spec.ts -g "merged paragraph"
Command: cd apps/office && npm run test:writer -- native-table-traversal -t "merged paragraph" --maxWorkers=1 --testTimeout=120000
Result: fail before fix for selected breaks. Chrome reached Right0 instead of Right1. Both selection directions lost the signed offset. Ordinary joins passed.
Command: cd apps/office && ../../node_modules/.bin/vite build
Command: node_modules/.bin/playwright test --config apps/office/playwright.9J4H00.config.ts --project writer --workers=1 --timeout=35000 writer-table-travel.spec.ts -g "merged paragraph|merged cell text|final covered|Tab traverses|Tab and Shift Tab|Writer Tab|after Tab|resume the covered|paragraph arrows skip a covered"
Command: cd apps/office && npm run test:writer -- native-table-traversal native-table-shell-owner native-insert-table-history native-table-selection-ownership undobj.test native-split-history eddel.test native-table-delete native-table-editing native-selected-insertion native-shell-insert-modes wrtsh1.test --maxWorkers=1 --testTimeout=120000
Command: cd apps/office && npm run test:writer -- native-table-traversal -t "merged paragraph" --maxWorkers=1 --testTimeout=120000
Command: git diff --check && node_modules/.bin/eslint apps/office/src/sw/source/core/edit/eddel.ts apps/office/src/sw/source/uibase/wrtsh/native-table-traversal.test.ts apps/office/e2e/writer-table-travel.spec.ts --max-warnings 0 && node_modules/.bin/prettier --check apps/office/src/sw/source/core/edit/eddel.ts apps/office/src/sw/source/uibase/wrtsh/native-table-traversal.test.ts apps/office/e2e/writer-table-travel.spec.ts
Command: node -e 'const ts=require("typescript"), path=require("path"), cf=ts.readConfigFile("apps/office/tsconfig.json",ts.sys.readFile), config=ts.parseJsonConfigFileContent(cf.config,ts.sys,path.resolve("apps/office")), names=process.argv.slice(1).map(f=>path.resolve(f)), prog=ts.createProgram([...names,"apps/office/src/test/setup.ts",...config.fileNames.filter(x=>x.endsWith(".d.ts"))],{...config.options,types:[...config.options.types,"node"],noEmit:true}); for(const n of names){const f=prog.getSourceFile(n);for(const d of [...prog.getSyntacticDiagnostics(f),...prog.getSemanticDiagnostics(f)]){console.log(n,d.code,ts.flattenDiagnosticMessageText(d.messageText," "));process.exitCode=1}}' apps/office/src/sw/source/core/edit/eddel.ts apps/office/src/sw/source/uibase/wrtsh/native-table-traversal.test.ts apps/office/e2e/writer-table-travel.spec.ts
Result: pass. 2593 tests and 14 Chrome scenarios, plus five focused tests after adding cross-cell coverage.
Evidence: Pinned eddel.cxx DeleteSel normalizes the existing PaM after DeleteAndJoin. unspnd.cxx and crsrsh.cxx use the current shell cursor for split history. swcrsr.cxx GoPrevNextCell resolves the covered row on travel.
Scope: Preserve Writer row offsets on deletion endpoints within the same master. Inferred native behavior from sources without live desktop execution. Temporary Chrome config copied from .agentplane/tmp/playwright.local.config.ts and removed.

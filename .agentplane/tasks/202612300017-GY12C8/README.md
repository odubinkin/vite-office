---
id: "202612300017-GY12C8"
title: "Audit Calc caret movement at wrapped line boundaries"
result_summary: "Retain Calc caret height across short and empty vertical lines"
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
  updated_at: "2026-12-30T00:18:41.880Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-12-30T00:22:03.370Z"
  updated_by: "CODER"
  note: "Passed 28 Calc input and layout tests, 32 Chrome editor scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-12-30T00:22:03.890Z"
  updated_by: "EVALUATOR"
  note: "Retain Calc caret height across short and empty vertical lines"
  evaluated_sha: "7299b1e73c920d8b4ef25c8cad64a52a61e458fc"
  blueprint_digest: "c776e0793b0e1c57024ed1aab99e42246784e994dcb505b4dcfb9df4df9e02ec"
  evidence_refs:
    - ".agentplane/tasks/202612300017-GY12C8/README.md"
    - ".agentplane/tasks/202612300017-GY12C8/quality/20261230-002203890-recovery-context/quality-report.json"
    - ".agentplane/tasks/202612300017-GY12C8/quality/20261230-002203890-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202612300017-GY12C8/quality/20261230-002203890-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202612300017-GY12C8/blueprint/resolved-snapshot.json"
    - "7299b1e73c920d8b4ef25c8cad64a52a61e458fc"
  findings:
    - "Passed 28 Calc input and layout tests, 32 Chrome editor scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
commit:
  hash: "7299b1e73c920d8b4ef25c8cad64a52a61e458fc"
  message: "🐛 GY12C8 code: Retain Calc caret height across short and empty vertical lines"
comments:
  -
    author: "CODER"
    body: "Start: Correct the existing Calc line movement and verify it against pinned resources."
  -
    author: "CODER"
    body: "Verified: Passed 28 Calc input and layout tests, 32 Chrome editor scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
events:
  -
    type: "status"
    at: "2026-12-30T00:18:42.242Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Correct the existing Calc line movement and verify it against pinned resources."
  -
    type: "verify"
    at: "2026-12-30T00:22:03.370Z"
    author: "CODER"
    state: "ok"
    note: "Passed 28 Calc input and layout tests, 32 Chrome editor scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
  -
    type: "status"
    at: "2026-12-30T00:22:54.724Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: Passed 28 Calc input and layout tests, 32 Chrome editor scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
doc_version: 3
doc_updated_at: "2026-12-30T00:22:54.725Z"
doc_updated_by: "CODER"
description: "Compare the connected cell and formula editors with pinned EditEngine at line boundaries. Fix confirmed cursor and selection mismatches and verify actual edits in Chrome."
sections:
  Summary: |-
    Audit Calc caret movement at wrapped line boundaries

    Compare the connected cell and formula editors with pinned EditEngine at line boundaries. Fix confirmed cursor and selection mismatches and verify actual edits in Chrome.
  Scope: |-
    - In scope: Compare the connected cell and formula editors with pinned EditEngine at line boundaries. Fix confirmed cursor and selection mismatches and verify actual edits in Chrome.
    - Out of scope: unrelated refactors not required for "Audit Calc caret movement at wrapped line boundaries".
  Plan: "Compare visual line travel across wrapped, short and empty lines in the Calc input editors with EditEngine. Correct loss of the remembered inline position in vertical writing, including Shift and changes of direction. Check insertion and editor focus in Chrome."
  Verify Steps: "Compare pinned EditEngine MoveCursor, CursorUp and CursorDown. Run targeted Calc input unit and Chrome scenarios, scoped TypeScript, ESLint, Prettier and git diff --check."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-12-30T00:22:03.370Z — VERIFY — ok

    By: CODER

    Note: Passed 28 Calc input and layout tests, 32 Chrome editor scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-30T00:22:02.716Z, excerpt_hash=sha256:dfcf704e138c7a328d73e0ea7aeb066c32dfb70562ce4e10a06bbb3873f6b910

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612300017-GY12C8/blueprint/resolved-snapshot.json
    - old_digest: c776e0793b0e1c57024ed1aab99e42246784e994dcb505b4dcfb9df4df9e02ec
    - current_digest: c776e0793b0e1c57024ed1aab99e42246784e994dcb505b4dcfb9df4df9e02ec
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202612300017-GY12C8

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202612300017-GY12C8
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
    Command: node_modules/.bin/playwright test --config apps/office/playwright.GY12C8.config.ts --project calc --workers=1 --timeout=45000 cell-text-fit.spec.ts cell-selection.spec.ts formula-bar-resize.spec.ts -g "vertical columns"
    Result: failed before implementation. After traversing an empty or single-character column, insertion happened at offset zero or one instead of two. Both passed after correction.
    Command: cd apps/office && npm run test:calc -- calc-input-mode calc-input-traversal calc-cell-text-layout calc-wrap-text --maxWorkers=1 --testTimeout=120000
    Command: cd apps/office && ../../node_modules/.bin/vite build
    Command: node_modules/.bin/playwright test --config apps/office/playwright.GY12C8.config.ts --project calc --workers=1 --timeout=45000 cell-text-fit.spec.ts cell-selection.spec.ts formula-bar-resize.spec.ts -g "vertical draft|vertical columns|EditEngine vertical travel|EditEngine page movement|input line boundaries|wrapped lines|EditEngine character travel"
    Command: git diff --check && node_modules/.bin/eslint apps/office/src/sc/browser/presentation/cell-input-selection.ts apps/office/e2e/calc/cell-text-fit.spec.ts --max-warnings 0 && node_modules/.bin/prettier --check apps/office/src/sc/browser/presentation/cell-input-selection.ts apps/office/e2e/calc/cell-text-fit.spec.ts
    Command: node -e 'const ts=require("typescript"), path=require("path"), cf=ts.readConfigFile("apps/office/tsconfig.json",ts.sys.readFile), config=ts.parseJsonConfigFileContent(cf.config,ts.sys,path.resolve("apps/office")), names=process.argv.slice(1).map(f=>path.resolve(f)), prog=ts.createProgram([...names,"apps/office/src/test/setup.ts",...config.fileNames.filter(x=>x.endsWith(".d.ts"))],{...config.options,types:[...config.options.types,"node"],noEmit:true}); for(const n of names){const f=prog.getSourceFile(n);for(const d of [...prog.getSyntacticDiagnostics(f),...prog.getSemanticDiagnostics(f)]){console.log(n,d.code,ts.flattenDiagnosticMessageText(d.messageText," "));process.exitCode=1}}' apps/office/src/sc/browser/presentation/cell-input-selection.ts apps/office/e2e/calc/cell-text-fit.spec.ts
    Result: pass
    Evidence: Pinned editeng/source/editeng/impedit2.cxx MoveCursor translates direction keys and CursorUp and CursorDown retain mnTravelXPos across successive lines. Chrome tests verify forward insertion and reverse Shift selection through empty and short columns, the mirrored input line, focus, Escape, horizontal wrapping and page travel.
    Scope: Existing Calc input editors. Temporary Chrome config copied from .agentplane/tmp/playwright.local.config.ts and removed.
id_source: "generated"
---
## Summary

Audit Calc caret movement at wrapped line boundaries

Compare the connected cell and formula editors with pinned EditEngine at line boundaries. Fix confirmed cursor and selection mismatches and verify actual edits in Chrome.

## Scope

- In scope: Compare the connected cell and formula editors with pinned EditEngine at line boundaries. Fix confirmed cursor and selection mismatches and verify actual edits in Chrome.
- Out of scope: unrelated refactors not required for "Audit Calc caret movement at wrapped line boundaries".

## Plan

Compare visual line travel across wrapped, short and empty lines in the Calc input editors with EditEngine. Correct loss of the remembered inline position in vertical writing, including Shift and changes of direction. Check insertion and editor focus in Chrome.

## Verify Steps

Compare pinned EditEngine MoveCursor, CursorUp and CursorDown. Run targeted Calc input unit and Chrome scenarios, scoped TypeScript, ESLint, Prettier and git diff --check.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-12-30T00:22:03.370Z — VERIFY — ok

By: CODER

Note: Passed 28 Calc input and layout tests, 32 Chrome editor scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-30T00:22:02.716Z, excerpt_hash=sha256:dfcf704e138c7a328d73e0ea7aeb066c32dfb70562ce4e10a06bbb3873f6b910

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612300017-GY12C8/blueprint/resolved-snapshot.json
- old_digest: c776e0793b0e1c57024ed1aab99e42246784e994dcb505b4dcfb9df4df9e02ec
- current_digest: c776e0793b0e1c57024ed1aab99e42246784e994dcb505b4dcfb9df4df9e02ec
- route_changed: no
- safe_command: agentplane blueprint snapshot 202612300017-GY12C8

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202612300017-GY12C8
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

Command: node_modules/.bin/playwright test --config apps/office/playwright.GY12C8.config.ts --project calc --workers=1 --timeout=45000 cell-text-fit.spec.ts cell-selection.spec.ts formula-bar-resize.spec.ts -g "vertical columns"
Result: failed before implementation. After traversing an empty or single-character column, insertion happened at offset zero or one instead of two. Both passed after correction.
Command: cd apps/office && npm run test:calc -- calc-input-mode calc-input-traversal calc-cell-text-layout calc-wrap-text --maxWorkers=1 --testTimeout=120000
Command: cd apps/office && ../../node_modules/.bin/vite build
Command: node_modules/.bin/playwright test --config apps/office/playwright.GY12C8.config.ts --project calc --workers=1 --timeout=45000 cell-text-fit.spec.ts cell-selection.spec.ts formula-bar-resize.spec.ts -g "vertical draft|vertical columns|EditEngine vertical travel|EditEngine page movement|input line boundaries|wrapped lines|EditEngine character travel"
Command: git diff --check && node_modules/.bin/eslint apps/office/src/sc/browser/presentation/cell-input-selection.ts apps/office/e2e/calc/cell-text-fit.spec.ts --max-warnings 0 && node_modules/.bin/prettier --check apps/office/src/sc/browser/presentation/cell-input-selection.ts apps/office/e2e/calc/cell-text-fit.spec.ts
Command: node -e 'const ts=require("typescript"), path=require("path"), cf=ts.readConfigFile("apps/office/tsconfig.json",ts.sys.readFile), config=ts.parseJsonConfigFileContent(cf.config,ts.sys,path.resolve("apps/office")), names=process.argv.slice(1).map(f=>path.resolve(f)), prog=ts.createProgram([...names,"apps/office/src/test/setup.ts",...config.fileNames.filter(x=>x.endsWith(".d.ts"))],{...config.options,types:[...config.options.types,"node"],noEmit:true}); for(const n of names){const f=prog.getSourceFile(n);for(const d of [...prog.getSyntacticDiagnostics(f),...prog.getSemanticDiagnostics(f)]){console.log(n,d.code,ts.flattenDiagnosticMessageText(d.messageText," "));process.exitCode=1}}' apps/office/src/sc/browser/presentation/cell-input-selection.ts apps/office/e2e/calc/cell-text-fit.spec.ts
Result: pass
Evidence: Pinned editeng/source/editeng/impedit2.cxx MoveCursor translates direction keys and CursorUp and CursorDown retain mnTravelXPos across successive lines. Chrome tests verify forward insertion and reverse Shift selection through empty and short columns, the mirrored input line, focus, Escape, horizontal wrapping and page travel.
Scope: Existing Calc input editors. Temporary Chrome config copied from .agentplane/tmp/playwright.local.config.ts and removed.

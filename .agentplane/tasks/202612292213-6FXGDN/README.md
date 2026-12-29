---
id: "202612292213-6FXGDN"
title: "Audit Calc split window editing and cursor overlays"
result_summary: "Show live Calc edits in all visible panes and during formula line input"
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
  updated_at: "2026-12-29T22:13:54.458Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-12-29T22:19:07.241Z"
  updated_by: "CODER"
  note: "Passed 68 targeted Calc tests including a nine-test rerun with additional assertions, 25 Chrome scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-12-29T22:19:07.762Z"
  updated_by: "EVALUATOR"
  note: "Show live Calc edits in all visible panes and during formula line input"
  evaluated_sha: "9d718e505968a40bce654f641ace74d7bbcdaf5b"
  blueprint_digest: "1272c48552a434065c0dbcfeaacccc7b70f609a619290414b05f8eafa107b7eb"
  evidence_refs:
    - ".agentplane/tasks/202612292213-6FXGDN/README.md"
    - ".agentplane/tasks/202612292213-6FXGDN/quality/20261229-221907762-recovery-context/quality-report.json"
    - ".agentplane/tasks/202612292213-6FXGDN/quality/20261229-221907762-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202612292213-6FXGDN/quality/20261229-221907762-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202612292213-6FXGDN/blueprint/resolved-snapshot.json"
    - "9d718e505968a40bce654f641ace74d7bbcdaf5b"
  findings:
    - "Passed 68 targeted Calc tests including a nine-test rerun with additional assertions, 25 Chrome scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check."
commit:
  hash: "9d718e505968a40bce654f641ace74d7bbcdaf5b"
  message: "🐛 6FXGDN code: Show live Calc edits in all visible panes and during formula line input"
comments:
  -
    author: "CODER"
    body: "Start: Compare keyboard behavior of existing Calc grid with pinned ScTabView and test in Chrome."
  -
    author: "CODER"
    body: "Verified: Passed 68 targeted Calc tests including a nine-test rerun with additional assertions, 25 Chrome scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check."
events:
  -
    type: "status"
    at: "2026-12-29T22:13:54.818Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Compare keyboard behavior of existing Calc grid with pinned ScTabView and test in Chrome."
  -
    type: "verify"
    at: "2026-12-29T22:19:07.241Z"
    author: "CODER"
    state: "ok"
    note: "Passed 68 targeted Calc tests including a nine-test rerun with additional assertions, 25 Chrome scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check."
  -
    type: "status"
    at: "2026-12-29T22:20:13.052Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: Passed 68 targeted Calc tests including a nine-test rerun with additional assertions, 25 Chrome scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check."
doc_version: 3
doc_updated_at: "2026-12-29T22:20:13.053Z"
doc_updated_by: "CODER"
description: "Compare visible edit state, cursor and interaction in split Calc views with pinned ScTabView, repair confirmed discrepancies in existing grid editing and cover live input, cancel and commit."
sections:
  Summary: |-
    Audit Calc split window editing and cursor overlays

    Compare visible edit state, cursor and interaction in split Calc views with pinned ScTabView, repair confirmed discrepancies in existing grid editing and cover live input, cancel and commit.
  Scope: |-
    - In scope: Compare visible edit state, cursor and interaction in split Calc views with pinned ScTabView, repair confirmed discrepancies in existing grid editing and cover live input, cancel and commit.
    - Out of scope: unrelated refactors not required for "Audit Calc split window editing and cursor overlays".
  Plan: "Compare split pane editing and cursor rendering against pinned ScTabView. Reproduce differences in the Calc grid editing. Correct existing editing behavior and add regression coverage."
  Verify Steps: "Inspect pinned source. Run targeted Calc grid editing unit tests and Calc grid editing Chrome scenarios, scoped ESLint, Prettier and git diff --check."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-12-29T22:19:07.241Z — VERIFY — ok

    By: CODER

    Note: Passed 68 targeted Calc tests including a nine-test rerun with additional assertions, 25 Chrome scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-29T22:19:06.599Z, excerpt_hash=sha256:1303808c2cb832edb420eff8f0b35ecc343e92733e36a55909115eb70b8c5400

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612292213-6FXGDN/blueprint/resolved-snapshot.json
    - old_digest: 1272c48552a434065c0dbcfeaacccc7b70f609a619290414b05f8eafa107b7eb
    - current_digest: 1272c48552a434065c0dbcfeaacccc7b70f609a619290414b05f8eafa107b7eb
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202612292213-6FXGDN

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202612292213-6FXGDN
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
    Command: node_modules/.bin/playwright test --config apps/office/playwright.6FXGDN.config.ts --workers=1 --timeout=45000 xlsx-split-grid.spec.ts -g "live draft"
    Result: fail before implementation. No draft mirrors during either cell or input line editing in overlapping panes.
    Command: cd apps/office && ../../node_modules/.bin/vite build
    Command: cd apps/office && npm run test:calc -- calc-input-mode.test.tsx calc-input-traversal.test.tsx calc-page-cursor.test.tsx calc-character-format.test.tsx calc-formula-pointing.test.tsx calc-pane-commands.test.tsx --maxWorkers=1 --testTimeout=120000
    Command: cd apps/office && npm run test:calc -- calc-input-mode.test.tsx --maxWorkers=1 --testTimeout=120000
    Command: node_modules/.bin/playwright test --config apps/office/playwright.6FXGDN.config.ts --workers=1 --timeout=45000 xlsx-split-grid.spec.ts formula-bar.spec.ts formula-pointing.spec.ts
    Command: git diff --check && node_modules/.bin/eslint apps/office/src/sc/browser/presentation/ScGridWindow.tsx apps/office/src/sc/browser/presentation/ScCellInput.tsx apps/office/e2e/calc/xlsx-split-grid.spec.ts apps/office/src/sc/browser/presentation/calc-workbench.tsx apps/office/src/sc/browser/presentation/calc-input-mode.test.tsx --max-warnings 0 && node_modules/.bin/prettier --check apps/office/src/sc/browser/presentation/ScGridWindow.tsx apps/office/src/sc/browser/presentation/ScCellInput.tsx apps/office/e2e/calc/xlsx-split-grid.spec.ts apps/office/src/sc/browser/presentation/calc-workbench.tsx apps/office/src/sc/browser/presentation/calc-input-mode.test.tsx
    Command: node -e 'const ts=require("typescript"), path=require("path"), cf=ts.readConfigFile("apps/office/tsconfig.json",ts.sys.readFile), config=ts.parseJsonConfigFileContent(cf.config,ts.sys,path.resolve("apps/office")), names=process.argv.slice(1).map(f=>path.resolve(f)), prog=ts.createProgram([...names,"apps/office/src/test/setup.ts",...config.fileNames.filter(x=>x.endsWith(".d.ts"))],{...config.options,types:[...config.options.types,"node"],noEmit:true}); for(const n of names){const f=prog.getSourceFile(n);for(const d of [...prog.getSyntacticDiagnostics(f),...prog.getSemanticDiagnostics(f)]){console.log(n,d.code,ts.flattenDiagnosticMessageText(d.messageText," "));process.exitCode=1}}' apps/office/src/sc/browser/presentation/ScGridWindow.tsx apps/office/src/sc/browser/presentation/ScCellInput.tsx apps/office/e2e/calc/xlsx-split-grid.spec.ts apps/office/src/sc/browser/presentation/calc-workbench.tsx apps/office/src/sc/browser/presentation/calc-input-mode.test.tsx
    Result: pass
    Evidence: Pinned sc/source/ui/view/tabview3.cxx MakeEditView uses one engine across visible panes and suppresses cell cursor overlays. sc/source/ui/app/inputhdl.cxx SetMode posts a grid edit view for both TOP and TABLE. Verified draft visibility, single focus owner, cancel and commit, multiline and rejected formula state, range pointing and scrolling.
    Scope: Existing Calc grid and formula bar editing. Temporary Chrome config copied from .agentplane/tmp/playwright.local.config.ts and removed.
id_source: "generated"
---
## Summary

Audit Calc split window editing and cursor overlays

Compare visible edit state, cursor and interaction in split Calc views with pinned ScTabView, repair confirmed discrepancies in existing grid editing and cover live input, cancel and commit.

## Scope

- In scope: Compare visible edit state, cursor and interaction in split Calc views with pinned ScTabView, repair confirmed discrepancies in existing grid editing and cover live input, cancel and commit.
- Out of scope: unrelated refactors not required for "Audit Calc split window editing and cursor overlays".

## Plan

Compare split pane editing and cursor rendering against pinned ScTabView. Reproduce differences in the Calc grid editing. Correct existing editing behavior and add regression coverage.

## Verify Steps

Inspect pinned source. Run targeted Calc grid editing unit tests and Calc grid editing Chrome scenarios, scoped ESLint, Prettier and git diff --check.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-12-29T22:19:07.241Z — VERIFY — ok

By: CODER

Note: Passed 68 targeted Calc tests including a nine-test rerun with additional assertions, 25 Chrome scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-29T22:19:06.599Z, excerpt_hash=sha256:1303808c2cb832edb420eff8f0b35ecc343e92733e36a55909115eb70b8c5400

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612292213-6FXGDN/blueprint/resolved-snapshot.json
- old_digest: 1272c48552a434065c0dbcfeaacccc7b70f609a619290414b05f8eafa107b7eb
- current_digest: 1272c48552a434065c0dbcfeaacccc7b70f609a619290414b05f8eafa107b7eb
- route_changed: no
- safe_command: agentplane blueprint snapshot 202612292213-6FXGDN

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202612292213-6FXGDN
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

Command: node_modules/.bin/playwright test --config apps/office/playwright.6FXGDN.config.ts --workers=1 --timeout=45000 xlsx-split-grid.spec.ts -g "live draft"
Result: fail before implementation. No draft mirrors during either cell or input line editing in overlapping panes.
Command: cd apps/office && ../../node_modules/.bin/vite build
Command: cd apps/office && npm run test:calc -- calc-input-mode.test.tsx calc-input-traversal.test.tsx calc-page-cursor.test.tsx calc-character-format.test.tsx calc-formula-pointing.test.tsx calc-pane-commands.test.tsx --maxWorkers=1 --testTimeout=120000
Command: cd apps/office && npm run test:calc -- calc-input-mode.test.tsx --maxWorkers=1 --testTimeout=120000
Command: node_modules/.bin/playwright test --config apps/office/playwright.6FXGDN.config.ts --workers=1 --timeout=45000 xlsx-split-grid.spec.ts formula-bar.spec.ts formula-pointing.spec.ts
Command: git diff --check && node_modules/.bin/eslint apps/office/src/sc/browser/presentation/ScGridWindow.tsx apps/office/src/sc/browser/presentation/ScCellInput.tsx apps/office/e2e/calc/xlsx-split-grid.spec.ts apps/office/src/sc/browser/presentation/calc-workbench.tsx apps/office/src/sc/browser/presentation/calc-input-mode.test.tsx --max-warnings 0 && node_modules/.bin/prettier --check apps/office/src/sc/browser/presentation/ScGridWindow.tsx apps/office/src/sc/browser/presentation/ScCellInput.tsx apps/office/e2e/calc/xlsx-split-grid.spec.ts apps/office/src/sc/browser/presentation/calc-workbench.tsx apps/office/src/sc/browser/presentation/calc-input-mode.test.tsx
Command: node -e 'const ts=require("typescript"), path=require("path"), cf=ts.readConfigFile("apps/office/tsconfig.json",ts.sys.readFile), config=ts.parseJsonConfigFileContent(cf.config,ts.sys,path.resolve("apps/office")), names=process.argv.slice(1).map(f=>path.resolve(f)), prog=ts.createProgram([...names,"apps/office/src/test/setup.ts",...config.fileNames.filter(x=>x.endsWith(".d.ts"))],{...config.options,types:[...config.options.types,"node"],noEmit:true}); for(const n of names){const f=prog.getSourceFile(n);for(const d of [...prog.getSyntacticDiagnostics(f),...prog.getSemanticDiagnostics(f)]){console.log(n,d.code,ts.flattenDiagnosticMessageText(d.messageText," "));process.exitCode=1}}' apps/office/src/sc/browser/presentation/ScGridWindow.tsx apps/office/src/sc/browser/presentation/ScCellInput.tsx apps/office/e2e/calc/xlsx-split-grid.spec.ts apps/office/src/sc/browser/presentation/calc-workbench.tsx apps/office/src/sc/browser/presentation/calc-input-mode.test.tsx
Result: pass
Evidence: Pinned sc/source/ui/view/tabview3.cxx MakeEditView uses one engine across visible panes and suppresses cell cursor overlays. sc/source/ui/app/inputhdl.cxx SetMode posts a grid edit view for both TOP and TABLE. Verified draft visibility, single focus owner, cancel and commit, multiline and rejected formula state, range pointing and scrolling.
Scope: Existing Calc grid and formula bar editing. Temporary Chrome config copied from .agentplane/tmp/playwright.local.config.ts and removed.

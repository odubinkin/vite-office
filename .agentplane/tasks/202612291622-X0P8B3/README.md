---
id: "202612291622-X0P8B3"
title: "Align Calc Navigator dock and keyboard access on compact sheets"
result_summary: "Keep Calc Navigator and sheet accessible on compact screens and restore focus on F5"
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
  updated_at: "2026-12-29T16:22:40.873Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-12-29T16:25:48.470Z"
  updated_by: "CODER"
  note: "Passed 22 targeted Calc tests, six Chrome scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-12-29T16:25:48.986Z"
  updated_by: "EVALUATOR"
  note: "Keep Calc Navigator and sheet accessible on compact screens and restore focus on F5"
  evaluated_sha: "40aef3dfd5ea11256ee2416d60cbab6da45c9f34"
  blueprint_digest: "c17b2fedd24737fa84721d124bf2260b73b93354e0a0c2951d8c456f9bb6122e"
  evidence_refs:
    - ".agentplane/tasks/202612291622-X0P8B3/README.md"
    - ".agentplane/tasks/202612291622-X0P8B3/quality/20261229-162548986-recovery-context/quality-report.json"
    - ".agentplane/tasks/202612291622-X0P8B3/quality/20261229-162548986-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202612291622-X0P8B3/quality/20261229-162548986-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202612291622-X0P8B3/blueprint/resolved-snapshot.json"
    - "40aef3dfd5ea11256ee2416d60cbab6da45c9f34"
  findings:
    - "Passed 22 targeted Calc tests, six Chrome scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check."
commit:
  hash: "40aef3dfd5ea11256ee2416d60cbab6da45c9f34"
  message: "🐛 X0P8B3 code: Keep Calc Navigator and sheet accessible on compact screens and restore focus on F5"
comments:
  -
    author: "CODER"
    body: "Start: Audit existing Calc Navigator surfaces, compact layout and keyboard navigation."
  -
    author: "CODER"
    body: "Verified: Passed 22 targeted Calc tests, six Chrome scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check."
events:
  -
    type: "status"
    at: "2026-12-29T16:22:41.231Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Audit existing Calc Navigator surfaces, compact layout and keyboard navigation."
  -
    type: "verify"
    at: "2026-12-29T16:25:48.470Z"
    author: "CODER"
    state: "ok"
    note: "Passed 22 targeted Calc tests, six Chrome scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check."
  -
    type: "status"
    at: "2026-12-29T16:26:54.146Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: Passed 22 targeted Calc tests, six Chrome scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check."
doc_version: 3
doc_updated_at: "2026-12-29T16:26:54.146Z"
doc_updated_by: "CODER"
description: "Audit connected Calc Navigator controls, compare pinned navigation, correct compact access and keyboard defects with targeted tests."
sections:
  Summary: |-
    Align Calc Navigator dock and keyboard access on compact sheets

    Audit connected Calc Navigator controls, compare pinned navigation, correct compact access and keyboard defects with targeted tests.
  Scope: |-
    - In scope: Audit connected Calc Navigator controls, compare pinned navigation, correct compact access and keyboard defects with targeted tests.
    - Out of scope: unrelated refactors not required for "Align Calc Navigator dock and keyboard access on compact sheets".
  Plan: "Inspect Calc Navigator rendering and keyboard handling, reproduce and fix discrepancies in the existing UI, validate in Chrome and close."
  Verify Steps: |-
    1. Compare Calc Navigator dialog with shared UI and pinned Calc navigation.
    2. Run targeted browser scenarios for layout and keyboard travel.
    3. Check ESLint, Prettier and git diff --check.
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-12-29T16:25:48.470Z — VERIFY — ok

    By: CODER

    Note: Passed 22 targeted Calc tests, six Chrome scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-29T16:25:47.821Z, excerpt_hash=sha256:764367c3e8a4d3bc3feaa6a35a91c5d4e7777ca15b81ad08c2c112bd89a84046

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612291622-X0P8B3/blueprint/resolved-snapshot.json
    - old_digest: c17b2fedd24737fa84721d124bf2260b73b93354e0a0c2951d8c456f9bb6122e
    - current_digest: c17b2fedd24737fa84721d124bf2260b73b93354e0a0c2951d8c456f9bb6122e
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202612291622-X0P8B3

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202612291622-X0P8B3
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
    Command: cd apps/office && ../../node_modules/.bin/vite build
    Command: cd apps/office && npm run test:calc -- calc-status-bar calc-scenarios calc-sheet-rename calc-duplicate-sheet --maxWorkers=1 --testTimeout=120000
    Command: node_modules/.bin/playwright test --config apps/office/playwright.X0P8B3.config.ts --workers=1 --project=calc calc/navigator-tree.spec.ts calc/functions-sidebar.spec.ts --timeout=60000
    Command: git diff --check && node_modules/.bin/eslint apps/office/e2e/calc/navigator-tree.spec.ts apps/office/src/sc/browser/presentation/CalcSheetDock.tsx apps/office/src/sc/browser/presentation/navipi/ScNavigatorDlg.tsx --max-warnings 0 && node_modules/.bin/prettier --check apps/office/e2e/calc/navigator-tree.spec.ts apps/office/src/sc/browser/presentation/CalcSheetDock.tsx apps/office/src/sc/browser/presentation/navipi/ScNavigatorDlg.tsx
    Command: node -e 'const ts=require("typescript"), path=require("path"), cf=ts.readConfigFile("apps/office/tsconfig.json",ts.sys.readFile), config=ts.parseJsonConfigFileContent(cf.config,ts.sys,path.resolve("apps/office")), names=process.argv.slice(1).map(f=>path.resolve(f)), prog=ts.createProgram([...names,"apps/office/src/test/setup.ts",...config.fileNames.filter(x=>x.endsWith(".d.ts"))],{...config.options,types:[...config.options.types,"node"],noEmit:true}); for(const n of names){const f=prog.getSourceFile(n);for(const d of [...prog.getSyntacticDiagnostics(f),...prog.getSemanticDiagnostics(f)]){console.log(n,d.code,ts.flattenDiagnosticMessageText(d.messageText," "));process.exitCode=1}}' apps/office/e2e/calc/navigator-tree.spec.ts apps/office/src/sc/browser/presentation/CalcSheetDock.tsx apps/office/src/sc/browser/presentation/navipi/ScNavigatorDlg.tsx
    Result: pass
    Evidence: Compared pinned navipi/content.cxx KeyInputHdl settings retention and navipi.cxx ReleaseFocus with dock behavior. Reproduced 102px horizontal overflow, hidden sheet rows and lost grid focus. Verified actual A1 clicks and tree selection across four viewport sizes, retained child selection on F5 reopen and neighboring Functions sidebar behavior. Temporary Playwright config copied from .agentplane/tmp/playwright.local.config.ts and removed.
    Scope: Existing Calc sheet dock, Navigator and browser regression.
id_source: "generated"
---
## Summary

Align Calc Navigator dock and keyboard access on compact sheets

Audit connected Calc Navigator controls, compare pinned navigation, correct compact access and keyboard defects with targeted tests.

## Scope

- In scope: Audit connected Calc Navigator controls, compare pinned navigation, correct compact access and keyboard defects with targeted tests.
- Out of scope: unrelated refactors not required for "Align Calc Navigator dock and keyboard access on compact sheets".

## Plan

Inspect Calc Navigator rendering and keyboard handling, reproduce and fix discrepancies in the existing UI, validate in Chrome and close.

## Verify Steps

1. Compare Calc Navigator dialog with shared UI and pinned Calc navigation.
2. Run targeted browser scenarios for layout and keyboard travel.
3. Check ESLint, Prettier and git diff --check.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-12-29T16:25:48.470Z — VERIFY — ok

By: CODER

Note: Passed 22 targeted Calc tests, six Chrome scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-29T16:25:47.821Z, excerpt_hash=sha256:764367c3e8a4d3bc3feaa6a35a91c5d4e7777ca15b81ad08c2c112bd89a84046

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612291622-X0P8B3/blueprint/resolved-snapshot.json
- old_digest: c17b2fedd24737fa84721d124bf2260b73b93354e0a0c2951d8c456f9bb6122e
- current_digest: c17b2fedd24737fa84721d124bf2260b73b93354e0a0c2951d8c456f9bb6122e
- route_changed: no
- safe_command: agentplane blueprint snapshot 202612291622-X0P8B3

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202612291622-X0P8B3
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

Command: cd apps/office && ../../node_modules/.bin/vite build
Command: cd apps/office && npm run test:calc -- calc-status-bar calc-scenarios calc-sheet-rename calc-duplicate-sheet --maxWorkers=1 --testTimeout=120000
Command: node_modules/.bin/playwright test --config apps/office/playwright.X0P8B3.config.ts --workers=1 --project=calc calc/navigator-tree.spec.ts calc/functions-sidebar.spec.ts --timeout=60000
Command: git diff --check && node_modules/.bin/eslint apps/office/e2e/calc/navigator-tree.spec.ts apps/office/src/sc/browser/presentation/CalcSheetDock.tsx apps/office/src/sc/browser/presentation/navipi/ScNavigatorDlg.tsx --max-warnings 0 && node_modules/.bin/prettier --check apps/office/e2e/calc/navigator-tree.spec.ts apps/office/src/sc/browser/presentation/CalcSheetDock.tsx apps/office/src/sc/browser/presentation/navipi/ScNavigatorDlg.tsx
Command: node -e 'const ts=require("typescript"), path=require("path"), cf=ts.readConfigFile("apps/office/tsconfig.json",ts.sys.readFile), config=ts.parseJsonConfigFileContent(cf.config,ts.sys,path.resolve("apps/office")), names=process.argv.slice(1).map(f=>path.resolve(f)), prog=ts.createProgram([...names,"apps/office/src/test/setup.ts",...config.fileNames.filter(x=>x.endsWith(".d.ts"))],{...config.options,types:[...config.options.types,"node"],noEmit:true}); for(const n of names){const f=prog.getSourceFile(n);for(const d of [...prog.getSyntacticDiagnostics(f),...prog.getSemanticDiagnostics(f)]){console.log(n,d.code,ts.flattenDiagnosticMessageText(d.messageText," "));process.exitCode=1}}' apps/office/e2e/calc/navigator-tree.spec.ts apps/office/src/sc/browser/presentation/CalcSheetDock.tsx apps/office/src/sc/browser/presentation/navipi/ScNavigatorDlg.tsx
Result: pass
Evidence: Compared pinned navipi/content.cxx KeyInputHdl settings retention and navipi.cxx ReleaseFocus with dock behavior. Reproduced 102px horizontal overflow, hidden sheet rows and lost grid focus. Verified actual A1 clicks and tree selection across four viewport sizes, retained child selection on F5 reopen and neighboring Functions sidebar behavior. Temporary Playwright config copied from .agentplane/tmp/playwright.local.config.ts and removed.
Scope: Existing Calc sheet dock, Navigator and browser regression.

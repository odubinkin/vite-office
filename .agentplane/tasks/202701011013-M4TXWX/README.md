---
id: "202701011013-M4TXWX"
title: "Align Calc selection list horizontal arrows with SvImpLBox"
result_summary: "Keep Calc horizontal arrows in the selection list and mirror its scroll step"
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
  updated_at: "2027-01-01T10:13:55.715Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2027-01-01T10:15:57.324Z"
  updated_by: "CODER"
  note: "Passed 9 focused Chrome scenarios, 10 Calc tests, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2027-01-01T10:15:57.849Z"
  updated_by: "EVALUATOR"
  note: "Keep Calc horizontal arrows in the selection list and mirror its scroll step"
  evaluated_sha: "680be2535978b2a658761da64aa5e3cb1c9a3ce4"
  blueprint_digest: "e1b46f10913847d15311bbd61d5056093cc2105b6649a4f826d371f39955c7aa"
  evidence_refs:
    - ".agentplane/tasks/202701011013-M4TXWX/README.md"
    - ".agentplane/tasks/202701011013-M4TXWX/quality/20270101-101557849-recovery-context/quality-report.json"
    - ".agentplane/tasks/202701011013-M4TXWX/quality/20270101-101557849-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202701011013-M4TXWX/quality/20270101-101557849-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202701011013-M4TXWX/blueprint/resolved-snapshot.json"
    - "680be2535978b2a658761da64aa5e3cb1c9a3ce4"
  findings:
    - "Passed 9 focused Chrome scenarios, 10 Calc tests, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
commit:
  hash: "680be2535978b2a658761da64aa5e3cb1c9a3ce4"
  message: "🐛 M4TXWX code: Keep Calc horizontal arrows in the selection list and mirror its scroll step"
comments:
  -
    author: "CODER"
    body: "Start: Compare native Calc dropdown keyboard handling, reproduce horizontal arrow behavior, align mirrored scrolling and event consumption and verify focused cases."
  -
    author: "CODER"
    body: "Verified: Passed 9 focused Chrome scenarios, 10 Calc tests, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
events:
  -
    type: "status"
    at: "2027-01-01T10:13:56.076Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Compare native Calc dropdown keyboard handling, reproduce horizontal arrow behavior, align mirrored scrolling and event consumption and verify focused cases."
  -
    type: "verify"
    at: "2027-01-01T10:15:57.324Z"
    author: "CODER"
    state: "ok"
    note: "Passed 9 focused Chrome scenarios, 10 Calc tests, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
  -
    type: "status"
    at: "2027-01-01T10:16:49.288Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: Passed 9 focused Chrome scenarios, 10 Calc tests, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
doc_version: 3
doc_updated_at: "2027-01-01T10:16:49.289Z"
doc_updated_by: "CODER"
description: "Verify that left and right keys stay in the active Calc validation list, apply native scrollbar increments and preserve tentative selection and sheet focus."
sections:
  Summary: |-
    Align Calc selection list horizontal arrows with SvImpLBox

    Verify that left and right keys stay in the active Calc validation list, apply native scrollbar increments and preserve tentative selection and sheet focus.
  Scope: |-
    - In scope: Verify that left and right keys stay in the active Calc validation list, apply native scrollbar increments and preserve tentative selection and sheet focus.
    - Out of scope: unrelated refactors not required for "Align Calc selection list horizontal arrows with SvImpLBox".
  Plan: "Compare native Calc dropdown keyboard handling, reproduce horizontal arrow behavior, align mirrored scrolling and event consumption and verify focused cases."
  Verify Steps: "Run focused Chrome validation list tests including both sheet directions, selection and focus, Calc validation tests, scoped TypeScript, build, lint, format and diff checks."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2027-01-01T10:15:57.324Z — VERIFY — ok

    By: CODER

    Note: Passed 9 focused Chrome scenarios, 10 Calc tests, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2027-01-01T10:15:56.656Z, excerpt_hash=sha256:5dbafd8da833506e87a7a0fd2207a96773114c963e703ade2c4ba8ed0523fc61

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202701011013-M4TXWX/blueprint/resolved-snapshot.json
    - old_digest: e1b46f10913847d15311bbd61d5056093cc2105b6649a4f826d371f39955c7aa
    - current_digest: e1b46f10913847d15311bbd61d5056093cc2105b6649a4f826d371f39955c7aa
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202701011013-M4TXWX

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202701011013-M4TXWX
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
    Compared pinned sc/source/ui/view/gridwin.cxx ScFilterListBox and LaunchDataSelectMenu, vcl/source/treelist/treelistbox.cxx SetSublistOpenWithLeftRight, vcl/source/treelist/svimpbox.cxx SvImpLBox::KeyInput and vcl/source/window/winproc.cxx RTL key mapping. No desktop execution.
    Command: cp .agentplane/tmp/playwright.local.config.ts apps/office/playwright.M4TXWX.config.ts
    Command: node_modules/.bin/playwright test --config apps/office/playwright.M4TXWX.config.ts --project calc --workers=1 --timeout=45000 calc/validation-button.spec.ts -g "horizontal list arrows"
    Result: fail before fix. Both sheet directions retained a logical offset of 40 instead of 32 on the horizontal step.
    Command: cd apps/office && ../../node_modules/.bin/vite build
    Command: node_modules/.bin/playwright test --config apps/office/playwright.M4TXWX.config.ts --project calc --workers=1 --timeout=45000 calc/validation-button.spec.ts -g "horizontal list arrows"
    Command: node_modules/.bin/playwright test --config apps/office/playwright.M4TXWX.config.ts --project calc --workers=1 --timeout=45000 calc/validation-button.spec.ts calc/cell-selection.spec.ts -g "dropdown|horizontal list arrows|data selection list"
    Command: cd apps/office && npm run test:calc -- calc-validation.test.tsx validation-list-search.test.ts calc-validation-input.test.tsx --maxWorkers=1 --testTimeout=120000
    Command: git diff --check && node_modules/.bin/eslint apps/office/src/sc/browser/presentation/ScValidationOverlay.tsx apps/office/src/sc/browser/presentation/calc-validation.test.tsx apps/office/e2e/calc/validation-button.spec.ts && node_modules/.bin/prettier --check apps/office/src/sc/browser/presentation/ScValidationOverlay.tsx apps/office/src/sc/browser/presentation/calc-validation.test.tsx apps/office/e2e/calc/validation-button.spec.ts
    Command: node -e 'const ts=require("typescript"), path=require("path"), cf=ts.readConfigFile("apps/office/tsconfig.json",ts.sys.readFile), config=ts.parseJsonConfigFileContent(cf.config,ts.sys,path.resolve("apps/office")), names=process.argv.slice(1).map(f=>path.resolve(f)), prog=ts.createProgram([...names,"apps/office/src/test/setup.ts",...config.fileNames.filter(x=>x.endsWith(".d.ts"))],{...config.options,types:[...config.options.types,"node"],noEmit:true}); for(const n of names){const f=prog.getSourceFile(n);for(const d of [...prog.getSyntacticDiagnostics(f),...prog.getSemanticDiagnostics(f)]){console.log(n,d.code,ts.flattenDiagnosticMessageText(d.messageText," "));process.exitCode=1}}' apps/office/src/sc/browser/presentation/ScValidationOverlay.tsx apps/office/src/sc/browser/presentation/calc-validation.test.tsx apps/office/e2e/calc/validation-button.spec.ts
    Result: pass. Evidence: 9 targeted browser cases including both directions, preserved choice and grid focus after Escape. 10 Calc tests and scoped static checks passed. Removed temporary config.
id_source: "generated"
---
## Summary

Align Calc selection list horizontal arrows with SvImpLBox

Verify that left and right keys stay in the active Calc validation list, apply native scrollbar increments and preserve tentative selection and sheet focus.

## Scope

- In scope: Verify that left and right keys stay in the active Calc validation list, apply native scrollbar increments and preserve tentative selection and sheet focus.
- Out of scope: unrelated refactors not required for "Align Calc selection list horizontal arrows with SvImpLBox".

## Plan

Compare native Calc dropdown keyboard handling, reproduce horizontal arrow behavior, align mirrored scrolling and event consumption and verify focused cases.

## Verify Steps

Run focused Chrome validation list tests including both sheet directions, selection and focus, Calc validation tests, scoped TypeScript, build, lint, format and diff checks.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2027-01-01T10:15:57.324Z — VERIFY — ok

By: CODER

Note: Passed 9 focused Chrome scenarios, 10 Calc tests, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2027-01-01T10:15:56.656Z, excerpt_hash=sha256:5dbafd8da833506e87a7a0fd2207a96773114c963e703ade2c4ba8ed0523fc61

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202701011013-M4TXWX/blueprint/resolved-snapshot.json
- old_digest: e1b46f10913847d15311bbd61d5056093cc2105b6649a4f826d371f39955c7aa
- current_digest: e1b46f10913847d15311bbd61d5056093cc2105b6649a4f826d371f39955c7aa
- route_changed: no
- safe_command: agentplane blueprint snapshot 202701011013-M4TXWX

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202701011013-M4TXWX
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

Compared pinned sc/source/ui/view/gridwin.cxx ScFilterListBox and LaunchDataSelectMenu, vcl/source/treelist/treelistbox.cxx SetSublistOpenWithLeftRight, vcl/source/treelist/svimpbox.cxx SvImpLBox::KeyInput and vcl/source/window/winproc.cxx RTL key mapping. No desktop execution.
Command: cp .agentplane/tmp/playwright.local.config.ts apps/office/playwright.M4TXWX.config.ts
Command: node_modules/.bin/playwright test --config apps/office/playwright.M4TXWX.config.ts --project calc --workers=1 --timeout=45000 calc/validation-button.spec.ts -g "horizontal list arrows"
Result: fail before fix. Both sheet directions retained a logical offset of 40 instead of 32 on the horizontal step.
Command: cd apps/office && ../../node_modules/.bin/vite build
Command: node_modules/.bin/playwright test --config apps/office/playwright.M4TXWX.config.ts --project calc --workers=1 --timeout=45000 calc/validation-button.spec.ts -g "horizontal list arrows"
Command: node_modules/.bin/playwright test --config apps/office/playwright.M4TXWX.config.ts --project calc --workers=1 --timeout=45000 calc/validation-button.spec.ts calc/cell-selection.spec.ts -g "dropdown|horizontal list arrows|data selection list"
Command: cd apps/office && npm run test:calc -- calc-validation.test.tsx validation-list-search.test.ts calc-validation-input.test.tsx --maxWorkers=1 --testTimeout=120000
Command: git diff --check && node_modules/.bin/eslint apps/office/src/sc/browser/presentation/ScValidationOverlay.tsx apps/office/src/sc/browser/presentation/calc-validation.test.tsx apps/office/e2e/calc/validation-button.spec.ts && node_modules/.bin/prettier --check apps/office/src/sc/browser/presentation/ScValidationOverlay.tsx apps/office/src/sc/browser/presentation/calc-validation.test.tsx apps/office/e2e/calc/validation-button.spec.ts
Command: node -e 'const ts=require("typescript"), path=require("path"), cf=ts.readConfigFile("apps/office/tsconfig.json",ts.sys.readFile), config=ts.parseJsonConfigFileContent(cf.config,ts.sys,path.resolve("apps/office")), names=process.argv.slice(1).map(f=>path.resolve(f)), prog=ts.createProgram([...names,"apps/office/src/test/setup.ts",...config.fileNames.filter(x=>x.endsWith(".d.ts"))],{...config.options,types:[...config.options.types,"node"],noEmit:true}); for(const n of names){const f=prog.getSourceFile(n);for(const d of [...prog.getSyntacticDiagnostics(f),...prog.getSemanticDiagnostics(f)]){console.log(n,d.code,ts.flattenDiagnosticMessageText(d.messageText," "));process.exitCode=1}}' apps/office/src/sc/browser/presentation/ScValidationOverlay.tsx apps/office/src/sc/browser/presentation/calc-validation.test.tsx apps/office/e2e/calc/validation-button.spec.ts
Result: pass. Evidence: 9 targeted browser cases including both directions, preserved choice and grid focus after Escape. 10 Calc tests and scoped static checks passed. Removed temporary config.

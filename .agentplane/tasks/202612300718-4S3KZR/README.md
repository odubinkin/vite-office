---
id: "202612300718-4S3KZR"
title: "Audit Calc arrow selection around hidden and merged cells"
result_summary: "Track Calc keyboard destinations for Ctrl+End viewport alignment"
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
  updated_at: "2026-12-30T07:23:01.298Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-12-30T07:34:27.224Z"
  updated_by: "CODER"
  note: "Passed 47 Calc tests, five Chrome grid scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-12-30T07:34:29.524Z"
  updated_by: "EVALUATOR"
  note: "Track Calc keyboard destinations for Ctrl+End viewport alignment"
  evaluated_sha: "b9d65ba2c8590514d6e96095c3c36b0275b42532"
  blueprint_digest: "a75af473f8a8d4515df49b959313a9bb3d4fc7d74a320df0c963f26d40e6119a"
  evidence_refs:
    - ".agentplane/tasks/202612300718-4S3KZR/README.md"
    - ".agentplane/tasks/202612300718-4S3KZR/quality/20261230-073429524-recovery-context/quality-report.json"
    - ".agentplane/tasks/202612300718-4S3KZR/quality/20261230-073429524-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202612300718-4S3KZR/quality/20261230-073429524-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202612300718-4S3KZR/blueprint/resolved-snapshot.json"
    - "b9d65ba2c8590514d6e96095c3c36b0275b42532"
  findings:
    - "Passed 47 Calc tests, five Chrome grid scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
commit:
  hash: "b9d65ba2c8590514d6e96095c3c36b0275b42532"
  message: "🐛 4S3KZR code: Track Calc keyboard destinations for Ctrl+End viewport alignment"
comments:
  -
    author: "CODER"
    body: "Start: Check Calc keyboard travel across hidden and merged boundaries."
  -
    author: "CODER"
    body: "Verified: Passed 47 Calc tests, five Chrome grid scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
events:
  -
    type: "status"
    at: "2026-12-30T07:23:03.644Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Check Calc keyboard travel across hidden and merged boundaries."
  -
    type: "verify"
    at: "2026-12-30T07:34:27.224Z"
    author: "CODER"
    state: "ok"
    note: "Passed 47 Calc tests, five Chrome grid scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
  -
    type: "status"
    at: "2026-12-30T07:39:46.155Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: Passed 47 Calc tests, five Chrome grid scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
doc_version: 3
doc_updated_at: "2026-12-30T07:39:46.160Z"
doc_updated_by: "CODER"
description: "Compare connected Calc keyboard movement and selection with pinned ScTabView, repair confirmed differences at hidden or merged boundaries and verify real grid input."
sections:
  Summary: |-
    Audit Calc arrow selection around hidden and merged cells

    Compare connected Calc keyboard movement and selection with pinned ScTabView, repair confirmed differences at hidden or merged boundaries and verify real grid input.
  Scope: |-
    - In scope: Compare connected Calc keyboard movement and selection with pinned ScTabView, repair confirmed differences at hidden or merged boundaries and verify real grid input.
    - Out of scope: unrelated refactors not required for "Audit Calc arrow selection around hidden and merged cells".
  Plan: "Compare Calc arrow travel and range extension at hidden runs and merges against ScTabView. Cover confirmed gaps in existing movement, focus or viewport handling with native calculation and browser regression tests."
  Verify Steps: "Compare pinned Calc movement code. Run targeted Calc selection tests and Chrome grid travel scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-12-30T07:34:27.224Z — VERIFY — ok

    By: CODER

    Note: Passed 47 Calc tests, five Chrome grid scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-30T07:34:24.453Z, excerpt_hash=sha256:d72e2515e2ebd1e22fb22257039d3cdd62af989d4796ac6cb6a7313e74266970

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612300718-4S3KZR/blueprint/resolved-snapshot.json
    - old_digest: a75af473f8a8d4515df49b959313a9bb3d4fc7d74a320df0c963f26d40e6119a
    - current_digest: a75af473f8a8d4515df49b959313a9bb3d4fc7d74a320df0c963f26d40e6119a
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202612300718-4S3KZR

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202612300718-4S3KZR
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
    Command: cd apps/office && npm run test:calc -- pointer-selection.test tabview2-protection.test --maxWorkers=2
    Command: node_modules/.bin/playwright test --config apps/office/playwright.4S3KZR.config.ts --project calc --workers=1 --timeout=25000 calc/cell-selection.spec.ts -g "follows Ctrl"
    Command: node_modules/.bin/playwright test --config apps/office/playwright.4S3KZR.config.ts --project calc --workers=1 --timeout=150000 calc/cell-selection.spec.ts -g "follows Ctrl"
    Result: fail before fix. The saved column stayed at 1 after moving to 2. Two unrelated UI checks and the initial browser startup timed out. With a longer startup allowance Chrome reproduced the vertical jump offset of 184px against a limit of 34px on the original bundle.
    Command: cd apps/office && ../../node_modules/.bin/vite build
    Command: node_modules/.bin/playwright test --config apps/office/playwright.4S3KZR.config.ts --project calc --workers=1 --timeout=150000 calc/cell-selection.spec.ts -g "follows Ctrl|restores the incoming axis|Shift Home and End|contracts Shift arrows|traversal keeps the block endpoint"
    Command: cd apps/office && npm run test:calc -- pointer-selection.test tabview2-protection.test --maxWorkers=1 --testTimeout=180000
    Command: git diff --check && node_modules/.bin/eslint apps/office/src/sc/browser/controller/calc-cursor-selection.ts apps/office/src/sc/browser/controller/calc-view-controller.ts apps/office/src/sc/browser/controller/pointer-selection.test.ts apps/office/e2e/calc/cell-selection.spec.ts --max-warnings 0 && node_modules/.bin/prettier --check apps/office/src/sc/browser/controller/calc-cursor-selection.ts apps/office/src/sc/browser/controller/calc-view-controller.ts apps/office/src/sc/browser/controller/pointer-selection.test.ts apps/office/e2e/calc/cell-selection.spec.ts
    Command: node -e 'const ts=require("typescript"), path=require("path"), cf=ts.readConfigFile("apps/office/tsconfig.json",ts.sys.readFile), config=ts.parseJsonConfigFileContent(cf.config,ts.sys,path.resolve("apps/office")), names=process.argv.slice(1).map(f=>path.resolve(f)), prog=ts.createProgram([...names,"apps/office/src/test/setup.ts",...config.fileNames.filter(x=>x.endsWith(".d.ts"))],{...config.options,types:[...config.options.types,"node"],noEmit:true}); for(const n of names){const f=prog.getSourceFile(n);for(const d of [...prog.getSyntacticDiagnostics(f),...prog.getSemanticDiagnostics(f)]){console.log(n,d.code,ts.flattenDiagnosticMessageText(d.messageText," "));process.exitCode=1}}' apps/office/src/sc/browser/controller/calc-cursor-selection.ts apps/office/src/sc/browser/controller/calc-view-controller.ts apps/office/src/sc/browser/controller/pointer-selection.test.ts apps/office/e2e/calc/cell-selection.spec.ts
    Result: pass including both timed out tests on a single worker.
    Evidence: sc/source/ui/view/cellsh4.cxx ExecutePage, tabview3.cxx AlignToCursor and MoveCursorAbs, select.cxx SetCursorAtCell. Verified diagonal and same-column Ctrl+End travel through C3:D4 and hidden E, selection contraction and traversal.
    Scope: Calc ordinary keyboard moves, Home/End selection and screen positioning. Formula references, retained marks and ExpandBlock keep their own start handling. Pinned source comparison without native execution. Removed temporary Chrome config.
id_source: "generated"
---
## Summary

Audit Calc arrow selection around hidden and merged cells

Compare connected Calc keyboard movement and selection with pinned ScTabView, repair confirmed differences at hidden or merged boundaries and verify real grid input.

## Scope

- In scope: Compare connected Calc keyboard movement and selection with pinned ScTabView, repair confirmed differences at hidden or merged boundaries and verify real grid input.
- Out of scope: unrelated refactors not required for "Audit Calc arrow selection around hidden and merged cells".

## Plan

Compare Calc arrow travel and range extension at hidden runs and merges against ScTabView. Cover confirmed gaps in existing movement, focus or viewport handling with native calculation and browser regression tests.

## Verify Steps

Compare pinned Calc movement code. Run targeted Calc selection tests and Chrome grid travel scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-12-30T07:34:27.224Z — VERIFY — ok

By: CODER

Note: Passed 47 Calc tests, five Chrome grid scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-30T07:34:24.453Z, excerpt_hash=sha256:d72e2515e2ebd1e22fb22257039d3cdd62af989d4796ac6cb6a7313e74266970

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612300718-4S3KZR/blueprint/resolved-snapshot.json
- old_digest: a75af473f8a8d4515df49b959313a9bb3d4fc7d74a320df0c963f26d40e6119a
- current_digest: a75af473f8a8d4515df49b959313a9bb3d4fc7d74a320df0c963f26d40e6119a
- route_changed: no
- safe_command: agentplane blueprint snapshot 202612300718-4S3KZR

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202612300718-4S3KZR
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

Command: cd apps/office && npm run test:calc -- pointer-selection.test tabview2-protection.test --maxWorkers=2
Command: node_modules/.bin/playwright test --config apps/office/playwright.4S3KZR.config.ts --project calc --workers=1 --timeout=25000 calc/cell-selection.spec.ts -g "follows Ctrl"
Command: node_modules/.bin/playwright test --config apps/office/playwright.4S3KZR.config.ts --project calc --workers=1 --timeout=150000 calc/cell-selection.spec.ts -g "follows Ctrl"
Result: fail before fix. The saved column stayed at 1 after moving to 2. Two unrelated UI checks and the initial browser startup timed out. With a longer startup allowance Chrome reproduced the vertical jump offset of 184px against a limit of 34px on the original bundle.
Command: cd apps/office && ../../node_modules/.bin/vite build
Command: node_modules/.bin/playwright test --config apps/office/playwright.4S3KZR.config.ts --project calc --workers=1 --timeout=150000 calc/cell-selection.spec.ts -g "follows Ctrl|restores the incoming axis|Shift Home and End|contracts Shift arrows|traversal keeps the block endpoint"
Command: cd apps/office && npm run test:calc -- pointer-selection.test tabview2-protection.test --maxWorkers=1 --testTimeout=180000
Command: git diff --check && node_modules/.bin/eslint apps/office/src/sc/browser/controller/calc-cursor-selection.ts apps/office/src/sc/browser/controller/calc-view-controller.ts apps/office/src/sc/browser/controller/pointer-selection.test.ts apps/office/e2e/calc/cell-selection.spec.ts --max-warnings 0 && node_modules/.bin/prettier --check apps/office/src/sc/browser/controller/calc-cursor-selection.ts apps/office/src/sc/browser/controller/calc-view-controller.ts apps/office/src/sc/browser/controller/pointer-selection.test.ts apps/office/e2e/calc/cell-selection.spec.ts
Command: node -e 'const ts=require("typescript"), path=require("path"), cf=ts.readConfigFile("apps/office/tsconfig.json",ts.sys.readFile), config=ts.parseJsonConfigFileContent(cf.config,ts.sys,path.resolve("apps/office")), names=process.argv.slice(1).map(f=>path.resolve(f)), prog=ts.createProgram([...names,"apps/office/src/test/setup.ts",...config.fileNames.filter(x=>x.endsWith(".d.ts"))],{...config.options,types:[...config.options.types,"node"],noEmit:true}); for(const n of names){const f=prog.getSourceFile(n);for(const d of [...prog.getSyntacticDiagnostics(f),...prog.getSemanticDiagnostics(f)]){console.log(n,d.code,ts.flattenDiagnosticMessageText(d.messageText," "));process.exitCode=1}}' apps/office/src/sc/browser/controller/calc-cursor-selection.ts apps/office/src/sc/browser/controller/calc-view-controller.ts apps/office/src/sc/browser/controller/pointer-selection.test.ts apps/office/e2e/calc/cell-selection.spec.ts
Result: pass including both timed out tests on a single worker.
Evidence: sc/source/ui/view/cellsh4.cxx ExecutePage, tabview3.cxx AlignToCursor and MoveCursorAbs, select.cxx SetCursorAtCell. Verified diagonal and same-column Ctrl+End travel through C3:D4 and hidden E, selection contraction and traversal.
Scope: Calc ordinary keyboard moves, Home/End selection and screen positioning. Formula references, retained marks and ExpandBlock keep their own start handling. Pinned source comparison without native execution. Removed temporary Chrome config.

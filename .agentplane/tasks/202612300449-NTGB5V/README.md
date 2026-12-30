---
id: "202612300449-NTGB5V"
title: "Keep plain Calc edit selections when moving focus to formatting controls"
result_summary: "Preserve Calc input line and cell text selections on toolbar focus"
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
  updated_at: "2026-12-30T04:49:50.363Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-12-30T04:52:49.166Z"
  updated_by: "CODER"
  note: "Passed 36 Calc input and formatting tests, 14 Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-12-30T04:52:49.712Z"
  updated_by: "EVALUATOR"
  note: "Preserve Calc input line and cell text selections on toolbar focus"
  evaluated_sha: "062eb1571cbecf87fb708a46c2fadcb950f1d118"
  blueprint_digest: "627f5b24fa5c1cf94122c828f6cb275f783c599ba54d926c2638d924f9bcdfa2"
  evidence_refs:
    - ".agentplane/tasks/202612300449-NTGB5V/README.md"
    - ".agentplane/tasks/202612300449-NTGB5V/quality/20261230-045249712-recovery-context/quality-report.json"
    - ".agentplane/tasks/202612300449-NTGB5V/quality/20261230-045249712-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202612300449-NTGB5V/quality/20261230-045249712-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202612300449-NTGB5V/blueprint/resolved-snapshot.json"
    - "062eb1571cbecf87fb708a46c2fadcb950f1d118"
  findings:
    - "Passed 36 Calc input and formatting tests, 14 Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
commit:
  hash: "062eb1571cbecf87fb708a46c2fadcb950f1d118"
  message: "🐛 NTGB5V code: Preserve Calc input line and cell text selections on toolbar focus"
comments:
  -
    author: "CODER"
    body: "Start: Check Calc selection retention during toolbar focus changes."
  -
    author: "CODER"
    body: "Verified: Passed 36 Calc input and formatting tests, 14 Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
events:
  -
    type: "status"
    at: "2026-12-30T04:49:50.741Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Check Calc selection retention during toolbar focus changes."
  -
    type: "verify"
    at: "2026-12-30T04:52:49.166Z"
    author: "CODER"
    state: "ok"
    note: "Passed 36 Calc input and formatting tests, 14 Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
  -
    type: "status"
    at: "2026-12-30T04:53:45.354Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: Passed 36 Calc input and formatting tests, 14 Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
doc_version: 3
doc_updated_at: "2026-12-30T04:53:45.354Z"
doc_updated_by: "CODER"
description: "Compare Calc edit view ownership and reproduce immediate toolbar focus transfers from plain in-cell and formula bar editors. Align selection capture without disrupting edits or reference input."
sections:
  Summary: |-
    Keep plain Calc edit selections when moving focus to formatting controls

    Compare Calc edit view ownership and reproduce immediate toolbar focus transfers from plain in-cell and formula bar editors. Align selection capture without disrupting edits or reference input.
  Scope: |-
    - In scope: Compare Calc edit view ownership and reproduce immediate toolbar focus transfers from plain in-cell and formula bar editors. Align selection capture without disrupting edits or reference input.
    - Out of scope: unrelated refactors not required for "Keep plain Calc edit selections when moving focus to formatting controls".
  Plan: "Reproduce immediate selection and focus changes for plain cell, rich cell and input line. Keep the active selection for formatting and verify focus, cancellation and history."
  Verify Steps: "Compare pinned Calc sources. Run targeted Calc input and formatting tests, Chrome toolbar scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-12-30T04:52:49.166Z — VERIFY — ok

    By: CODER

    Note: Passed 36 Calc input and formatting tests, 14 Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-30T04:52:48.478Z, excerpt_hash=sha256:9791907268df25d41576373e1de0559bace26981755477150f51ff9d8599ab4e

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612300449-NTGB5V/blueprint/resolved-snapshot.json
    - old_digest: 627f5b24fa5c1cf94122c828f6cb275f783c599ba54d926c2638d924f9bcdfa2
    - current_digest: 627f5b24fa5c1cf94122c828f6cb275f783c599ba54d926c2638d924f9bcdfa2
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202612300449-NTGB5V

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202612300449-NTGB5V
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
    Command: node_modules/.bin/playwright test --config apps/office/playwright.NTGB5V.config.ts --project calc --workers=1 --timeout=30000 calc/formatting-toolbar.spec.ts -g "immediately" --timeout=12000
    Result: fail before fix for plain cells and input line. Both lost the last selection on synchronous focus transfer. Rich cells passed.
    Command: cd apps/office && ../../node_modules/.bin/vite build
    Command: node_modules/.bin/playwright test --config apps/office/playwright.NTGB5V.config.ts --project calc --workers=1 --timeout=30000 calc/formatting-toolbar.spec.ts
    Command: cd apps/office && npm run test:calc -- calc-edit-emphasis.test calc-edit-font.test calc-input-mode.test calc-input-traversal.test calc-input-group.test calc-formula-autoinput.test --maxWorkers=1
    Command: git diff --check && node_modules/.bin/eslint apps/office/e2e/calc/formatting-toolbar.spec.ts apps/office/src/sc/browser/presentation/calc-workbench.tsx --max-warnings 0 && node_modules/.bin/prettier --check apps/office/e2e/calc/formatting-toolbar.spec.ts apps/office/src/sc/browser/presentation/calc-workbench.tsx
    Command: node -e 'const ts=require("typescript"), path=require("path"), cf=ts.readConfigFile("apps/office/tsconfig.json",ts.sys.readFile), config=ts.parseJsonConfigFileContent(cf.config,ts.sys,path.resolve("apps/office")), names=process.argv.slice(1).map(f=>path.resolve(f)), prog=ts.createProgram([...names,"apps/office/src/test/setup.ts",...config.fileNames.filter(x=>x.endsWith(".d.ts"))],{...config.options,types:[...config.options.types,"node"],noEmit:true}); for(const n of names){const f=prog.getSourceFile(n);for(const d of [...prog.getSyntacticDiagnostics(f),...prog.getSemanticDiagnostics(f)]){console.log(n,d.code,ts.flattenDiagnosticMessageText(d.messageText," "));process.exitCode=1}}' apps/office/e2e/calc/formatting-toolbar.spec.ts apps/office/src/sc/browser/presentation/calc-workbench.tsx
    Result: pass. 14 Chrome tests including immediate focus transfer, Escape restoring the selected character, formatting, undo and redo for all three surfaces. 36 tests in six Calc suites and clean static diagnostics.
    Evidence: Pinned sc/source/ui/app/inputhdl.cxx ScInputHandler::SyncViews reads the source EditView selection and mirrors it. sc/source/ui/view/editsh.cxx ExecuteAttr uses the edit selection. svx/source/tbxctrls/tbunocontroller.cxx restores prior text and releases toolbar focus on Escape. Browser blur now samples the active matching draft before queued selection events.
    Scope: Existing Calc edit views and formatting toolbar. Compared pinned sources without desktop execution. Temporary Chrome config copied from .agentplane/tmp/playwright.local.config.ts and removed.
id_source: "generated"
---
## Summary

Keep plain Calc edit selections when moving focus to formatting controls

Compare Calc edit view ownership and reproduce immediate toolbar focus transfers from plain in-cell and formula bar editors. Align selection capture without disrupting edits or reference input.

## Scope

- In scope: Compare Calc edit view ownership and reproduce immediate toolbar focus transfers from plain in-cell and formula bar editors. Align selection capture without disrupting edits or reference input.
- Out of scope: unrelated refactors not required for "Keep plain Calc edit selections when moving focus to formatting controls".

## Plan

Reproduce immediate selection and focus changes for plain cell, rich cell and input line. Keep the active selection for formatting and verify focus, cancellation and history.

## Verify Steps

Compare pinned Calc sources. Run targeted Calc input and formatting tests, Chrome toolbar scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-12-30T04:52:49.166Z — VERIFY — ok

By: CODER

Note: Passed 36 Calc input and formatting tests, 14 Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-30T04:52:48.478Z, excerpt_hash=sha256:9791907268df25d41576373e1de0559bace26981755477150f51ff9d8599ab4e

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612300449-NTGB5V/blueprint/resolved-snapshot.json
- old_digest: 627f5b24fa5c1cf94122c828f6cb275f783c599ba54d926c2638d924f9bcdfa2
- current_digest: 627f5b24fa5c1cf94122c828f6cb275f783c599ba54d926c2638d924f9bcdfa2
- route_changed: no
- safe_command: agentplane blueprint snapshot 202612300449-NTGB5V

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202612300449-NTGB5V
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

Command: node_modules/.bin/playwright test --config apps/office/playwright.NTGB5V.config.ts --project calc --workers=1 --timeout=30000 calc/formatting-toolbar.spec.ts -g "immediately" --timeout=12000
Result: fail before fix for plain cells and input line. Both lost the last selection on synchronous focus transfer. Rich cells passed.
Command: cd apps/office && ../../node_modules/.bin/vite build
Command: node_modules/.bin/playwright test --config apps/office/playwright.NTGB5V.config.ts --project calc --workers=1 --timeout=30000 calc/formatting-toolbar.spec.ts
Command: cd apps/office && npm run test:calc -- calc-edit-emphasis.test calc-edit-font.test calc-input-mode.test calc-input-traversal.test calc-input-group.test calc-formula-autoinput.test --maxWorkers=1
Command: git diff --check && node_modules/.bin/eslint apps/office/e2e/calc/formatting-toolbar.spec.ts apps/office/src/sc/browser/presentation/calc-workbench.tsx --max-warnings 0 && node_modules/.bin/prettier --check apps/office/e2e/calc/formatting-toolbar.spec.ts apps/office/src/sc/browser/presentation/calc-workbench.tsx
Command: node -e 'const ts=require("typescript"), path=require("path"), cf=ts.readConfigFile("apps/office/tsconfig.json",ts.sys.readFile), config=ts.parseJsonConfigFileContent(cf.config,ts.sys,path.resolve("apps/office")), names=process.argv.slice(1).map(f=>path.resolve(f)), prog=ts.createProgram([...names,"apps/office/src/test/setup.ts",...config.fileNames.filter(x=>x.endsWith(".d.ts"))],{...config.options,types:[...config.options.types,"node"],noEmit:true}); for(const n of names){const f=prog.getSourceFile(n);for(const d of [...prog.getSyntacticDiagnostics(f),...prog.getSemanticDiagnostics(f)]){console.log(n,d.code,ts.flattenDiagnosticMessageText(d.messageText," "));process.exitCode=1}}' apps/office/e2e/calc/formatting-toolbar.spec.ts apps/office/src/sc/browser/presentation/calc-workbench.tsx
Result: pass. 14 Chrome tests including immediate focus transfer, Escape restoring the selected character, formatting, undo and redo for all three surfaces. 36 tests in six Calc suites and clean static diagnostics.
Evidence: Pinned sc/source/ui/app/inputhdl.cxx ScInputHandler::SyncViews reads the source EditView selection and mirrors it. sc/source/ui/view/editsh.cxx ExecuteAttr uses the edit selection. svx/source/tbxctrls/tbunocontroller.cxx restores prior text and releases toolbar focus on Escape. Browser blur now samples the active matching draft before queued selection events.
Scope: Existing Calc edit views and formatting toolbar. Compared pinned sources without desktop execution. Temporary Chrome config copied from .agentplane/tmp/playwright.local.config.ts and removed.

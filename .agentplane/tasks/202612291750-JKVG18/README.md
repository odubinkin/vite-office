---
id: "202612291750-JKVG18"
title: "Align remaining Calc dialog reference buttons with native controls"
result_summary: "Align Calc conditional formatting and wizard reference picking"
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
  updated_at: "2026-12-29T17:50:43.759Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-12-29T17:54:45.231Z"
  updated_by: "CODER"
  note: "Passed 21 targeted Calc tests, 4 Chrome scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-12-29T17:54:45.747Z"
  updated_by: "EVALUATOR"
  note: "Align Calc conditional formatting and wizard reference picking"
  evaluated_sha: "5605d2c4c28d11193112e9e418dd6e1414bb08d6"
  blueprint_digest: "b7ec2c5a98790b47d83c2a15d1637e7266080e9d29d0a0e6b1f6d94dcc2125eb"
  evidence_refs:
    - ".agentplane/tasks/202612291750-JKVG18/README.md"
    - ".agentplane/tasks/202612291750-JKVG18/quality/20261229-175445747-recovery-context/quality-report.json"
    - ".agentplane/tasks/202612291750-JKVG18/quality/20261229-175445747-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202612291750-JKVG18/quality/20261229-175445747-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202612291750-JKVG18/blueprint/resolved-snapshot.json"
    - "5605d2c4c28d11193112e9e418dd6e1414bb08d6"
  findings:
    - "Passed 21 targeted Calc tests, 4 Chrome scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check."
commit:
  hash: "5605d2c4c28d11193112e9e418dd6e1414bb08d6"
  message: "🐛 JKVG18 code: Align Calc conditional formatting and wizard reference picking"
comments:
  -
    author: "CODER"
    body: "Start: Reproduce and correct reference controls in conditional formatting and function wizard dialogs."
  -
    author: "CODER"
    body: "Verified: Passed 21 targeted Calc tests, 4 Chrome scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check."
events:
  -
    type: "status"
    at: "2026-12-29T17:50:44.119Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Reproduce and correct reference controls in conditional formatting and function wizard dialogs."
  -
    type: "verify"
    at: "2026-12-29T17:54:45.231Z"
    author: "CODER"
    state: "ok"
    note: "Passed 21 targeted Calc tests, 4 Chrome scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check."
  -
    type: "status"
    at: "2026-12-29T17:55:51.053Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: Passed 21 targeted Calc tests, 4 Chrome scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check."
doc_version: 3
doc_updated_at: "2026-12-29T17:55:51.053Z"
doc_updated_by: "CODER"
description: "Audit existing reference buttons in Calc dialogs and correct remaining text substitutes, focus and completion differences with targeted regressions."
sections:
  Summary: |-
    Align remaining Calc dialog reference buttons with native controls

    Audit existing reference buttons in Calc dialogs and correct remaining text substitutes, focus and completion differences with targeted regressions.
  Scope: |-
    - In scope: Audit existing reference buttons in Calc dialogs and correct remaining text substitutes, focus and completion differences with targeted regressions.
    - Out of scope: unrelated refactors not required for "Align remaining Calc dialog reference buttons with native controls".
  Plan: "Compare conditional formatting and wizard reference buttons to pinned Calc, reproduce discrepancies in targeted tests, fix existing reference presentation and behavior, run targeted checks and close."
  Verify Steps: |-
    1. Compare conditional format and function wizard reference controls with pinned Calc sources.
    2. Run targeted Calc dialog tests including browser checks of reference icons and completion.
    3. Check changed code with ESLint, Prettier and git diff --check.
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-12-29T17:54:45.231Z — VERIFY — ok

    By: CODER

    Note: Passed 21 targeted Calc tests, 4 Chrome scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-29T17:54:44.592Z, excerpt_hash=sha256:3d0f145ae37dc46bc7770e33e0c6a41051b83cb6e3d6f9329d4d7050965c7bb7

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612291750-JKVG18/blueprint/resolved-snapshot.json
    - old_digest: b7ec2c5a98790b47d83c2a15d1637e7266080e9d29d0a0e6b1f6d94dcc2125eb
    - current_digest: b7ec2c5a98790b47d83c2a15d1637e7266080e9d29d0a0e6b1f6d94dcc2125eb
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202612291750-JKVG18

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202612291750-JKVG18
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
    Command: cd apps/office && npm run test:calc -- calc-function-wizard calc-conditional-format --maxWorkers=1 --testTimeout=120000
    Command: node_modules/.bin/playwright test --config apps/office/playwright.JKVG18.config.ts --workers=1 --project=calc dialog-surfaces.spec.ts --timeout=45000 -g "function wizard|conditional formatting picker"
    Command: git diff --check && node_modules/.bin/eslint apps/office/e2e/calc/dialog-surfaces.spec.ts apps/office/src/sc/browser/presentation/calc-conditional-format.test.tsx apps/office/src/sc/browser/presentation/condformat/ScCondFormatDlg.tsx apps/office/src/sc/browser/presentation/formdlg/ScFormulaDialog.tsx --max-warnings 0 && node_modules/.bin/prettier --check apps/office/e2e/calc/dialog-surfaces.spec.ts apps/office/src/sc/browser/presentation/calc-conditional-format.test.tsx apps/office/src/sc/browser/presentation/condformat/ScCondFormatDlg.tsx apps/office/src/sc/browser/presentation/formdlg/ScFormulaDialog.tsx
    Command: node -e 'const ts=require("typescript"), path=require("path"), cf=ts.readConfigFile("apps/office/tsconfig.json",ts.sys.readFile), config=ts.parseJsonConfigFileContent(cf.config,ts.sys,path.resolve("apps/office")), names=process.argv.slice(1).map(f=>path.resolve(f)), prog=ts.createProgram([...names,"apps/office/src/test/setup.ts",...config.fileNames.filter(x=>x.endsWith(".d.ts"))],{...config.options,types:[...config.options.types,"node"],noEmit:true}); for(const n of names){const f=prog.getSourceFile(n);for(const d of [...prog.getSyntacticDiagnostics(f),...prog.getSemanticDiagnostics(f)]){console.log(n,d.code,ts.flattenDiagnosticMessageText(d.messageText," "));process.exitCode=1}}' apps/office/e2e/calc/dialog-surfaces.spec.ts apps/office/src/sc/browser/presentation/calc-conditional-format.test.tsx apps/office/src/sc/browser/presentation/condformat/ScCondFormatDlg.tsx apps/office/src/sc/browser/presentation/formdlg/ScFormulaDialog.tsx
    Result: pass
    Evidence: Compared pinned conditional format and easy dialog SetReference, ScFormulaDlg, FormulaDlg_Impl::UpdateParaWin, RefInputDoneAfter and ScFormulaReferenceHelper::ActivateHdl. Before correction Chrome reproduced a missing picker image and Enter leaving the wizard collapsed. Verified reference icon decoding, explicit completion, automatic drag restoration, operand sheet qualification, selection retention and repeated replacement. Temporary Chrome config copied from .agentplane/tmp/playwright.local.config.ts and removed.
    Scope: Existing conditional formatting and function wizard reference controls and regression tests.
id_source: "generated"
---
## Summary

Align remaining Calc dialog reference buttons with native controls

Audit existing reference buttons in Calc dialogs and correct remaining text substitutes, focus and completion differences with targeted regressions.

## Scope

- In scope: Audit existing reference buttons in Calc dialogs and correct remaining text substitutes, focus and completion differences with targeted regressions.
- Out of scope: unrelated refactors not required for "Align remaining Calc dialog reference buttons with native controls".

## Plan

Compare conditional formatting and wizard reference buttons to pinned Calc, reproduce discrepancies in targeted tests, fix existing reference presentation and behavior, run targeted checks and close.

## Verify Steps

1. Compare conditional format and function wizard reference controls with pinned Calc sources.
2. Run targeted Calc dialog tests including browser checks of reference icons and completion.
3. Check changed code with ESLint, Prettier and git diff --check.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-12-29T17:54:45.231Z — VERIFY — ok

By: CODER

Note: Passed 21 targeted Calc tests, 4 Chrome scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-29T17:54:44.592Z, excerpt_hash=sha256:3d0f145ae37dc46bc7770e33e0c6a41051b83cb6e3d6f9329d4d7050965c7bb7

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612291750-JKVG18/blueprint/resolved-snapshot.json
- old_digest: b7ec2c5a98790b47d83c2a15d1637e7266080e9d29d0a0e6b1f6d94dcc2125eb
- current_digest: b7ec2c5a98790b47d83c2a15d1637e7266080e9d29d0a0e6b1f6d94dcc2125eb
- route_changed: no
- safe_command: agentplane blueprint snapshot 202612291750-JKVG18

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202612291750-JKVG18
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
Command: cd apps/office && npm run test:calc -- calc-function-wizard calc-conditional-format --maxWorkers=1 --testTimeout=120000
Command: node_modules/.bin/playwright test --config apps/office/playwright.JKVG18.config.ts --workers=1 --project=calc dialog-surfaces.spec.ts --timeout=45000 -g "function wizard|conditional formatting picker"
Command: git diff --check && node_modules/.bin/eslint apps/office/e2e/calc/dialog-surfaces.spec.ts apps/office/src/sc/browser/presentation/calc-conditional-format.test.tsx apps/office/src/sc/browser/presentation/condformat/ScCondFormatDlg.tsx apps/office/src/sc/browser/presentation/formdlg/ScFormulaDialog.tsx --max-warnings 0 && node_modules/.bin/prettier --check apps/office/e2e/calc/dialog-surfaces.spec.ts apps/office/src/sc/browser/presentation/calc-conditional-format.test.tsx apps/office/src/sc/browser/presentation/condformat/ScCondFormatDlg.tsx apps/office/src/sc/browser/presentation/formdlg/ScFormulaDialog.tsx
Command: node -e 'const ts=require("typescript"), path=require("path"), cf=ts.readConfigFile("apps/office/tsconfig.json",ts.sys.readFile), config=ts.parseJsonConfigFileContent(cf.config,ts.sys,path.resolve("apps/office")), names=process.argv.slice(1).map(f=>path.resolve(f)), prog=ts.createProgram([...names,"apps/office/src/test/setup.ts",...config.fileNames.filter(x=>x.endsWith(".d.ts"))],{...config.options,types:[...config.options.types,"node"],noEmit:true}); for(const n of names){const f=prog.getSourceFile(n);for(const d of [...prog.getSyntacticDiagnostics(f),...prog.getSemanticDiagnostics(f)]){console.log(n,d.code,ts.flattenDiagnosticMessageText(d.messageText," "));process.exitCode=1}}' apps/office/e2e/calc/dialog-surfaces.spec.ts apps/office/src/sc/browser/presentation/calc-conditional-format.test.tsx apps/office/src/sc/browser/presentation/condformat/ScCondFormatDlg.tsx apps/office/src/sc/browser/presentation/formdlg/ScFormulaDialog.tsx
Result: pass
Evidence: Compared pinned conditional format and easy dialog SetReference, ScFormulaDlg, FormulaDlg_Impl::UpdateParaWin, RefInputDoneAfter and ScFormulaReferenceHelper::ActivateHdl. Before correction Chrome reproduced a missing picker image and Enter leaving the wizard collapsed. Verified reference icon decoding, explicit completion, automatic drag restoration, operand sheet qualification, selection retention and repeated replacement. Temporary Chrome config copied from .agentplane/tmp/playwright.local.config.ts and removed.
Scope: Existing conditional formatting and function wizard reference controls and regression tests.

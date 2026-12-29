---
id: "202612291535-HDWDYV"
title: "Align Calc function wizard and document properties notebook behavior"
result_summary: "Preserve Calc wizard argument selections and align wizard and properties tab travel"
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
  updated_at: "2026-12-29T15:36:03.739Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-12-29T15:40:12.787Z"
  updated_by: "CODER"
  note: "Passed 8 targeted Calc tests, 4 Chrome scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-12-29T15:40:13.298Z"
  updated_by: "EVALUATOR"
  note: "Preserve Calc wizard argument selections and align wizard and properties tab travel"
  evaluated_sha: "8625d5e0fbae6298c5d9b46dbc16fe35adeda18b"
  blueprint_digest: "e2fda4b4be8abdf8b4a8daee2c3d78cfe785e7b8dcb2e0e3cfeefb40dbcff685"
  evidence_refs:
    - ".agentplane/tasks/202612291535-HDWDYV/README.md"
    - ".agentplane/tasks/202612291535-HDWDYV/quality/20261229-154013298-recovery-context/quality-report.json"
    - ".agentplane/tasks/202612291535-HDWDYV/quality/20261229-154013298-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202612291535-HDWDYV/quality/20261229-154013298-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202612291535-HDWDYV/blueprint/resolved-snapshot.json"
    - "8625d5e0fbae6298c5d9b46dbc16fe35adeda18b"
  findings:
    - "Passed 8 targeted Calc tests, 4 Chrome scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check."
commit:
  hash: "8625d5e0fbae6298c5d9b46dbc16fe35adeda18b"
  message: "🐛 HDWDYV code: Preserve Calc wizard argument selections and align wizard and properties tab travel"
comments:
  -
    author: "CODER"
    body: "Start: Audit existing Calc function wizard and document properties surfaces, compact layout and keyboard navigation."
  -
    author: "CODER"
    body: "Verified: Passed 8 targeted Calc tests, 4 Chrome scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check."
events:
  -
    type: "status"
    at: "2026-12-29T15:36:04.099Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Audit existing Calc function wizard and document properties surfaces, compact layout and keyboard navigation."
  -
    type: "verify"
    at: "2026-12-29T15:40:12.787Z"
    author: "CODER"
    state: "ok"
    note: "Passed 8 targeted Calc tests, 4 Chrome scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check."
  -
    type: "status"
    at: "2026-12-29T15:41:19.380Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: Passed 8 targeted Calc tests, 4 Chrome scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check."
doc_version: 3
doc_updated_at: "2026-12-29T15:41:19.381Z"
doc_updated_by: "CODER"
description: "Audit keyboard travel, focus and compact layout in existing Calc function wizard and document properties. Preserve sheet range selection and verify with targeted browser tests."
sections:
  Summary: |-
    Align Calc function wizard and document properties notebook behavior

    Audit keyboard travel, focus and compact layout in existing Calc function wizard and document properties. Preserve sheet range selection and verify with targeted browser tests.
  Scope: |-
    - In scope: Audit keyboard travel, focus and compact layout in existing Calc function wizard and document properties. Preserve sheet range selection and verify with targeted browser tests.
    - Out of scope: unrelated refactors not required for "Align Calc function wizard and document properties notebook behavior".
  Plan: "Inspect Calc function wizard and document properties rendering and keyboard handling, reproduce and fix discrepancies in the existing UI, validate in Chrome and close."
  Verify Steps: |-
    1. Compare Calc function wizard and document properties dialog with shared UI and pinned VCL tab behavior.
    2. Run targeted browser scenarios for layout and keyboard travel.
    3. Check ESLint, Prettier and git diff --check.
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-12-29T15:40:12.787Z — VERIFY — ok

    By: CODER

    Note: Passed 8 targeted Calc tests, 4 Chrome scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-29T15:40:12.145Z, excerpt_hash=sha256:01223b930498860d8a59db15fc614b52944db0a70c105a7ca46415a11f187bfb

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612291535-HDWDYV/blueprint/resolved-snapshot.json
    - old_digest: e2fda4b4be8abdf8b4a8daee2c3d78cfe785e7b8dcb2e0e3cfeefb40dbcff685
    - current_digest: e2fda4b4be8abdf8b4a8daee2c3d78cfe785e7b8dcb2e0e3cfeefb40dbcff685
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202612291535-HDWDYV

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202612291535-HDWDYV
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
    Command: cd apps/office && npm run test:calc -- calc-function-wizard calc-document-properties --maxWorkers=1 --testTimeout=120000
    Command: node_modules/.bin/playwright test --config apps/office/playwright.HDWDYV.config.ts --workers=1 --project=calc calc/dialog-surfaces.spec.ts -g "Calc document properties|Calc function wizard" --timeout=26000
    Command: git diff --check && node_modules/.bin/eslint apps/office/e2e/calc/dialog-surfaces.spec.ts apps/office/src/sc/browser/presentation/CalcDocumentPropertiesDialog.tsx apps/office/src/sc/browser/presentation/formdlg/ScFormulaDialog.tsx --max-warnings 0 && node_modules/.bin/prettier --check apps/office/e2e/calc/dialog-surfaces.spec.ts apps/office/src/sc/browser/presentation/CalcDocumentPropertiesDialog.tsx apps/office/src/sc/browser/presentation/formdlg/ScFormulaDialog.tsx
    Command: node -e 'const ts=require("typescript"), path=require("path"), cf=ts.readConfigFile("apps/office/tsconfig.json",ts.sys.readFile), config=ts.parseJsonConfigFileContent(cf.config,ts.sys,path.resolve("apps/office")), names=process.argv.slice(1).map(f=>path.resolve(f)), prog=ts.createProgram([...names,"apps/office/src/test/setup.ts",...config.fileNames.filter(x=>x.endsWith(".d.ts"))],{...config.options,types:[...config.options.types,"node"],noEmit:true}); for(const n of names){const f=prog.getSourceFile(n);for(const d of [...prog.getSyntacticDiagnostics(f),...prog.getSemanticDiagnostics(f)]){console.log(n,d.code,ts.flattenDiagnosticMessageText(d.messageText," "));process.exitCode=1}}' apps/office/e2e/calc/dialog-surfaces.spec.ts apps/office/src/sc/browser/presentation/CalcDocumentPropertiesDialog.tsx apps/office/src/sc/browser/presentation/formdlg/ScFormulaDialog.tsx
    Result: pass
    Evidence: Chrome reproduced missing Ctrl+PageDown in both dialogs and insertion of 23+45B3 instead of 23+B3. Pinned VCL tabctrl.cxx and FormulaDlg_Impl RefInputStartBefore and RefInputDoneAfter in formula.cxx guide notebook navigation and RefEdit selection and focus transfer. Verified replacement within an expression preserving prefix and suffix, cancellation, button expansion, draft retention and compact geometry. Temporary Playwright configuration copied from .agentplane/tmp/playwright.local.config.ts used installed Chrome and was removed.
    Scope: Existing Calc function wizard and document properties only.
id_source: "generated"
---
## Summary

Align Calc function wizard and document properties notebook behavior

Audit keyboard travel, focus and compact layout in existing Calc function wizard and document properties. Preserve sheet range selection and verify with targeted browser tests.

## Scope

- In scope: Audit keyboard travel, focus and compact layout in existing Calc function wizard and document properties. Preserve sheet range selection and verify with targeted browser tests.
- Out of scope: unrelated refactors not required for "Align Calc function wizard and document properties notebook behavior".

## Plan

Inspect Calc function wizard and document properties rendering and keyboard handling, reproduce and fix discrepancies in the existing UI, validate in Chrome and close.

## Verify Steps

1. Compare Calc function wizard and document properties dialog with shared UI and pinned VCL tab behavior.
2. Run targeted browser scenarios for layout and keyboard travel.
3. Check ESLint, Prettier and git diff --check.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-12-29T15:40:12.787Z — VERIFY — ok

By: CODER

Note: Passed 8 targeted Calc tests, 4 Chrome scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-29T15:40:12.145Z, excerpt_hash=sha256:01223b930498860d8a59db15fc614b52944db0a70c105a7ca46415a11f187bfb

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612291535-HDWDYV/blueprint/resolved-snapshot.json
- old_digest: e2fda4b4be8abdf8b4a8daee2c3d78cfe785e7b8dcb2e0e3cfeefb40dbcff685
- current_digest: e2fda4b4be8abdf8b4a8daee2c3d78cfe785e7b8dcb2e0e3cfeefb40dbcff685
- route_changed: no
- safe_command: agentplane blueprint snapshot 202612291535-HDWDYV

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202612291535-HDWDYV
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
Command: cd apps/office && npm run test:calc -- calc-function-wizard calc-document-properties --maxWorkers=1 --testTimeout=120000
Command: node_modules/.bin/playwright test --config apps/office/playwright.HDWDYV.config.ts --workers=1 --project=calc calc/dialog-surfaces.spec.ts -g "Calc document properties|Calc function wizard" --timeout=26000
Command: git diff --check && node_modules/.bin/eslint apps/office/e2e/calc/dialog-surfaces.spec.ts apps/office/src/sc/browser/presentation/CalcDocumentPropertiesDialog.tsx apps/office/src/sc/browser/presentation/formdlg/ScFormulaDialog.tsx --max-warnings 0 && node_modules/.bin/prettier --check apps/office/e2e/calc/dialog-surfaces.spec.ts apps/office/src/sc/browser/presentation/CalcDocumentPropertiesDialog.tsx apps/office/src/sc/browser/presentation/formdlg/ScFormulaDialog.tsx
Command: node -e 'const ts=require("typescript"), path=require("path"), cf=ts.readConfigFile("apps/office/tsconfig.json",ts.sys.readFile), config=ts.parseJsonConfigFileContent(cf.config,ts.sys,path.resolve("apps/office")), names=process.argv.slice(1).map(f=>path.resolve(f)), prog=ts.createProgram([...names,"apps/office/src/test/setup.ts",...config.fileNames.filter(x=>x.endsWith(".d.ts"))],{...config.options,types:[...config.options.types,"node"],noEmit:true}); for(const n of names){const f=prog.getSourceFile(n);for(const d of [...prog.getSyntacticDiagnostics(f),...prog.getSemanticDiagnostics(f)]){console.log(n,d.code,ts.flattenDiagnosticMessageText(d.messageText," "));process.exitCode=1}}' apps/office/e2e/calc/dialog-surfaces.spec.ts apps/office/src/sc/browser/presentation/CalcDocumentPropertiesDialog.tsx apps/office/src/sc/browser/presentation/formdlg/ScFormulaDialog.tsx
Result: pass
Evidence: Chrome reproduced missing Ctrl+PageDown in both dialogs and insertion of 23+45B3 instead of 23+B3. Pinned VCL tabctrl.cxx and FormulaDlg_Impl RefInputStartBefore and RefInputDoneAfter in formula.cxx guide notebook navigation and RefEdit selection and focus transfer. Verified replacement within an expression preserving prefix and suffix, cancellation, button expansion, draft retention and compact geometry. Temporary Playwright configuration copied from .agentplane/tmp/playwright.local.config.ts used installed Chrome and was removed.
Scope: Existing Calc function wizard and document properties only.

---
id: "202612292058-PZW6MV"
title: "Audit office dialog panel consistency and compact layout"
result_summary: "Align Calc Function Wizard compact layout and dialog mnemonics"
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
  updated_at: "2026-12-29T20:59:26.791Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-12-29T21:04:37.386Z"
  updated_by: "CODER"
  note: "Passed 6 targeted Calc unit tests, 13 Chrome scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-12-29T21:04:37.902Z"
  updated_by: "EVALUATOR"
  note: "Align Calc Function Wizard compact layout and dialog mnemonics"
  evaluated_sha: "b3b1c0624b9b59be4c2d02fb4a66af8f800047ee"
  blueprint_digest: "aefee3998d7a5103f59e91cb3f2b9d803ae965aafcbbb9bcd05d62037ded3ca1"
  evidence_refs:
    - ".agentplane/tasks/202612292058-PZW6MV/README.md"
    - ".agentplane/tasks/202612292058-PZW6MV/quality/20261229-210437902-recovery-context/quality-report.json"
    - ".agentplane/tasks/202612292058-PZW6MV/quality/20261229-210437902-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202612292058-PZW6MV/quality/20261229-210437902-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202612292058-PZW6MV/blueprint/resolved-snapshot.json"
    - "b3b1c0624b9b59be4c2d02fb4a66af8f800047ee"
  findings:
    - "Passed 6 targeted Calc unit tests, 13 Chrome scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check."
commit:
  hash: "b3b1c0624b9b59be4c2d02fb4a66af8f800047ee"
  message: "🐛 PZW6MV code: Align Calc Function Wizard compact layout and dialog mnemonics"
comments:
  -
    author: "CODER"
    body: "Start: Inspect existing dialog presenters. Correct compact layout, panel consistency and keyboard gaps in the Calc Function Wizard, preserve range picking, and cover the confirmed failures with browser checks."
  -
    author: "CODER"
    body: "Verified: Passed 6 targeted Calc unit tests, 13 Chrome scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check."
events:
  -
    type: "status"
    at: "2026-12-29T20:59:27.151Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Inspect existing dialog presenters. Correct compact layout, panel consistency and keyboard gaps in the Calc Function Wizard, preserve range picking, and cover the confirmed failures with browser checks."
  -
    type: "verify"
    at: "2026-12-29T21:04:37.386Z"
    author: "CODER"
    state: "ok"
    note: "Passed 6 targeted Calc unit tests, 13 Chrome scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check."
  -
    type: "status"
    at: "2026-12-29T21:05:44.376Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: Passed 6 targeted Calc unit tests, 13 Chrome scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check."
doc_version: 3
doc_updated_at: "2026-12-29T21:05:44.376Z"
doc_updated_by: "CODER"
description: "Inspect existing Calc and Writer dialog presenters and shared styles. Reproduce and correct confirmed background, clipping or control accessibility issues without adding commands."
sections:
  Summary: |-
    Audit office dialog panel consistency and compact layout

    Inspect existing Calc and Writer dialog presenters and shared styles. Reproduce and correct confirmed background, clipping or control accessibility issues without adding commands.
  Scope: |-
    - In scope: Inspect existing Calc and Writer dialog presenters and shared styles. Reproduce and correct confirmed background, clipping or control accessibility issues without adding commands.
    - Out of scope: unrelated refactors not required for "Audit office dialog panel consistency and compact layout".
  Plan: "Inspect existing dialog presenters. Correct compact layout, panel consistency and keyboard gaps in the Calc Function Wizard, preserve range picking, and cover the confirmed failures with browser checks."
  Verify Steps: "Inspect pinned formuladialog.ui and shared panel styling. Run Calc function wizard unit tests and Chrome wizard and delete-dialog checks, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-12-29T21:04:37.386Z — VERIFY — ok

    By: CODER

    Note: Passed 6 targeted Calc unit tests, 13 Chrome scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-29T21:04:36.747Z, excerpt_hash=sha256:8bc04f76691924f2c81f4ef4cd29dcb0e6f4600037a6852311e4a51a27f0e2a4

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612292058-PZW6MV/blueprint/resolved-snapshot.json
    - old_digest: aefee3998d7a5103f59e91cb3f2b9d803ae965aafcbbb9bcd05d62037ded3ca1
    - current_digest: aefee3998d7a5103f59e91cb3f2b9d803ae965aafcbbb9bcd05d62037ded3ca1
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202612292058-PZW6MV

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202612292058-PZW6MV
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
    Command: node_modules/.bin/playwright test --config apps/office/playwright.PZW6MV.config.ts --workers=1 calc/dialog-surfaces.spec.ts --timeout=40000 -g "Calc function wizard enlarged|Calc function wizard action"
    Result: fail before implementation. Wizard content overflowed 19px at 320px and Alt+N did not advance to the first argument.
    Command: node_modules/.bin/playwright test --config apps/office/playwright.PZW6MV.config.ts --workers=1 calc/dialog-surfaces.spec.ts --timeout=40000 -g "Calc function wizard keeps"
    Result: fail during layout work. One pixel of the formula editor stayed clipped at 320px. Passed after adding scroll padding and margins.
    Command: cd apps/office && ../../node_modules/.bin/vite build
    Command: cd apps/office && npm run test:calc -- calc-function-wizard.test.tsx --maxWorkers=1 --testTimeout=120000
    Command: node_modules/.bin/playwright test --config apps/office/playwright.PZW6MV.config.ts --workers=2 calc/dialog-surfaces.spec.ts writer-insert-table-dialog.spec.ts --timeout=40000 -g "Calc function wizard|Calc delete dialogs|Calc delete contents keeps|Calc sheet question moves|compact Insert Table"
    Command: git diff --check && node_modules/.bin/eslint apps/office/e2e/calc/dialog-surfaces.spec.ts apps/office/src/sc/browser/presentation/formdlg/ScFormulaDialog.tsx apps/office/src/vcl/browser/dialog-controls.ts --max-warnings 0 && node_modules/.bin/prettier --check apps/office/e2e/calc/dialog-surfaces.spec.ts apps/office/src/sc/browser/presentation/formdlg/ScFormulaDialog.tsx apps/office/src/vcl/browser/dialog-controls.ts
    Command: node -e 'const ts=require("typescript"), path=require("path"), cf=ts.readConfigFile("apps/office/tsconfig.json",ts.sys.readFile), config=ts.parseJsonConfigFileContent(cf.config,ts.sys,path.resolve("apps/office")), names=process.argv.slice(1).map(f=>path.resolve(f)), prog=ts.createProgram([...names,"apps/office/src/test/setup.ts",...config.fileNames.filter(x=>x.endsWith(".d.ts"))],{...config.options,types:[...config.options.types,"node"],noEmit:true}); for(const n of names){const f=prog.getSourceFile(n);for(const d of [...prog.getSyntacticDiagnostics(f),...prog.getSemanticDiagnostics(f)]){console.log(n,d.code,ts.flattenDiagnosticMessageText(d.messageText," "));process.exitCode=1}}' apps/office/e2e/calc/dialog-surfaces.spec.ts apps/office/src/sc/browser/presentation/formdlg/ScFormulaDialog.tsx apps/office/src/vcl/browser/dialog-controls.ts
    Result: pass
    Evidence: Compared pinned formuladialog.ui, functionpage.ui and dlgctrl.cxx ImplControlFocus. Verified SUM entry and acceptance, duplicate Alt+C focus cycling without draft loss, range picking, keyboard cancellation, opaque delete panels, Writer insertion and enlarged text at 320x420, 640x360 and 390x600.
    Scope: Existing Calc Function Wizard and shared mnemonic handling. Temporary Chrome config copied from .agentplane/tmp/playwright.local.config.ts and removed.
id_source: "generated"
---
## Summary

Audit office dialog panel consistency and compact layout

Inspect existing Calc and Writer dialog presenters and shared styles. Reproduce and correct confirmed background, clipping or control accessibility issues without adding commands.

## Scope

- In scope: Inspect existing Calc and Writer dialog presenters and shared styles. Reproduce and correct confirmed background, clipping or control accessibility issues without adding commands.
- Out of scope: unrelated refactors not required for "Audit office dialog panel consistency and compact layout".

## Plan

Inspect existing dialog presenters. Correct compact layout, panel consistency and keyboard gaps in the Calc Function Wizard, preserve range picking, and cover the confirmed failures with browser checks.

## Verify Steps

Inspect pinned formuladialog.ui and shared panel styling. Run Calc function wizard unit tests and Chrome wizard and delete-dialog checks, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-12-29T21:04:37.386Z — VERIFY — ok

By: CODER

Note: Passed 6 targeted Calc unit tests, 13 Chrome scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-29T21:04:36.747Z, excerpt_hash=sha256:8bc04f76691924f2c81f4ef4cd29dcb0e6f4600037a6852311e4a51a27f0e2a4

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612292058-PZW6MV/blueprint/resolved-snapshot.json
- old_digest: aefee3998d7a5103f59e91cb3f2b9d803ae965aafcbbb9bcd05d62037ded3ca1
- current_digest: aefee3998d7a5103f59e91cb3f2b9d803ae965aafcbbb9bcd05d62037ded3ca1
- route_changed: no
- safe_command: agentplane blueprint snapshot 202612292058-PZW6MV

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202612292058-PZW6MV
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

Command: node_modules/.bin/playwright test --config apps/office/playwright.PZW6MV.config.ts --workers=1 calc/dialog-surfaces.spec.ts --timeout=40000 -g "Calc function wizard enlarged|Calc function wizard action"
Result: fail before implementation. Wizard content overflowed 19px at 320px and Alt+N did not advance to the first argument.
Command: node_modules/.bin/playwright test --config apps/office/playwright.PZW6MV.config.ts --workers=1 calc/dialog-surfaces.spec.ts --timeout=40000 -g "Calc function wizard keeps"
Result: fail during layout work. One pixel of the formula editor stayed clipped at 320px. Passed after adding scroll padding and margins.
Command: cd apps/office && ../../node_modules/.bin/vite build
Command: cd apps/office && npm run test:calc -- calc-function-wizard.test.tsx --maxWorkers=1 --testTimeout=120000
Command: node_modules/.bin/playwright test --config apps/office/playwright.PZW6MV.config.ts --workers=2 calc/dialog-surfaces.spec.ts writer-insert-table-dialog.spec.ts --timeout=40000 -g "Calc function wizard|Calc delete dialogs|Calc delete contents keeps|Calc sheet question moves|compact Insert Table"
Command: git diff --check && node_modules/.bin/eslint apps/office/e2e/calc/dialog-surfaces.spec.ts apps/office/src/sc/browser/presentation/formdlg/ScFormulaDialog.tsx apps/office/src/vcl/browser/dialog-controls.ts --max-warnings 0 && node_modules/.bin/prettier --check apps/office/e2e/calc/dialog-surfaces.spec.ts apps/office/src/sc/browser/presentation/formdlg/ScFormulaDialog.tsx apps/office/src/vcl/browser/dialog-controls.ts
Command: node -e 'const ts=require("typescript"), path=require("path"), cf=ts.readConfigFile("apps/office/tsconfig.json",ts.sys.readFile), config=ts.parseJsonConfigFileContent(cf.config,ts.sys,path.resolve("apps/office")), names=process.argv.slice(1).map(f=>path.resolve(f)), prog=ts.createProgram([...names,"apps/office/src/test/setup.ts",...config.fileNames.filter(x=>x.endsWith(".d.ts"))],{...config.options,types:[...config.options.types,"node"],noEmit:true}); for(const n of names){const f=prog.getSourceFile(n);for(const d of [...prog.getSyntacticDiagnostics(f),...prog.getSemanticDiagnostics(f)]){console.log(n,d.code,ts.flattenDiagnosticMessageText(d.messageText," "));process.exitCode=1}}' apps/office/e2e/calc/dialog-surfaces.spec.ts apps/office/src/sc/browser/presentation/formdlg/ScFormulaDialog.tsx apps/office/src/vcl/browser/dialog-controls.ts
Result: pass
Evidence: Compared pinned formuladialog.ui, functionpage.ui and dlgctrl.cxx ImplControlFocus. Verified SUM entry and acceptance, duplicate Alt+C focus cycling without draft loss, range picking, keyboard cancellation, opaque delete panels, Writer insertion and enlarged text at 320x420, 640x360 and 390x600.
Scope: Existing Calc Function Wizard and shared mnemonic handling. Temporary Chrome config copied from .agentplane/tmp/playwright.local.config.ts and removed.

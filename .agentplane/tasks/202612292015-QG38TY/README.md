---
id: "202612292015-QG38TY"
title: "Align Calc row height and column width dialogs with native metric controls"
result_summary: "Align Calc dimension steps, bounds and keyboard focus with VCL"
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
  updated_at: "2026-12-29T20:16:02.747Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-12-29T20:19:18.506Z"
  updated_by: "CODER"
  note: "Passed 16 targeted Calc tests, 10 Chrome scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-12-29T20:19:19.024Z"
  updated_by: "EVALUATOR"
  note: "Align Calc dimension steps, bounds and keyboard focus with VCL"
  evaluated_sha: "b7ae31f0cd6d01a9603da99693e698dbf38bb029"
  blueprint_digest: "4b654655edee47e3a0624dc1ffaea406e2724fa45959cbd16debbf5228611202"
  evidence_refs:
    - ".agentplane/tasks/202612292015-QG38TY/README.md"
    - ".agentplane/tasks/202612292015-QG38TY/quality/20261229-201919024-recovery-context/quality-report.json"
    - ".agentplane/tasks/202612292015-QG38TY/quality/20261229-201919024-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202612292015-QG38TY/quality/20261229-201919024-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202612292015-QG38TY/blueprint/resolved-snapshot.json"
    - "b7ae31f0cd6d01a9603da99693e698dbf38bb029"
  findings:
    - "Passed 16 targeted Calc tests, 10 Chrome scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check."
commit:
  hash: "b7ae31f0cd6d01a9603da99693e698dbf38bb029"
  message: "🐛 QG38TY code: Align Calc dimension steps, bounds and keyboard focus with VCL"
comments:
  -
    author: "CODER"
    body: "Start: Align existing row and column size forms with the VCL backend including step boundaries, keyboard modifiers, focus, wheel, defaults and compact layout. Correct conflicting test expectations against pinned source and cover worksheet results."
  -
    author: "CODER"
    body: "Verified: Passed 16 targeted Calc tests, 10 Chrome scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check."
events:
  -
    type: "status"
    at: "2026-12-29T20:16:03.102Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Align existing row and column size forms with the VCL backend including step boundaries, keyboard modifiers, focus, wheel, defaults and compact layout. Correct conflicting test expectations against pinned source and cover worksheet results."
  -
    type: "verify"
    at: "2026-12-29T20:19:18.506Z"
    author: "CODER"
    state: "ok"
    note: "Passed 16 targeted Calc tests, 10 Chrome scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check."
  -
    type: "status"
    at: "2026-12-29T20:20:23.994Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: Passed 16 targeted Calc tests, 10 Chrome scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check."
doc_version: 3
doc_updated_at: "2026-12-29T20:20:23.995Z"
doc_updated_by: "CODER"
description: "Verify existing Calc size dialog editing, default toggling, keyboard travel and compact presentation against pinned LibreOffice and fix confirmed deviations with focused tests."
sections:
  Summary: |-
    Align Calc row height and column width dialogs with native metric controls

    Verify existing Calc size dialog editing, default toggling, keyboard travel and compact presentation against pinned LibreOffice and fix confirmed deviations with focused tests.
  Scope: |-
    - In scope: Verify existing Calc size dialog editing, default toggling, keyboard travel and compact presentation against pinned LibreOffice and fix confirmed deviations with focused tests.
    - Out of scope: unrelated refactors not required for "Align Calc row height and column width dialogs with native metric controls".
  Plan: "Align existing row and column size forms with the VCL backend including step boundaries, keyboard modifiers, focus, wheel, defaults and compact layout. Correct conflicting test expectations against pinned source and cover worksheet results."
  Verify Steps: "Compare mtrindlg, SpinField, FormattedField and Calc dialog UI resources. Run targeted Calc unit and Chrome checks for editing, spin increments and bounds, defaults, compact layout and focus, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-12-29T20:19:18.506Z — VERIFY — ok

    By: CODER

    Note: Passed 16 targeted Calc tests, 10 Chrome scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-29T20:19:17.862Z, excerpt_hash=sha256:0590eff3120f24a749753c2e1ed6ecb3a2d40e3e54a3237bf72b07015cb4272c

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612292015-QG38TY/blueprint/resolved-snapshot.json
    - old_digest: 4b654655edee47e3a0624dc1ffaea406e2724fa45959cbd16debbf5228611202
    - current_digest: 4b654655edee47e3a0624dc1ffaea406e2724fa45959cbd16debbf5228611202
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202612292015-QG38TY

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202612292015-QG38TY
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
    Command: node_modules/.bin/playwright test --config apps/office/playwright.QG38TY.config.ts --workers=1 calc/dialog-surfaces.spec.ts --timeout=35000 -g "Calc metric"
    Result: fail before implementation. All four dialogs stepped from 0.34 to 0.44, pointer clicks failed to reclaim focus and the compact optimal width field was outside the viewport.
    Command: cd apps/office && ../../node_modules/.bin/vite build
    Command: cd apps/office && npm run test:calc -- calc-column-width.test.tsx calc-optimal-size.test.tsx calc-boundary-controls.test.tsx mtrindlg.test.ts --maxWorkers=1 --testTimeout=120000
    Command: node_modules/.bin/playwright test --config apps/office/playwright.QG38TY.config.ts --workers=1 calc/dialog-surfaces.spec.ts calc/column-width.spec.ts calc/indent-row-height.spec.ts --timeout=65000 -g "Calc metric|native column width,visibility|native indentation and row geometry"
    Command: git diff --check && node_modules/.bin/eslint apps/office/e2e/calc/column-width.spec.ts apps/office/e2e/calc/dialog-surfaces.spec.ts apps/office/src/sc/browser/presentation/ScMetricInputDlg.tsx apps/office/src/sc/browser/presentation/calc-column-width.test.tsx apps/office/src/sc/source/ui/miscdlgs/mtrindlg.ts --max-warnings 0 && node_modules/.bin/prettier --check apps/office/e2e/calc/column-width.spec.ts apps/office/e2e/calc/dialog-surfaces.spec.ts apps/office/src/sc/browser/presentation/ScMetricInputDlg.tsx apps/office/src/sc/browser/presentation/calc-column-width.test.tsx apps/office/src/sc/source/ui/miscdlgs/mtrindlg.ts
    Command: node -e 'const ts=require("typescript"), path=require("path"), cf=ts.readConfigFile("apps/office/tsconfig.json",ts.sys.readFile), config=ts.parseJsonConfigFileContent(cf.config,ts.sys,path.resolve("apps/office")), names=process.argv.slice(1).map(f=>path.resolve(f)), prog=ts.createProgram([...names,"apps/office/src/test/setup.ts",...config.fileNames.filter(x=>x.endsWith(".d.ts"))],{...config.options,types:[...config.options.types,"node"],noEmit:true}); for(const n of names){const f=prog.getSourceFile(n);for(const d of [...prog.getSyntacticDiagnostics(f),...prog.getSemanticDiagnostics(f)]){console.log(n,d.code,ts.flattenDiagnosticMessageText(d.messageText," "));process.exitCode=1}}' apps/office/e2e/calc/column-width.spec.ts apps/office/e2e/calc/dialog-surfaces.spec.ts apps/office/src/sc/browser/presentation/ScMetricInputDlg.tsx apps/office/src/sc/browser/presentation/calc-column-width.test.tsx apps/office/src/sc/source/ui/miscdlgs/mtrindlg.ts
    Result: pass
    Evidence: Compared Calc mtrindlg.cxx and four UI definitions with SalInstanceSpinButton, FormattedField.cxx, spinfld.cxx and settings.cxx. Corrected test assumptions for off-step inputs and page endpoints against the VCL backend. Verified arrow clicks, wheel focus, modifier handling, range clamping, default toggle restoration, Tab cycling, 320x400 layout with 24px text, 1in geometry, ODS reopen, row and column sizing at 1280px and 390px.
    Scope: Four existing Calc metric dialogs, their model and focused regressions. Temporary Chrome config copied from .agentplane/tmp/playwright.local.config.ts and removed.
id_source: "generated"
---
## Summary

Align Calc row height and column width dialogs with native metric controls

Verify existing Calc size dialog editing, default toggling, keyboard travel and compact presentation against pinned LibreOffice and fix confirmed deviations with focused tests.

## Scope

- In scope: Verify existing Calc size dialog editing, default toggling, keyboard travel and compact presentation against pinned LibreOffice and fix confirmed deviations with focused tests.
- Out of scope: unrelated refactors not required for "Align Calc row height and column width dialogs with native metric controls".

## Plan

Align existing row and column size forms with the VCL backend including step boundaries, keyboard modifiers, focus, wheel, defaults and compact layout. Correct conflicting test expectations against pinned source and cover worksheet results.

## Verify Steps

Compare mtrindlg, SpinField, FormattedField and Calc dialog UI resources. Run targeted Calc unit and Chrome checks for editing, spin increments and bounds, defaults, compact layout and focus, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-12-29T20:19:18.506Z — VERIFY — ok

By: CODER

Note: Passed 16 targeted Calc tests, 10 Chrome scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-29T20:19:17.862Z, excerpt_hash=sha256:0590eff3120f24a749753c2e1ed6ecb3a2d40e3e54a3237bf72b07015cb4272c

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612292015-QG38TY/blueprint/resolved-snapshot.json
- old_digest: 4b654655edee47e3a0624dc1ffaea406e2724fa45959cbd16debbf5228611202
- current_digest: 4b654655edee47e3a0624dc1ffaea406e2724fa45959cbd16debbf5228611202
- route_changed: no
- safe_command: agentplane blueprint snapshot 202612292015-QG38TY

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202612292015-QG38TY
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

Command: node_modules/.bin/playwright test --config apps/office/playwright.QG38TY.config.ts --workers=1 calc/dialog-surfaces.spec.ts --timeout=35000 -g "Calc metric"
Result: fail before implementation. All four dialogs stepped from 0.34 to 0.44, pointer clicks failed to reclaim focus and the compact optimal width field was outside the viewport.
Command: cd apps/office && ../../node_modules/.bin/vite build
Command: cd apps/office && npm run test:calc -- calc-column-width.test.tsx calc-optimal-size.test.tsx calc-boundary-controls.test.tsx mtrindlg.test.ts --maxWorkers=1 --testTimeout=120000
Command: node_modules/.bin/playwright test --config apps/office/playwright.QG38TY.config.ts --workers=1 calc/dialog-surfaces.spec.ts calc/column-width.spec.ts calc/indent-row-height.spec.ts --timeout=65000 -g "Calc metric|native column width,visibility|native indentation and row geometry"
Command: git diff --check && node_modules/.bin/eslint apps/office/e2e/calc/column-width.spec.ts apps/office/e2e/calc/dialog-surfaces.spec.ts apps/office/src/sc/browser/presentation/ScMetricInputDlg.tsx apps/office/src/sc/browser/presentation/calc-column-width.test.tsx apps/office/src/sc/source/ui/miscdlgs/mtrindlg.ts --max-warnings 0 && node_modules/.bin/prettier --check apps/office/e2e/calc/column-width.spec.ts apps/office/e2e/calc/dialog-surfaces.spec.ts apps/office/src/sc/browser/presentation/ScMetricInputDlg.tsx apps/office/src/sc/browser/presentation/calc-column-width.test.tsx apps/office/src/sc/source/ui/miscdlgs/mtrindlg.ts
Command: node -e 'const ts=require("typescript"), path=require("path"), cf=ts.readConfigFile("apps/office/tsconfig.json",ts.sys.readFile), config=ts.parseJsonConfigFileContent(cf.config,ts.sys,path.resolve("apps/office")), names=process.argv.slice(1).map(f=>path.resolve(f)), prog=ts.createProgram([...names,"apps/office/src/test/setup.ts",...config.fileNames.filter(x=>x.endsWith(".d.ts"))],{...config.options,types:[...config.options.types,"node"],noEmit:true}); for(const n of names){const f=prog.getSourceFile(n);for(const d of [...prog.getSyntacticDiagnostics(f),...prog.getSemanticDiagnostics(f)]){console.log(n,d.code,ts.flattenDiagnosticMessageText(d.messageText," "));process.exitCode=1}}' apps/office/e2e/calc/column-width.spec.ts apps/office/e2e/calc/dialog-surfaces.spec.ts apps/office/src/sc/browser/presentation/ScMetricInputDlg.tsx apps/office/src/sc/browser/presentation/calc-column-width.test.tsx apps/office/src/sc/source/ui/miscdlgs/mtrindlg.ts
Result: pass
Evidence: Compared Calc mtrindlg.cxx and four UI definitions with SalInstanceSpinButton, FormattedField.cxx, spinfld.cxx and settings.cxx. Corrected test assumptions for off-step inputs and page endpoints against the VCL backend. Verified arrow clicks, wheel focus, modifier handling, range clamping, default toggle restoration, Tab cycling, 320x400 layout with 24px text, 1in geometry, ODS reopen, row and column sizing at 1280px and 390px.
Scope: Four existing Calc metric dialogs, their model and focused regressions. Temporary Chrome config copied from .agentplane/tmp/playwright.local.config.ts and removed.

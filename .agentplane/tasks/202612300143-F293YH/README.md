---
id: "202612300143-F293YH"
title: "Keep Calc data selection popup usable at grid edges"
result_summary: "Fit Calc data selection lists to the grid and page through visible choices"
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
  updated_at: "2026-12-30T01:44:05.322Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-12-30T01:46:47.574Z"
  updated_by: "CODER"
  note: "Passed nine targeted Calc tests, four Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-12-30T01:46:48.094Z"
  updated_by: "EVALUATOR"
  note: "Fit Calc data selection lists to the grid and page through visible choices"
  evaluated_sha: "1cc86a6d77556a6f2b629e3394afc8d27f9f8221"
  blueprint_digest: "e80fff11f6e019fdfde7f81029517bf00e1fc19b55528c835d256bfd4312965a"
  evidence_refs:
    - ".agentplane/tasks/202612300143-F293YH/README.md"
    - ".agentplane/tasks/202612300143-F293YH/quality/20261230-014648094-recovery-context/quality-report.json"
    - ".agentplane/tasks/202612300143-F293YH/quality/20261230-014648094-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202612300143-F293YH/quality/20261230-014648094-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202612300143-F293YH/blueprint/resolved-snapshot.json"
    - "1cc86a6d77556a6f2b629e3394afc8d27f9f8221"
  findings:
    - "Passed nine targeted Calc tests, four Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
commit:
  hash: "1cc86a6d77556a6f2b629e3394afc8d27f9f8221"
  message: "🐛 F293YH code: Fit Calc data selection lists to the grid and page through visible choices"
comments:
  -
    author: "CODER"
    body: "Start: Audit and correct Calc data selection popup geometry and cursor travel."
  -
    author: "CODER"
    body: "Verified: Passed nine targeted Calc tests, four Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
events:
  -
    type: "status"
    at: "2026-12-30T01:44:05.679Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Audit and correct Calc data selection popup geometry and cursor travel."
  -
    type: "verify"
    at: "2026-12-30T01:46:47.574Z"
    author: "CODER"
    state: "ok"
    note: "Passed nine targeted Calc tests, four Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
  -
    type: "status"
    at: "2026-12-30T01:47:52.895Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: Passed nine targeted Calc tests, four Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
doc_version: 3
doc_updated_at: "2026-12-30T01:47:52.896Z"
doc_updated_by: "CODER"
description: "Audit existing Calc data selection popup sizing, placement, scrolling and keyboard travel against upstream. Correct confirmed discrepancies with focused coverage."
sections:
  Summary: |-
    Keep Calc data selection popup usable at grid edges

    Audit existing Calc data selection popup sizing, placement, scrolling and keyboard travel against upstream. Correct confirmed discrepancies with focused coverage.
  Scope: |-
    - In scope: Audit existing Calc data selection popup sizing, placement, scrolling and keyboard travel against upstream. Correct confirmed discrepancies with focused coverage.
    - Out of scope: unrelated refactors not required for "Keep Calc data selection popup usable at grid edges".
  Plan: "Trace LaunchDataSelectMenu and VCL tree behavior, reproduce clipped long lists in Chrome, keep choices reachable without scrolling the sheet, and verify keyboard selection and dismissal."
  Verify Steps: "Compare pinned Calc and VCL. Run targeted validation unit tests and Chrome popup scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-12-30T01:46:47.574Z — VERIFY — ok

    By: CODER

    Note: Passed nine targeted Calc tests, four Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-30T01:46:46.914Z, excerpt_hash=sha256:00075ec00ad73b99567c214874e91e115222d850d050340be74b6dc9bbd5dbcb

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612300143-F293YH/blueprint/resolved-snapshot.json
    - old_digest: e80fff11f6e019fdfde7f81029517bf00e1fc19b55528c835d256bfd4312965a
    - current_digest: e80fff11f6e019fdfde7f81029517bf00e1fc19b55528c835d256bfd4312965a
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202612300143-F293YH

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202612300143-F293YH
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
    Command: node_modules/.bin/playwright test --config apps/office/playwright.F293YH.config.ts --project calc --workers=1 --timeout=45000 validation-button.spec.ts cell-selection.spec.ts -g "long validity dropdown"
    Result: fail before fix. Expected twelve rows plus margins (244px), observed 192px. The rightmost list exceeded the grid boundary.
    Command: cd apps/office && ../../node_modules/.bin/vite build
    Command: node_modules/.bin/playwright test --config apps/office/playwright.F293YH.config.ts --project calc --workers=1 --timeout=45000 validation-button.spec.ts cell-selection.spec.ts -g "validity dropdown|data selection list"
    Command: cd apps/office && npm run test:calc -- calc-validation calc-validity-dialog --maxWorkers=1 --testTimeout=120000
    Command: git diff --check && node_modules/.bin/eslint apps/office/src/sc/browser/presentation/ScValidationOverlay.tsx apps/office/e2e/calc/validation-button.spec.ts --max-warnings 0 && node_modules/.bin/prettier --check apps/office/src/sc/browser/presentation/ScValidationOverlay.tsx apps/office/e2e/calc/validation-button.spec.ts
    Command: node -e 'const ts=require("typescript"), path=require("path"), cf=ts.readConfigFile("apps/office/tsconfig.json",ts.sys.readFile), config=ts.parseJsonConfigFileContent(cf.config,ts.sys,path.resolve("apps/office")), names=process.argv.slice(1).map(f=>path.resolve(f)), prog=ts.createProgram([...names,"apps/office/src/test/setup.ts",...config.fileNames.filter(x=>x.endsWith(".d.ts"))],{...config.options,types:[...config.options.types,"node"],noEmit:true}); for(const n of names){const f=prog.getSourceFile(n);for(const d of [...prog.getSyntacticDiagnostics(f),...prog.getSemanticDiagnostics(f)]){console.log(n,d.code,ts.flattenDiagnosticMessageText(d.messageText," "));process.exitCode=1}}' apps/office/src/sc/browser/presentation/ScValidationOverlay.tsx apps/office/e2e/calc/validation-button.spec.ts
    Result: pass after fixing a test lint assertion and adding a compact live resize check.
    Evidence: Pinned gridwin.cxx LaunchDataSelectMenu, ShowFilterMenu and SC_FILTERLISTBOX_LINES, floatwin.cxx ImplCalcPos placement order, svimpbox.cxx page increments. Tested thirty choices, page movement in both directions, end and commit, stable sheet geometry, Alt+Down, Escape and Tab, live resize from 900x720 to 390x420.
    Scope: existing data selection list. Use browser grid bounds as popup limits, reducing height if no full side fits. Temporary Chrome config copied from .agentplane/tmp/playwright.local.config.ts and removed.
id_source: "generated"
---
## Summary

Keep Calc data selection popup usable at grid edges

Audit existing Calc data selection popup sizing, placement, scrolling and keyboard travel against upstream. Correct confirmed discrepancies with focused coverage.

## Scope

- In scope: Audit existing Calc data selection popup sizing, placement, scrolling and keyboard travel against upstream. Correct confirmed discrepancies with focused coverage.
- Out of scope: unrelated refactors not required for "Keep Calc data selection popup usable at grid edges".

## Plan

Trace LaunchDataSelectMenu and VCL tree behavior, reproduce clipped long lists in Chrome, keep choices reachable without scrolling the sheet, and verify keyboard selection and dismissal.

## Verify Steps

Compare pinned Calc and VCL. Run targeted validation unit tests and Chrome popup scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-12-30T01:46:47.574Z — VERIFY — ok

By: CODER

Note: Passed nine targeted Calc tests, four Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-30T01:46:46.914Z, excerpt_hash=sha256:00075ec00ad73b99567c214874e91e115222d850d050340be74b6dc9bbd5dbcb

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612300143-F293YH/blueprint/resolved-snapshot.json
- old_digest: e80fff11f6e019fdfde7f81029517bf00e1fc19b55528c835d256bfd4312965a
- current_digest: e80fff11f6e019fdfde7f81029517bf00e1fc19b55528c835d256bfd4312965a
- route_changed: no
- safe_command: agentplane blueprint snapshot 202612300143-F293YH

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202612300143-F293YH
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

Command: node_modules/.bin/playwright test --config apps/office/playwright.F293YH.config.ts --project calc --workers=1 --timeout=45000 validation-button.spec.ts cell-selection.spec.ts -g "long validity dropdown"
Result: fail before fix. Expected twelve rows plus margins (244px), observed 192px. The rightmost list exceeded the grid boundary.
Command: cd apps/office && ../../node_modules/.bin/vite build
Command: node_modules/.bin/playwright test --config apps/office/playwright.F293YH.config.ts --project calc --workers=1 --timeout=45000 validation-button.spec.ts cell-selection.spec.ts -g "validity dropdown|data selection list"
Command: cd apps/office && npm run test:calc -- calc-validation calc-validity-dialog --maxWorkers=1 --testTimeout=120000
Command: git diff --check && node_modules/.bin/eslint apps/office/src/sc/browser/presentation/ScValidationOverlay.tsx apps/office/e2e/calc/validation-button.spec.ts --max-warnings 0 && node_modules/.bin/prettier --check apps/office/src/sc/browser/presentation/ScValidationOverlay.tsx apps/office/e2e/calc/validation-button.spec.ts
Command: node -e 'const ts=require("typescript"), path=require("path"), cf=ts.readConfigFile("apps/office/tsconfig.json",ts.sys.readFile), config=ts.parseJsonConfigFileContent(cf.config,ts.sys,path.resolve("apps/office")), names=process.argv.slice(1).map(f=>path.resolve(f)), prog=ts.createProgram([...names,"apps/office/src/test/setup.ts",...config.fileNames.filter(x=>x.endsWith(".d.ts"))],{...config.options,types:[...config.options.types,"node"],noEmit:true}); for(const n of names){const f=prog.getSourceFile(n);for(const d of [...prog.getSyntacticDiagnostics(f),...prog.getSemanticDiagnostics(f)]){console.log(n,d.code,ts.flattenDiagnosticMessageText(d.messageText," "));process.exitCode=1}}' apps/office/src/sc/browser/presentation/ScValidationOverlay.tsx apps/office/e2e/calc/validation-button.spec.ts
Result: pass after fixing a test lint assertion and adding a compact live resize check.
Evidence: Pinned gridwin.cxx LaunchDataSelectMenu, ShowFilterMenu and SC_FILTERLISTBOX_LINES, floatwin.cxx ImplCalcPos placement order, svimpbox.cxx page increments. Tested thirty choices, page movement in both directions, end and commit, stable sheet geometry, Alt+Down, Escape and Tab, live resize from 900x720 to 390x420.
Scope: existing data selection list. Use browser grid bounds as popup limits, reducing height if no full side fits. Temporary Chrome config copied from .agentplane/tmp/playwright.local.config.ts and removed.

---
id: "202612291327-J9TDV3"
title: "Align Calc options and validity dialogs with shared office surfaces"
result_summary: "Keep Calc options and validity controls accessible on compact screens"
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
  updated_at: "2026-12-29T13:27:47.142Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-12-29T13:32:40.390Z"
  updated_by: "CODER"
  note: "Passed 28 targeted Calc tests, 12 Chrome scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-12-29T13:32:40.919Z"
  updated_by: "EVALUATOR"
  note: "Keep Calc options and validity controls accessible on compact screens"
  evaluated_sha: "e30c1ee2ff73f837808a2bfc2d171acfe1014e54"
  blueprint_digest: "2658fc931dff886d2e721bbef091449e7cff2bd02df56868212f3845faa865cd"
  evidence_refs:
    - ".agentplane/tasks/202612291327-J9TDV3/README.md"
    - ".agentplane/tasks/202612291327-J9TDV3/quality/20261229-133240919-recovery-context/quality-report.json"
    - ".agentplane/tasks/202612291327-J9TDV3/quality/20261229-133240919-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202612291327-J9TDV3/quality/20261229-133240919-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202612291327-J9TDV3/blueprint/resolved-snapshot.json"
    - "e30c1ee2ff73f837808a2bfc2d171acfe1014e54"
  findings:
    - "Passed 28 targeted Calc tests, 12 Chrome scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check."
commit:
  hash: "e30c1ee2ff73f837808a2bfc2d171acfe1014e54"
  message: "🐛 J9TDV3 code: Keep Calc options and validity controls accessible on compact screens"
comments:
  -
    author: "CODER"
    body: "Start: Reproduce and correct Calc dialog control clipping."
  -
    author: "CODER"
    body: "Verified: Passed 28 targeted Calc tests, 12 Chrome scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check."
events:
  -
    type: "status"
    at: "2026-12-29T13:27:47.526Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Reproduce and correct Calc dialog control clipping."
  -
    type: "verify"
    at: "2026-12-29T13:32:40.390Z"
    author: "CODER"
    state: "ok"
    note: "Passed 28 targeted Calc tests, 12 Chrome scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check."
  -
    type: "status"
    at: "2026-12-29T13:34:02.191Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: Passed 28 targeted Calc tests, 12 Chrome scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check."
doc_version: 3
doc_updated_at: "2026-12-29T13:34:02.191Z"
doc_updated_by: "CODER"
description: "Verify Calc options, child dialogs and validity tabs on narrow and short screens. Correct clipping, styling and control access with targeted regression tests."
sections:
  Summary: |-
    Align Calc options and validity dialogs with shared office surfaces

    Verify Calc options, child dialogs and validity tabs on narrow and short screens. Correct clipping, styling and control access with targeted regression tests.
  Scope: |-
    - In scope: Verify Calc options, child dialogs and validity tabs on narrow and short screens. Correct clipping, styling and control access with targeted regression tests.
    - Out of scope: unrelated refactors not required for "Align Calc options and validity dialogs with shared office surfaces".
  Plan: "Compare Calc settings and validation to common dialog styles, reproduce discrepancies in targeted tests, fix existing layout and control access, run targeted checks and close."
  Verify Steps: |-
    1. Compare Calc settings and validity layouts to shared office dialog styles.
    2. Run targeted Calc component and browser tests including compact viewport checks.
    3. Check changed code with ESLint, Prettier and git diff --check.
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-12-29T13:32:40.390Z — VERIFY — ok

    By: CODER

    Note: Passed 28 targeted Calc tests, 12 Chrome scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-29T13:32:39.740Z, excerpt_hash=sha256:4547d108bc66ff0134e438a9e571d4568865aee0338a3da1638ec1cc8b5a4cfb

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612291327-J9TDV3/blueprint/resolved-snapshot.json
    - old_digest: 2658fc931dff886d2e721bbef091449e7cff2bd02df56868212f3845faa865cd
    - current_digest: 2658fc931dff886d2e721bbef091449e7cff2bd02df56868212f3845faa865cd
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202612291327-J9TDV3

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202612291327-J9TDV3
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
    Command: cd apps/office && npm run test:calc -- calc-options.test calc-general-options calc-sort-lists calc-validity-dialog calc-worksheet-aids --maxWorkers=1 --testTimeout=120000
    Command: node_modules/.bin/playwright test --config apps/office/playwright.J9TDV3.config.ts --workers=1 --project=calc calc/dialog-surfaces.spec.ts
    Command: git diff --check && node_modules/.bin/eslint apps/office/e2e/calc/dialog-surfaces.spec.ts apps/office/src/sc/browser/presentation/dbgui/ScValidationDlg.tsx apps/office/src/sc/browser/presentation/optdlg/ScCalcOptionsDialog.tsx apps/office/src/sc/browser/presentation/optdlg/ScSortListsPage.tsx --max-warnings 0 && node_modules/.bin/prettier --check apps/office/e2e/calc/dialog-surfaces.spec.ts apps/office/src/sc/browser/presentation/dbgui/ScValidationDlg.tsx apps/office/src/sc/browser/presentation/optdlg/ScCalcOptionsDialog.tsx apps/office/src/sc/browser/presentation/optdlg/ScSortListsPage.tsx
    Command: node -e 'const ts=require("typescript"), path=require("path"), cf=ts.readConfigFile("apps/office/tsconfig.json",ts.sys.readFile), config=ts.parseJsonConfigFileContent(cf.config,ts.sys,path.resolve("apps/office")), names=process.argv.slice(1).map(f=>path.resolve(f)), prog=ts.createProgram([...names,"apps/office/src/test/setup.ts",...config.fileNames.filter(x=>x.endsWith(".d.ts"))],{...config.options,types:[...config.options.types,"node"],noEmit:true}); for(const n of names){const f=prog.getSourceFile(n);for(const d of [...prog.getSyntacticDiagnostics(f),...prog.getSemanticDiagnostics(f)]){console.log(n,d.code,ts.flattenDiagnosticMessageText(d.messageText," "));process.exitCode=1}}' apps/office/e2e/calc/dialog-surfaces.spec.ts apps/office/src/sc/browser/presentation/dbgui/ScValidationDlg.tsx apps/office/src/sc/browser/presentation/optdlg/ScCalcOptionsDialog.tsx apps/office/src/sc/browser/presentation/optdlg/ScSortListsPage.tsx
    Result: pass
    Evidence: At 640 by 360 the OK buttons had visible fractions of 0.617 in Options and 0 in Validity. Shared opaque panels, scrolling bodies and separate action rows keep OK fully visible. A long sort entry overflowed the confirmation by 393 pixels before wrapping and zero after. All five categories, three validity tabs, the detailed calculation dialog, sort deletion cancellation and range picker collapse passed at 640 by 360, 320 by 600 and 1280 by 800. The temporary Playwright configuration copied from .agentplane/tmp/playwright.local.config.ts used installed Chrome and was removed.
    Scope: Existing Calc settings and validity surfaces. Regression coverage includes Delete Contents and Delete Sheet. No new commands.
id_source: "generated"
---
## Summary

Align Calc options and validity dialogs with shared office surfaces

Verify Calc options, child dialogs and validity tabs on narrow and short screens. Correct clipping, styling and control access with targeted regression tests.

## Scope

- In scope: Verify Calc options, child dialogs and validity tabs on narrow and short screens. Correct clipping, styling and control access with targeted regression tests.
- Out of scope: unrelated refactors not required for "Align Calc options and validity dialogs with shared office surfaces".

## Plan

Compare Calc settings and validation to common dialog styles, reproduce discrepancies in targeted tests, fix existing layout and control access, run targeted checks and close.

## Verify Steps

1. Compare Calc settings and validity layouts to shared office dialog styles.
2. Run targeted Calc component and browser tests including compact viewport checks.
3. Check changed code with ESLint, Prettier and git diff --check.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-12-29T13:32:40.390Z — VERIFY — ok

By: CODER

Note: Passed 28 targeted Calc tests, 12 Chrome scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-29T13:32:39.740Z, excerpt_hash=sha256:4547d108bc66ff0134e438a9e571d4568865aee0338a3da1638ec1cc8b5a4cfb

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612291327-J9TDV3/blueprint/resolved-snapshot.json
- old_digest: 2658fc931dff886d2e721bbef091449e7cff2bd02df56868212f3845faa865cd
- current_digest: 2658fc931dff886d2e721bbef091449e7cff2bd02df56868212f3845faa865cd
- route_changed: no
- safe_command: agentplane blueprint snapshot 202612291327-J9TDV3

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202612291327-J9TDV3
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
Command: cd apps/office && npm run test:calc -- calc-options.test calc-general-options calc-sort-lists calc-validity-dialog calc-worksheet-aids --maxWorkers=1 --testTimeout=120000
Command: node_modules/.bin/playwright test --config apps/office/playwright.J9TDV3.config.ts --workers=1 --project=calc calc/dialog-surfaces.spec.ts
Command: git diff --check && node_modules/.bin/eslint apps/office/e2e/calc/dialog-surfaces.spec.ts apps/office/src/sc/browser/presentation/dbgui/ScValidationDlg.tsx apps/office/src/sc/browser/presentation/optdlg/ScCalcOptionsDialog.tsx apps/office/src/sc/browser/presentation/optdlg/ScSortListsPage.tsx --max-warnings 0 && node_modules/.bin/prettier --check apps/office/e2e/calc/dialog-surfaces.spec.ts apps/office/src/sc/browser/presentation/dbgui/ScValidationDlg.tsx apps/office/src/sc/browser/presentation/optdlg/ScCalcOptionsDialog.tsx apps/office/src/sc/browser/presentation/optdlg/ScSortListsPage.tsx
Command: node -e 'const ts=require("typescript"), path=require("path"), cf=ts.readConfigFile("apps/office/tsconfig.json",ts.sys.readFile), config=ts.parseJsonConfigFileContent(cf.config,ts.sys,path.resolve("apps/office")), names=process.argv.slice(1).map(f=>path.resolve(f)), prog=ts.createProgram([...names,"apps/office/src/test/setup.ts",...config.fileNames.filter(x=>x.endsWith(".d.ts"))],{...config.options,types:[...config.options.types,"node"],noEmit:true}); for(const n of names){const f=prog.getSourceFile(n);for(const d of [...prog.getSyntacticDiagnostics(f),...prog.getSemanticDiagnostics(f)]){console.log(n,d.code,ts.flattenDiagnosticMessageText(d.messageText," "));process.exitCode=1}}' apps/office/e2e/calc/dialog-surfaces.spec.ts apps/office/src/sc/browser/presentation/dbgui/ScValidationDlg.tsx apps/office/src/sc/browser/presentation/optdlg/ScCalcOptionsDialog.tsx apps/office/src/sc/browser/presentation/optdlg/ScSortListsPage.tsx
Result: pass
Evidence: At 640 by 360 the OK buttons had visible fractions of 0.617 in Options and 0 in Validity. Shared opaque panels, scrolling bodies and separate action rows keep OK fully visible. A long sort entry overflowed the confirmation by 393 pixels before wrapping and zero after. All five categories, three validity tabs, the detailed calculation dialog, sort deletion cancellation and range picker collapse passed at 640 by 360, 320 by 600 and 1280 by 800. The temporary Playwright configuration copied from .agentplane/tmp/playwright.local.config.ts used installed Chrome and was removed.
Scope: Existing Calc settings and validity surfaces. Regression coverage includes Delete Contents and Delete Sheet. No new commands.

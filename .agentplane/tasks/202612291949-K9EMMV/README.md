---
id: "202612291949-K9EMMV"
title: "Restore Calc worksheet keyboard travel after structural modal dialogs"
result_summary: "Keep Calc sheet selection visible and align modal keyboard travel"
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
  updated_at: "2026-12-29T19:50:36.748Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-12-29T19:54:34.960Z"
  updated_by: "CODER"
  note: "Passed 21 targeted Calc tests, 11 Chrome scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-12-29T19:54:35.483Z"
  updated_by: "EVALUATOR"
  note: "Keep Calc sheet selection visible and align modal keyboard travel"
  evaluated_sha: "7f9a2bd533b934c8bacf0f25c175e8a3f931565c"
  blueprint_digest: "f96491dde27c521cc3fd3994989baf4e9337be8dc52b018bba960c94c003c528"
  evidence_refs:
    - ".agentplane/tasks/202612291949-K9EMMV/README.md"
    - ".agentplane/tasks/202612291949-K9EMMV/quality/20261229-195435483-recovery-context/quality-report.json"
    - ".agentplane/tasks/202612291949-K9EMMV/quality/20261229-195435483-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202612291949-K9EMMV/quality/20261229-195435483-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202612291949-K9EMMV/blueprint/resolved-snapshot.json"
    - "7f9a2bd533b934c8bacf0f25c175e8a3f931565c"
  findings:
    - "Passed 21 targeted Calc tests, 11 Chrome scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check."
commit:
  hash: "7f9a2bd533b934c8bacf0f25c175e8a3f931565c"
  message: "🐛 K9EMMV code: Keep Calc sheet selection visible and align modal keyboard travel"
comments:
  -
    author: "CODER"
    body: "Start: Audit existing worksheet focus restoration after structural dialogs and Go to Sheet. Align sheet list keyboard travel, selected row visibility and modal focus with upstream. Add browser regressions for returning to the grid."
  -
    author: "CODER"
    body: "Verified: Passed 21 targeted Calc tests, 11 Chrome scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check."
events:
  -
    type: "status"
    at: "2026-12-29T19:50:37.109Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Audit existing worksheet focus restoration after structural dialogs and Go to Sheet. Align sheet list keyboard travel, selected row visibility and modal focus with upstream. Add browser regressions for returning to the grid."
  -
    type: "verify"
    at: "2026-12-29T19:54:34.960Z"
    author: "CODER"
    state: "ok"
    note: "Passed 21 targeted Calc tests, 11 Chrome scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check."
  -
    type: "status"
    at: "2026-12-29T19:55:40.231Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: Passed 21 targeted Calc tests, 11 Chrome scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check."
doc_version: 3
doc_updated_at: "2026-12-29T19:55:40.232Z"
doc_updated_by: "CODER"
description: "Audit focus ownership across existing Calc dialogs and worksheet commands. Correct confirmed keyboard travel regressions on cancellation and acceptance with targeted tests."
sections:
  Summary: |-
    Restore Calc worksheet keyboard travel after structural modal dialogs

    Audit focus ownership across existing Calc dialogs and worksheet commands. Correct confirmed keyboard travel regressions on cancellation and acceptance with targeted tests.
  Scope: |-
    - In scope: Audit focus ownership across existing Calc dialogs and worksheet commands. Correct confirmed keyboard travel regressions on cancellation and acceptance with targeted tests.
    - Out of scope: unrelated refactors not required for "Restore Calc worksheet keyboard travel after structural modal dialogs".
  Plan: "Audit existing worksheet focus restoration after structural dialogs and Go to Sheet. Align sheet list keyboard travel, selected row visibility and modal focus with upstream. Add browser regressions for returning to the grid."
  Verify Steps: "Compare Calc Go to Sheet and modal focus with pinned VCL and Calc sources. Run focused Calc unit and Chrome scenarios covering dialog travel, acceptance, cancellation and immediate worksheet arrows. Run Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-12-29T19:54:34.960Z — VERIFY — ok

    By: CODER

    Note: Passed 21 targeted Calc tests, 11 Chrome scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-29T19:54:34.320Z, excerpt_hash=sha256:094fa8c8d15aef0bd9d405f2b3eebcdb2deac6c2b2c92485cb714f743ffb7918

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612291949-K9EMMV/blueprint/resolved-snapshot.json
    - old_digest: f96491dde27c521cc3fd3994989baf4e9337be8dc52b018bba960c94c003c528
    - current_digest: f96491dde27c521cc3fd3994989baf4e9337be8dc52b018bba960c94c003c528
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202612291949-K9EMMV

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202612291949-K9EMMV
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
    Command: node_modules/.bin/playwright test --config apps/office/playwright.K9EMMV.config.ts --workers=1 calc/dialog-surfaces.spec.ts --timeout=35000 -g "Calc structural cell|Calc sheet navigation"
    Result: fail before implementation. Sheet14 was completely outside the visible list and Shift+Tab missed OK. The first ArrowRight after structural deletion cancellation already worked.
    Command: node_modules/.bin/playwright test --config apps/office/playwright.K9EMMV.config.ts --workers=1 calc/dialog-surfaces.spec.ts --timeout=35000 -g "Calc sheet navigation keeps"
    Result: fail during implementation. Filtering down to one sheet changed list height from 322 to 64 pixels.
    Command: cd apps/office && ../../node_modules/.bin/vite build
    Command: cd apps/office && npm run test:calc -- calc-modal-focus.test.tsx calc-goto-sheet.test.tsx calc-cell-shift-dialog.test.tsx calc-sheet-insert.test.tsx --maxWorkers=1 --testTimeout=120000
    Command: node_modules/.bin/playwright test --config apps/office/playwright.K9EMMV.config.ts --workers=1 calc/dialog-surfaces.spec.ts --timeout=35000 -g "Calc structural|Calc sheet navigation|Calc delete contents keeps|Calc sheet question|Calc Data Form"
    Command: git diff --check && node_modules/.bin/eslint apps/office/e2e/calc/dialog-surfaces.spec.ts apps/office/src/sc/browser/presentation/ScGoToTabDlg.tsx apps/office/src/vcl/browser/dialog-controls.ts --max-warnings 0 && node_modules/.bin/prettier --check apps/office/e2e/calc/dialog-surfaces.spec.ts apps/office/src/sc/browser/presentation/ScGoToTabDlg.tsx apps/office/src/vcl/browser/dialog-controls.ts
    Command: node -e 'const ts=require("typescript"), path=require("path"), cf=ts.readConfigFile("apps/office/tsconfig.json",ts.sys.readFile), config=ts.parseJsonConfigFileContent(cf.config,ts.sys,path.resolve("apps/office")), names=process.argv.slice(1).map(f=>path.resolve(f)), prog=ts.createProgram([...names,"apps/office/src/test/setup.ts",...config.fileNames.filter(x=>x.endsWith(".d.ts"))],{...config.options,types:[...config.options.types,"node"],noEmit:true}); for(const n of names){const f=prog.getSourceFile(n);for(const d of [...prog.getSyntacticDiagnostics(f),...prog.getSemanticDiagnostics(f)]){console.log(n,d.code,ts.flattenDiagnosticMessageText(d.messageText," "));process.exitCode=1}}' apps/office/e2e/calc/dialog-surfaces.spec.ts apps/office/src/sc/browser/presentation/ScGoToTabDlg.tsx apps/office/src/vcl/browser/dialog-controls.ts
    Result: pass
    Evidence: Compared tabvwsh3.cxx, gototabdlg.cxx, strings.hrc, VCL salvtables.cxx, dlgctrl.cxx and svimpbox.cxx. Corrected the initial test page step to visible rows less two per SvImpLBox. Confirmed current sheet visibility, mask and list mnemonics, Tab wrapping, filtering, resize to 390x400, keyboard paging through 14 sheets, Enter restoring E8 then ArrowLeft reaching D8 and Escape restoring grid travel.
    Scope: Calc Go to Sheet, shared dialog keyboard controls and targeted browser checks. Temporary Chrome config copied from .agentplane/tmp/playwright.local.config.ts and removed.
id_source: "generated"
---
## Summary

Restore Calc worksheet keyboard travel after structural modal dialogs

Audit focus ownership across existing Calc dialogs and worksheet commands. Correct confirmed keyboard travel regressions on cancellation and acceptance with targeted tests.

## Scope

- In scope: Audit focus ownership across existing Calc dialogs and worksheet commands. Correct confirmed keyboard travel regressions on cancellation and acceptance with targeted tests.
- Out of scope: unrelated refactors not required for "Restore Calc worksheet keyboard travel after structural modal dialogs".

## Plan

Audit existing worksheet focus restoration after structural dialogs and Go to Sheet. Align sheet list keyboard travel, selected row visibility and modal focus with upstream. Add browser regressions for returning to the grid.

## Verify Steps

Compare Calc Go to Sheet and modal focus with pinned VCL and Calc sources. Run focused Calc unit and Chrome scenarios covering dialog travel, acceptance, cancellation and immediate worksheet arrows. Run Vite build, scoped TypeScript, ESLint, Prettier and git diff --check.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-12-29T19:54:34.960Z — VERIFY — ok

By: CODER

Note: Passed 21 targeted Calc tests, 11 Chrome scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-29T19:54:34.320Z, excerpt_hash=sha256:094fa8c8d15aef0bd9d405f2b3eebcdb2deac6c2b2c92485cb714f743ffb7918

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612291949-K9EMMV/blueprint/resolved-snapshot.json
- old_digest: f96491dde27c521cc3fd3994989baf4e9337be8dc52b018bba960c94c003c528
- current_digest: f96491dde27c521cc3fd3994989baf4e9337be8dc52b018bba960c94c003c528
- route_changed: no
- safe_command: agentplane blueprint snapshot 202612291949-K9EMMV

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202612291949-K9EMMV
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

Command: node_modules/.bin/playwright test --config apps/office/playwright.K9EMMV.config.ts --workers=1 calc/dialog-surfaces.spec.ts --timeout=35000 -g "Calc structural cell|Calc sheet navigation"
Result: fail before implementation. Sheet14 was completely outside the visible list and Shift+Tab missed OK. The first ArrowRight after structural deletion cancellation already worked.
Command: node_modules/.bin/playwright test --config apps/office/playwright.K9EMMV.config.ts --workers=1 calc/dialog-surfaces.spec.ts --timeout=35000 -g "Calc sheet navigation keeps"
Result: fail during implementation. Filtering down to one sheet changed list height from 322 to 64 pixels.
Command: cd apps/office && ../../node_modules/.bin/vite build
Command: cd apps/office && npm run test:calc -- calc-modal-focus.test.tsx calc-goto-sheet.test.tsx calc-cell-shift-dialog.test.tsx calc-sheet-insert.test.tsx --maxWorkers=1 --testTimeout=120000
Command: node_modules/.bin/playwright test --config apps/office/playwright.K9EMMV.config.ts --workers=1 calc/dialog-surfaces.spec.ts --timeout=35000 -g "Calc structural|Calc sheet navigation|Calc delete contents keeps|Calc sheet question|Calc Data Form"
Command: git diff --check && node_modules/.bin/eslint apps/office/e2e/calc/dialog-surfaces.spec.ts apps/office/src/sc/browser/presentation/ScGoToTabDlg.tsx apps/office/src/vcl/browser/dialog-controls.ts --max-warnings 0 && node_modules/.bin/prettier --check apps/office/e2e/calc/dialog-surfaces.spec.ts apps/office/src/sc/browser/presentation/ScGoToTabDlg.tsx apps/office/src/vcl/browser/dialog-controls.ts
Command: node -e 'const ts=require("typescript"), path=require("path"), cf=ts.readConfigFile("apps/office/tsconfig.json",ts.sys.readFile), config=ts.parseJsonConfigFileContent(cf.config,ts.sys,path.resolve("apps/office")), names=process.argv.slice(1).map(f=>path.resolve(f)), prog=ts.createProgram([...names,"apps/office/src/test/setup.ts",...config.fileNames.filter(x=>x.endsWith(".d.ts"))],{...config.options,types:[...config.options.types,"node"],noEmit:true}); for(const n of names){const f=prog.getSourceFile(n);for(const d of [...prog.getSyntacticDiagnostics(f),...prog.getSemanticDiagnostics(f)]){console.log(n,d.code,ts.flattenDiagnosticMessageText(d.messageText," "));process.exitCode=1}}' apps/office/e2e/calc/dialog-surfaces.spec.ts apps/office/src/sc/browser/presentation/ScGoToTabDlg.tsx apps/office/src/vcl/browser/dialog-controls.ts
Result: pass
Evidence: Compared tabvwsh3.cxx, gototabdlg.cxx, strings.hrc, VCL salvtables.cxx, dlgctrl.cxx and svimpbox.cxx. Corrected the initial test page step to visible rows less two per SvImpLBox. Confirmed current sheet visibility, mask and list mnemonics, Tab wrapping, filtering, resize to 390x400, keyboard paging through 14 sheets, Enter restoring E8 then ArrowLeft reaching D8 and Escape restoring grid travel.
Scope: Calc Go to Sheet, shared dialog keyboard controls and targeted browser checks. Temporary Chrome config copied from .agentplane/tmp/playwright.local.config.ts and removed.

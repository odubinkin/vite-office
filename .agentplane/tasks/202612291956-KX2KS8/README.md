---
id: "202612291956-KX2KS8"
title: "Align Calc sheet selection and keyboard navigation with native controls"
result_summary: "Align Calc multi-sheet selection shortcuts and compact list layout"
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
  updated_at: "2026-12-29T19:56:48.476Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-12-29T20:01:16.401Z"
  updated_by: "CODER"
  note: "Passed 9 targeted Calc tests, 12 Chrome scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-12-29T20:01:16.919Z"
  updated_by: "EVALUATOR"
  note: "Align Calc multi-sheet selection shortcuts and compact list layout"
  evaluated_sha: "c5c8d09e8063891249d6ce330d629883421e16c2"
  blueprint_digest: "d78780941aa049a8ee64becb5527daed6ede3fd773d93f49926a739881976274"
  evidence_refs:
    - ".agentplane/tasks/202612291956-KX2KS8/README.md"
    - ".agentplane/tasks/202612291956-KX2KS8/quality/20261229-200116919-recovery-context/quality-report.json"
    - ".agentplane/tasks/202612291956-KX2KS8/quality/20261229-200116919-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202612291956-KX2KS8/quality/20261229-200116919-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202612291956-KX2KS8/blueprint/resolved-snapshot.json"
    - "c5c8d09e8063891249d6ce330d629883421e16c2"
  findings:
    - "Passed 9 targeted Calc tests, 12 Chrome scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check."
commit:
  hash: "c5c8d09e8063891249d6ce330d629883421e16c2"
  message: "🐛 KX2KS8 code: Align Calc multi-sheet selection shortcuts and compact list layout"
comments:
  -
    author: "CODER"
    body: "Start: Audit Select Sheets and Show Sheet selection, activation and focus. Align the existing multiselect controls with pinned keyboard behavior and compact layouts and verify resulting worksheet selection and focus."
  -
    author: "CODER"
    body: "Verified: Passed 9 targeted Calc tests, 12 Chrome scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check."
events:
  -
    type: "status"
    at: "2026-12-29T19:56:48.861Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Audit Select Sheets and Show Sheet selection, activation and focus. Align the existing multiselect controls with pinned keyboard behavior and compact layouts and verify resulting worksheet selection and focus."
  -
    type: "verify"
    at: "2026-12-29T20:01:16.401Z"
    author: "CODER"
    state: "ok"
    note: "Passed 9 targeted Calc tests, 12 Chrome scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check."
  -
    type: "status"
    at: "2026-12-29T20:02:22.314Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: Passed 9 targeted Calc tests, 12 Chrome scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check."
doc_version: 3
doc_updated_at: "2026-12-29T20:02:22.315Z"
doc_updated_by: "CODER"
description: "Check existing Calc sheet selection controls against pinned sources. Correct confirmed selection, focus and keyboard differences and add targeted regressions."
sections:
  Summary: |-
    Align Calc sheet selection and keyboard navigation with native controls

    Check existing Calc sheet selection controls against pinned sources. Correct confirmed selection, focus and keyboard differences and add targeted regressions.
  Scope: |-
    - In scope: Check existing Calc sheet selection controls against pinned sources. Correct confirmed selection, focus and keyboard differences and add targeted regressions.
    - Out of scope: unrelated refactors not required for "Align Calc sheet selection and keyboard navigation with native controls".
  Plan: "Audit Select Sheets and Show Sheet selection, activation and focus. Align the existing multiselect controls with pinned keyboard behavior and compact layouts and verify resulting worksheet selection and focus."
  Verify Steps: "Compare sheet chooser behavior with pinned shtabdlg, tabvwsh and VCL list controls. Run targeted Calc selection and focus tests, Chrome scenarios for selection, keyboard travel and compact layout, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-12-29T20:01:16.401Z — VERIFY — ok

    By: CODER

    Note: Passed 9 targeted Calc tests, 12 Chrome scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-29T20:01:15.757Z, excerpt_hash=sha256:c57a091f3e16788db79008de934293fbcd75ee554b277832f7a7cbc8d24fef73

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612291956-KX2KS8/blueprint/resolved-snapshot.json
    - old_digest: d78780941aa049a8ee64becb5527daed6ede3fd773d93f49926a739881976274
    - current_digest: d78780941aa049a8ee64becb5527daed6ede3fd773d93f49926a739881976274
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202612291956-KX2KS8

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202612291956-KX2KS8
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
    Command: node_modules/.bin/playwright test --config apps/office/playwright.KX2KS8.config.ts --workers=1 calc/dialog-surfaces.spec.ts --timeout=35000 -g "Calc sheet chooser"
    Result: fail before implementation. Shift+Tab missed OK, the chooser list was clipped at 390x400 and Ctrl+NumpadDivide did not select both hidden sheets.
    Command: node_modules/.bin/playwright test --config apps/office/playwright.KX2KS8.config.ts --workers=1 calc/dialog-surfaces.spec.ts --timeout=35000 -g "Calc sheet chooser keeps"
    Result: fail with 24px text at 320x360 before compact panel styling. Header and actions wrapped and obscured the list. Repeated successfully after layout changes.
    Command: cd apps/office && ../../node_modules/.bin/vite build
    Command: cd apps/office && npm run test:calc -- calc-sheet-tab-dialogs.test.tsx calc-modal-focus.test.tsx calc-goto-sheet.test.tsx --maxWorkers=1 --testTimeout=120000
    Command: node_modules/.bin/playwright test --config apps/office/playwright.KX2KS8.config.ts --workers=1 calc/dialog-surfaces.spec.ts --timeout=35000 -g "Calc sheet chooser|Calc sheet navigation|Calc structural|Calc Data Form"
    Command: git diff --check && node_modules/.bin/eslint apps/office/e2e/calc/dialog-surfaces.spec.ts apps/office/src/sc/browser/presentation/ScSheetTabDialog.tsx apps/office/src/vcl/browser/dialog-controls.ts --max-warnings 0 && node_modules/.bin/prettier --check apps/office/e2e/calc/dialog-surfaces.spec.ts apps/office/src/sc/browser/presentation/ScSheetTabDialog.tsx apps/office/src/vcl/browser/dialog-controls.ts
    Command: node -e 'const ts=require("typescript"), path=require("path"), cf=ts.readConfigFile("apps/office/tsconfig.json",ts.sys.readFile), config=ts.parseJsonConfigFileContent(cf.config,ts.sys,path.resolve("apps/office")), names=process.argv.slice(1).map(f=>path.resolve(f)), prog=ts.createProgram([...names,"apps/office/src/test/setup.ts",...config.fileNames.filter(x=>x.endsWith(".d.ts"))],{...config.options,types:[...config.options.types,"node"],noEmit:true}); for(const n of names){const f=prog.getSourceFile(n);for(const d of [...prog.getSyntacticDiagnostics(f),...prog.getSemanticDiagnostics(f)]){console.log(n,d.code,ts.flattenDiagnosticMessageText(d.messageText," "));process.exitCode=1}}' apps/office/e2e/calc/dialog-surfaces.spec.ts apps/office/src/sc/browser/presentation/ScSheetTabDialog.tsx apps/office/src/vcl/browser/dialog-controls.ts
    Result: pass
    Evidence: Compared shtabdlg.cxx, tabvwsh3.cxx, tabvwshf.cxx, STR_DLG_SELECTTABLES_LBNAME and VCL svimpbox.cxx. Verified focus cycling, Alt+S, Home and Shift+Down range acceptance, select all, clear all, cancellation, showing both hidden sheets in order, desktop width and compact layout at 24px text.
    Scope: Select Sheets, Show Sheet and shared dialog keyboard handling. Temporary Chrome config copied from .agentplane/tmp/playwright.local.config.ts and removed.
id_source: "generated"
---
## Summary

Align Calc sheet selection and keyboard navigation with native controls

Check existing Calc sheet selection controls against pinned sources. Correct confirmed selection, focus and keyboard differences and add targeted regressions.

## Scope

- In scope: Check existing Calc sheet selection controls against pinned sources. Correct confirmed selection, focus and keyboard differences and add targeted regressions.
- Out of scope: unrelated refactors not required for "Align Calc sheet selection and keyboard navigation with native controls".

## Plan

Audit Select Sheets and Show Sheet selection, activation and focus. Align the existing multiselect controls with pinned keyboard behavior and compact layouts and verify resulting worksheet selection and focus.

## Verify Steps

Compare sheet chooser behavior with pinned shtabdlg, tabvwsh and VCL list controls. Run targeted Calc selection and focus tests, Chrome scenarios for selection, keyboard travel and compact layout, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-12-29T20:01:16.401Z — VERIFY — ok

By: CODER

Note: Passed 9 targeted Calc tests, 12 Chrome scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-29T20:01:15.757Z, excerpt_hash=sha256:c57a091f3e16788db79008de934293fbcd75ee554b277832f7a7cbc8d24fef73

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612291956-KX2KS8/blueprint/resolved-snapshot.json
- old_digest: d78780941aa049a8ee64becb5527daed6ede3fd773d93f49926a739881976274
- current_digest: d78780941aa049a8ee64becb5527daed6ede3fd773d93f49926a739881976274
- route_changed: no
- safe_command: agentplane blueprint snapshot 202612291956-KX2KS8

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202612291956-KX2KS8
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

Command: node_modules/.bin/playwright test --config apps/office/playwright.KX2KS8.config.ts --workers=1 calc/dialog-surfaces.spec.ts --timeout=35000 -g "Calc sheet chooser"
Result: fail before implementation. Shift+Tab missed OK, the chooser list was clipped at 390x400 and Ctrl+NumpadDivide did not select both hidden sheets.
Command: node_modules/.bin/playwright test --config apps/office/playwright.KX2KS8.config.ts --workers=1 calc/dialog-surfaces.spec.ts --timeout=35000 -g "Calc sheet chooser keeps"
Result: fail with 24px text at 320x360 before compact panel styling. Header and actions wrapped and obscured the list. Repeated successfully after layout changes.
Command: cd apps/office && ../../node_modules/.bin/vite build
Command: cd apps/office && npm run test:calc -- calc-sheet-tab-dialogs.test.tsx calc-modal-focus.test.tsx calc-goto-sheet.test.tsx --maxWorkers=1 --testTimeout=120000
Command: node_modules/.bin/playwright test --config apps/office/playwright.KX2KS8.config.ts --workers=1 calc/dialog-surfaces.spec.ts --timeout=35000 -g "Calc sheet chooser|Calc sheet navigation|Calc structural|Calc Data Form"
Command: git diff --check && node_modules/.bin/eslint apps/office/e2e/calc/dialog-surfaces.spec.ts apps/office/src/sc/browser/presentation/ScSheetTabDialog.tsx apps/office/src/vcl/browser/dialog-controls.ts --max-warnings 0 && node_modules/.bin/prettier --check apps/office/e2e/calc/dialog-surfaces.spec.ts apps/office/src/sc/browser/presentation/ScSheetTabDialog.tsx apps/office/src/vcl/browser/dialog-controls.ts
Command: node -e 'const ts=require("typescript"), path=require("path"), cf=ts.readConfigFile("apps/office/tsconfig.json",ts.sys.readFile), config=ts.parseJsonConfigFileContent(cf.config,ts.sys,path.resolve("apps/office")), names=process.argv.slice(1).map(f=>path.resolve(f)), prog=ts.createProgram([...names,"apps/office/src/test/setup.ts",...config.fileNames.filter(x=>x.endsWith(".d.ts"))],{...config.options,types:[...config.options.types,"node"],noEmit:true}); for(const n of names){const f=prog.getSourceFile(n);for(const d of [...prog.getSyntacticDiagnostics(f),...prog.getSemanticDiagnostics(f)]){console.log(n,d.code,ts.flattenDiagnosticMessageText(d.messageText," "));process.exitCode=1}}' apps/office/e2e/calc/dialog-surfaces.spec.ts apps/office/src/sc/browser/presentation/ScSheetTabDialog.tsx apps/office/src/vcl/browser/dialog-controls.ts
Result: pass
Evidence: Compared shtabdlg.cxx, tabvwsh3.cxx, tabvwshf.cxx, STR_DLG_SELECTTABLES_LBNAME and VCL svimpbox.cxx. Verified focus cycling, Alt+S, Home and Shift+Down range acceptance, select all, clear all, cancellation, showing both hidden sheets in order, desktop width and compact layout at 24px text.
Scope: Select Sheets, Show Sheet and shared dialog keyboard handling. Temporary Chrome config copied from .agentplane/tmp/playwright.local.config.ts and removed.

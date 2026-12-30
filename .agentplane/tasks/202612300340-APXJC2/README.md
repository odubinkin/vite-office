---
id: "202612300340-APXJC2"
title: "Align Calc validation controls at merged cells and grid boundaries"
result_summary: "Keep Calc validation buttons anchored to the original merged row and column"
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
  updated_at: "2026-12-30T03:41:02.539Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-12-30T03:46:22.325Z"
  updated_by: "CODER"
  note: "Passed 11 targeted Chrome scenarios, 9 Calc unit tests, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-12-30T03:46:22.852Z"
  updated_by: "EVALUATOR"
  note: "Keep Calc validation buttons anchored to the original merged row and column"
  evaluated_sha: "ff974e36ab4523e6a739169ad132bf43f62a6a69"
  blueprint_digest: "4b9341052a3426396f92d7886f53655897b39834976a53835414454cd8255b39"
  evidence_refs:
    - ".agentplane/tasks/202612300340-APXJC2/README.md"
    - ".agentplane/tasks/202612300340-APXJC2/quality/20261230-034622852-recovery-context/quality-report.json"
    - ".agentplane/tasks/202612300340-APXJC2/quality/20261230-034622852-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202612300340-APXJC2/quality/20261230-034622852-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202612300340-APXJC2/blueprint/resolved-snapshot.json"
    - "ff974e36ab4523e6a739169ad132bf43f62a6a69"
  findings:
    - "Passed 11 targeted Chrome scenarios, 9 Calc unit tests, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
commit:
  hash: "ff974e36ab4523e6a739169ad132bf43f62a6a69"
  message: "🐛 APXJC2 code: Keep Calc validation buttons anchored to the original merged row and column"
comments:
  -
    author: "CODER"
    body: "Start: Check Calc validity controls at merged cells and viewport edges."
  -
    author: "CODER"
    body: "Verified: Passed 11 targeted Chrome scenarios, 9 Calc unit tests, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
events:
  -
    type: "status"
    at: "2026-12-30T03:41:02.902Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Check Calc validity controls at merged cells and viewport edges."
  -
    type: "verify"
    at: "2026-12-30T03:46:22.325Z"
    author: "CODER"
    state: "ok"
    note: "Passed 11 targeted Chrome scenarios, 9 Calc unit tests, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
  -
    type: "status"
    at: "2026-12-30T03:47:29.203Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: Passed 11 targeted Chrome scenarios, 9 Calc unit tests, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
doc_version: 3
doc_updated_at: "2026-12-30T03:47:29.204Z"
doc_updated_by: "CODER"
description: "Audit connected list button and popup placement against pinned Calc for merged cells and constrained grid bounds. Correct verified discrepancies and validate keyboard and pointer selection."
sections:
  Summary: |-
    Align Calc validation controls at merged cells and grid boundaries

    Audit connected list button and popup placement against pinned Calc for merged cells and constrained grid bounds. Correct verified discrepancies and validate keyboard and pointer selection.
  Scope: |-
    - In scope: Audit connected list button and popup placement against pinned Calc for merged cells and constrained grid bounds. Correct verified discrepancies and validate keyboard and pointer selection.
    - Out of scope: unrelated refactors not required for "Align Calc validation controls at merged cells and grid boundaries".
  Plan: "Compare Calc validation anchor, edge placement and popup extent to pinned sources. Verify merged cells, resize, keyboard and pointer selection. Correct confirmed discrepancies."
  Verify Steps: "Compare pinned Calc sources. Run targeted Calc validation unit tests and Chrome dropdown scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-12-30T03:46:22.325Z — VERIFY — ok

    By: CODER

    Note: Passed 11 targeted Chrome scenarios, 9 Calc unit tests, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-30T03:46:21.657Z, excerpt_hash=sha256:a8440f88ac278ee6a2e18b63678cf3e6b9bbfae33bcb7fd549eb012e59330169

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612300340-APXJC2/blueprint/resolved-snapshot.json
    - old_digest: 4b9341052a3426396f92d7886f53655897b39834976a53835414454cd8255b39
    - current_digest: 4b9341052a3426396f92d7886f53655897b39834976a53835414454cd8255b39
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202612300340-APXJC2

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202612300340-APXJC2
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
    Command: node_modules/.bin/playwright test --config apps/office/playwright.APXJC2.config.ts --project calc --workers=1 --timeout=30000 validation-button.spec.ts -g "merged validation"
    Result: fail before correction. With A1:E8 partially visible the button followed the first visible row or the viewport edge while F1 was offscreen. Adjusted initial scroll probe for compressed sheet coordinates.
    Command: cd apps/office && ../../node_modules/.bin/vite build
    Command: node_modules/.bin/playwright test --config apps/office/playwright.APXJC2.config.ts --project calc --workers=1 --timeout=30000 validation-button.spec.ts
    Command: cd apps/office && npm run test:calc -- calc-validation.test calc-autoinput.test validation-selection.test calc-grid-axis --maxWorkers=1
    Command: git diff --check && node_modules/.bin/eslint apps/office/e2e/calc/validation-button.spec.ts apps/office/src/sc/browser/presentation/ScValidationOverlay.tsx apps/office/src/sc/browser/presentation/ScGridWindow.tsx --max-warnings 0 && node_modules/.bin/prettier --check apps/office/e2e/calc/validation-button.spec.ts apps/office/src/sc/browser/presentation/ScValidationOverlay.tsx apps/office/src/sc/browser/presentation/ScGridWindow.tsx
    Command: node -e 'const ts=require("typescript"), path=require("path"), cf=ts.readConfigFile("apps/office/tsconfig.json",ts.sys.readFile), config=ts.parseJsonConfigFileContent(cf.config,ts.sys,path.resolve("apps/office")), names=process.argv.slice(1).map(f=>path.resolve(f)), prog=ts.createProgram([...names,"apps/office/src/test/setup.ts",...config.fileNames.filter(x=>x.endsWith(".d.ts"))],{...config.options,types:[...config.options.types,"node"],noEmit:true}); for(const n of names){const f=prog.getSourceFile(n);for(const d of [...prog.getSyntacticDiagnostics(f),...prog.getSemanticDiagnostics(f)]){console.log(n,d.code,ts.flattenDiagnosticMessageText(d.messageText," "));process.exitCode=1}}' apps/office/e2e/calc/validation-button.spec.ts apps/office/src/sc/browser/presentation/ScValidationOverlay.tsx apps/office/src/sc/browser/presentation/ScGridWindow.tsx
    Result: pass. 11 Chrome scenarios and 9 unit tests. Restored ScCellCornerMarks props after scoped type diagnostic and reran checks.
    Evidence: Pinned sc/source/ui/view/gridwin4.cxx GetListValButtonRect uses the first row height and entire merged width. gridwin.cxx LaunchDataSelectMenu anchors the list to the merged area. Checked vertical and horizontal clipping, keyboard access, restoration and pointer activation.
    Scope: Calc validation button placement. Compared pinned source with Chrome without live desktop execution. Temporary Chrome configuration copied from .agentplane/tmp/playwright.local.config.ts and removed.
id_source: "generated"
---
## Summary

Align Calc validation controls at merged cells and grid boundaries

Audit connected list button and popup placement against pinned Calc for merged cells and constrained grid bounds. Correct verified discrepancies and validate keyboard and pointer selection.

## Scope

- In scope: Audit connected list button and popup placement against pinned Calc for merged cells and constrained grid bounds. Correct verified discrepancies and validate keyboard and pointer selection.
- Out of scope: unrelated refactors not required for "Align Calc validation controls at merged cells and grid boundaries".

## Plan

Compare Calc validation anchor, edge placement and popup extent to pinned sources. Verify merged cells, resize, keyboard and pointer selection. Correct confirmed discrepancies.

## Verify Steps

Compare pinned Calc sources. Run targeted Calc validation unit tests and Chrome dropdown scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-12-30T03:46:22.325Z — VERIFY — ok

By: CODER

Note: Passed 11 targeted Chrome scenarios, 9 Calc unit tests, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-30T03:46:21.657Z, excerpt_hash=sha256:a8440f88ac278ee6a2e18b63678cf3e6b9bbfae33bcb7fd549eb012e59330169

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612300340-APXJC2/blueprint/resolved-snapshot.json
- old_digest: 4b9341052a3426396f92d7886f53655897b39834976a53835414454cd8255b39
- current_digest: 4b9341052a3426396f92d7886f53655897b39834976a53835414454cd8255b39
- route_changed: no
- safe_command: agentplane blueprint snapshot 202612300340-APXJC2

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202612300340-APXJC2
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

Command: node_modules/.bin/playwright test --config apps/office/playwright.APXJC2.config.ts --project calc --workers=1 --timeout=30000 validation-button.spec.ts -g "merged validation"
Result: fail before correction. With A1:E8 partially visible the button followed the first visible row or the viewport edge while F1 was offscreen. Adjusted initial scroll probe for compressed sheet coordinates.
Command: cd apps/office && ../../node_modules/.bin/vite build
Command: node_modules/.bin/playwright test --config apps/office/playwright.APXJC2.config.ts --project calc --workers=1 --timeout=30000 validation-button.spec.ts
Command: cd apps/office && npm run test:calc -- calc-validation.test calc-autoinput.test validation-selection.test calc-grid-axis --maxWorkers=1
Command: git diff --check && node_modules/.bin/eslint apps/office/e2e/calc/validation-button.spec.ts apps/office/src/sc/browser/presentation/ScValidationOverlay.tsx apps/office/src/sc/browser/presentation/ScGridWindow.tsx --max-warnings 0 && node_modules/.bin/prettier --check apps/office/e2e/calc/validation-button.spec.ts apps/office/src/sc/browser/presentation/ScValidationOverlay.tsx apps/office/src/sc/browser/presentation/ScGridWindow.tsx
Command: node -e 'const ts=require("typescript"), path=require("path"), cf=ts.readConfigFile("apps/office/tsconfig.json",ts.sys.readFile), config=ts.parseJsonConfigFileContent(cf.config,ts.sys,path.resolve("apps/office")), names=process.argv.slice(1).map(f=>path.resolve(f)), prog=ts.createProgram([...names,"apps/office/src/test/setup.ts",...config.fileNames.filter(x=>x.endsWith(".d.ts"))],{...config.options,types:[...config.options.types,"node"],noEmit:true}); for(const n of names){const f=prog.getSourceFile(n);for(const d of [...prog.getSyntacticDiagnostics(f),...prog.getSemanticDiagnostics(f)]){console.log(n,d.code,ts.flattenDiagnosticMessageText(d.messageText," "));process.exitCode=1}}' apps/office/e2e/calc/validation-button.spec.ts apps/office/src/sc/browser/presentation/ScValidationOverlay.tsx apps/office/src/sc/browser/presentation/ScGridWindow.tsx
Result: pass. 11 Chrome scenarios and 9 unit tests. Restored ScCellCornerMarks props after scoped type diagnostic and reran checks.
Evidence: Pinned sc/source/ui/view/gridwin4.cxx GetListValButtonRect uses the first row height and entire merged width. gridwin.cxx LaunchDataSelectMenu anchors the list to the merged area. Checked vertical and horizontal clipping, keyboard access, restoration and pointer activation.
Scope: Calc validation button placement. Compared pinned source with Chrome without live desktop execution. Temporary Chrome configuration copied from .agentplane/tmp/playwright.local.config.ts and removed.

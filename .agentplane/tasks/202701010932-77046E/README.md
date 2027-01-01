---
id: "202701010932-77046E"
title: "Match Calc selection list keyboard travel to VCL"
result_summary: "Preserve Calc selection list state on Alt and boundary keys"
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
  updated_at: "2027-01-01T09:32:55.060Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2027-01-01T09:34:42.485Z"
  updated_by: "CODER"
  note: "Passed 5 focused Calc tests and 7 Chrome selection list scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2027-01-01T09:34:43.017Z"
  updated_by: "EVALUATOR"
  note: "Preserve Calc selection list state on Alt and boundary keys"
  evaluated_sha: "a9400a02d13cc52216ab81718f27ac232dff4b0a"
  blueprint_digest: "52caffe6f96a7f6d87cd1b7139544d233a26551c12fa415ded0a7fcde15d27c2"
  evidence_refs:
    - ".agentplane/tasks/202701010932-77046E/README.md"
    - ".agentplane/tasks/202701010932-77046E/quality/20270101-093443017-recovery-context/quality-report.json"
    - ".agentplane/tasks/202701010932-77046E/quality/20270101-093443017-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202701010932-77046E/quality/20270101-093443017-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202701010932-77046E/blueprint/resolved-snapshot.json"
    - "a9400a02d13cc52216ab81718f27ac232dff4b0a"
  findings:
    - "Passed 5 focused Calc tests and 7 Chrome selection list scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
commit:
  hash: "a9400a02d13cc52216ab81718f27ac232dff4b0a"
  message: "🐛 77046E code: Preserve Calc selection list state on Alt and boundary keys"
comments:
  -
    author: "CODER"
    body: "Start: Compare Calc popup keys with ScFilterListBox and SvImpLBox, fix unchanged boundary and modifier handling, and verify selection, input and grid focus."
  -
    author: "CODER"
    body: "Verified: Passed 5 focused Calc tests and 7 Chrome selection list scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
events:
  -
    type: "status"
    at: "2027-01-01T09:32:55.421Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Compare Calc popup keys with ScFilterListBox and SvImpLBox, fix unchanged boundary and modifier handling, and verify selection, input and grid focus."
  -
    type: "verify"
    at: "2027-01-01T09:34:42.485Z"
    author: "CODER"
    state: "ok"
    note: "Passed 5 focused Calc tests and 7 Chrome selection list scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
  -
    type: "status"
    at: "2027-01-01T09:35:35.497Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: Passed 5 focused Calc tests and 7 Chrome selection list scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
doc_version: 3
doc_updated_at: "2027-01-01T09:35:35.497Z"
doc_updated_by: "CODER"
description: "Keep the cursor independent of selection on unchanged Home, End and page edges. Ignore Alt-modified activation and list navigation while preserving the Calc grid and popup state."
sections:
  Summary: |-
    Match Calc selection list keyboard travel to VCL

    Keep the cursor independent of selection on unchanged Home, End and page edges. Ignore Alt-modified activation and list navigation while preserving the Calc grid and popup state.
  Scope: |-
    - In scope: Keep the cursor independent of selection on unchanged Home, End and page edges. Ignore Alt-modified activation and list navigation while preserving the Calc grid and popup state.
    - Out of scope: unrelated refactors not required for "Match Calc selection list keyboard travel to VCL".
  Plan: "Compare Calc popup keys with ScFilterListBox and SvImpLBox, fix unchanged boundary and modifier handling, and verify selection, input and grid focus."
  Verify Steps: "Reproduce unchanged boundary and Alt-modified list keys, verify tentative choice and activation in focused Calc unit tests and Chrome, build, scoped TypeScript, lint and diff checks."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2027-01-01T09:34:42.485Z — VERIFY — ok

    By: CODER

    Note: Passed 5 focused Calc tests and 7 Chrome selection list scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2027-01-01T09:34:41.744Z, excerpt_hash=sha256:e083fd1bb80fcd2b4c707e369283c1c94848b3700bd182f3c4c9dbd21dd27996

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202701010932-77046E/blueprint/resolved-snapshot.json
    - old_digest: 52caffe6f96a7f6d87cd1b7139544d233a26551c12fa415ded0a7fcde15d27c2
    - current_digest: 52caffe6f96a7f6d87cd1b7139544d233a26551c12fa415ded0a7fcde15d27c2
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202701010932-77046E

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202701010932-77046E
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
    Compared pinned sc/source/ui/view/gridwin.cxx ScFilterListBox::KeyInputHdl, vcl/source/treelist/svimpbox.cxx SvImpLBox::KeyInput and treelist.cxx NextVisible and PrevVisible without desktop execution.
    Command: cp .agentplane/tmp/playwright.local.config.ts apps/office/playwright.77046E.config.ts
    Command: cd apps/office && npm run test:calc -- calc-validation.test.tsx validation-list-search.test.ts validation-selection.test.ts --maxWorkers=1 --testTimeout=120000
    Command: node_modules/.bin/playwright test --config apps/office/playwright.77046E.config.ts --project calc --workers=1 --timeout=90000 validation-button.spec.ts -g "dropdown travel by cursor"
    Result: fail before fix. Evidence: Alt+Down changed the active row from 0 to 1, Home selected row 0 when already there.
    Command: cd apps/office && ../../node_modules/.bin/vite build
    Command: cd apps/office && npm run test:calc -- calc-validation.test.tsx validation-list-search.test.ts validation-selection.test.ts --maxWorkers=1 --testTimeout=120000
    Command: node_modules/.bin/playwright test --config apps/office/playwright.77046E.config.ts --project calc --workers=1 --timeout=90000 validation-button.spec.ts cell-selection.spec.ts -g "dropdown travel|validity dropdown|data selection list"
    Command: git diff --check && node_modules/.bin/eslint apps/office/src/sc/browser/presentation/ScValidationOverlay.tsx apps/office/src/sc/browser/presentation/calc-validation.test.tsx apps/office/e2e/calc/validation-button.spec.ts && node_modules/.bin/prettier --check apps/office/src/sc/browser/presentation/ScValidationOverlay.tsx apps/office/src/sc/browser/presentation/calc-validation.test.tsx apps/office/e2e/calc/validation-button.spec.ts
    Command: node -e 'const ts=require("typescript"), path=require("path"), cf=ts.readConfigFile("apps/office/tsconfig.json",ts.sys.readFile), config=ts.parseJsonConfigFileContent(cf.config,ts.sys,path.resolve("apps/office")), names=process.argv.slice(1).map(f=>path.resolve(f)), prog=ts.createProgram([...names,"apps/office/src/test/setup.ts",...config.fileNames.filter(x=>x.endsWith(".d.ts"))],{...config.options,types:[...config.options.types,"node"],noEmit:true}); for(const n of names){const f=prog.getSourceFile(n);for(const d of [...prog.getSyntacticDiagnostics(f),...prog.getSemanticDiagnostics(f)]){console.log(n,d.code,ts.flattenDiagnosticMessageText(d.messageText," "));process.exitCode=1}}' apps/office/src/sc/browser/presentation/ScValidationOverlay.tsx apps/office/src/sc/browser/presentation/calc-validation.test.tsx apps/office/e2e/calc/validation-button.spec.ts
    Result: pass. Evidence: 5 tests and 7 Chrome cases covering boundaries, Alt+Enter, Ctrl cursor movement, prefix matching, pointer, list focus, commit and undo. Temporary Chrome config removed.
id_source: "generated"
---
## Summary

Match Calc selection list keyboard travel to VCL

Keep the cursor independent of selection on unchanged Home, End and page edges. Ignore Alt-modified activation and list navigation while preserving the Calc grid and popup state.

## Scope

- In scope: Keep the cursor independent of selection on unchanged Home, End and page edges. Ignore Alt-modified activation and list navigation while preserving the Calc grid and popup state.
- Out of scope: unrelated refactors not required for "Match Calc selection list keyboard travel to VCL".

## Plan

Compare Calc popup keys with ScFilterListBox and SvImpLBox, fix unchanged boundary and modifier handling, and verify selection, input and grid focus.

## Verify Steps

Reproduce unchanged boundary and Alt-modified list keys, verify tentative choice and activation in focused Calc unit tests and Chrome, build, scoped TypeScript, lint and diff checks.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2027-01-01T09:34:42.485Z — VERIFY — ok

By: CODER

Note: Passed 5 focused Calc tests and 7 Chrome selection list scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2027-01-01T09:34:41.744Z, excerpt_hash=sha256:e083fd1bb80fcd2b4c707e369283c1c94848b3700bd182f3c4c9dbd21dd27996

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202701010932-77046E/blueprint/resolved-snapshot.json
- old_digest: 52caffe6f96a7f6d87cd1b7139544d233a26551c12fa415ded0a7fcde15d27c2
- current_digest: 52caffe6f96a7f6d87cd1b7139544d233a26551c12fa415ded0a7fcde15d27c2
- route_changed: no
- safe_command: agentplane blueprint snapshot 202701010932-77046E

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202701010932-77046E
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

Compared pinned sc/source/ui/view/gridwin.cxx ScFilterListBox::KeyInputHdl, vcl/source/treelist/svimpbox.cxx SvImpLBox::KeyInput and treelist.cxx NextVisible and PrevVisible without desktop execution.
Command: cp .agentplane/tmp/playwright.local.config.ts apps/office/playwright.77046E.config.ts
Command: cd apps/office && npm run test:calc -- calc-validation.test.tsx validation-list-search.test.ts validation-selection.test.ts --maxWorkers=1 --testTimeout=120000
Command: node_modules/.bin/playwright test --config apps/office/playwright.77046E.config.ts --project calc --workers=1 --timeout=90000 validation-button.spec.ts -g "dropdown travel by cursor"
Result: fail before fix. Evidence: Alt+Down changed the active row from 0 to 1, Home selected row 0 when already there.
Command: cd apps/office && ../../node_modules/.bin/vite build
Command: cd apps/office && npm run test:calc -- calc-validation.test.tsx validation-list-search.test.ts validation-selection.test.ts --maxWorkers=1 --testTimeout=120000
Command: node_modules/.bin/playwright test --config apps/office/playwright.77046E.config.ts --project calc --workers=1 --timeout=90000 validation-button.spec.ts cell-selection.spec.ts -g "dropdown travel|validity dropdown|data selection list"
Command: git diff --check && node_modules/.bin/eslint apps/office/src/sc/browser/presentation/ScValidationOverlay.tsx apps/office/src/sc/browser/presentation/calc-validation.test.tsx apps/office/e2e/calc/validation-button.spec.ts && node_modules/.bin/prettier --check apps/office/src/sc/browser/presentation/ScValidationOverlay.tsx apps/office/src/sc/browser/presentation/calc-validation.test.tsx apps/office/e2e/calc/validation-button.spec.ts
Command: node -e 'const ts=require("typescript"), path=require("path"), cf=ts.readConfigFile("apps/office/tsconfig.json",ts.sys.readFile), config=ts.parseJsonConfigFileContent(cf.config,ts.sys,path.resolve("apps/office")), names=process.argv.slice(1).map(f=>path.resolve(f)), prog=ts.createProgram([...names,"apps/office/src/test/setup.ts",...config.fileNames.filter(x=>x.endsWith(".d.ts"))],{...config.options,types:[...config.options.types,"node"],noEmit:true}); for(const n of names){const f=prog.getSourceFile(n);for(const d of [...prog.getSyntacticDiagnostics(f),...prog.getSemanticDiagnostics(f)]){console.log(n,d.code,ts.flattenDiagnosticMessageText(d.messageText," "));process.exitCode=1}}' apps/office/src/sc/browser/presentation/ScValidationOverlay.tsx apps/office/src/sc/browser/presentation/calc-validation.test.tsx apps/office/e2e/calc/validation-button.spec.ts
Result: pass. Evidence: 5 tests and 7 Chrome cases covering boundaries, Alt+Enter, Ctrl cursor movement, prefix matching, pointer, list focus, commit and undo. Temporary Chrome config removed.

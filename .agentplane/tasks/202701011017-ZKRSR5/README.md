---
id: "202701011017-ZKRSR5"
title: "Restore Calc list cursor visibility and page scroll increments"
result_summary: "Restore Calc list cursor visibility and scroll by the native page step"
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
  updated_at: "2027-01-01T10:17:33.502Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2027-01-01T10:19:38.789Z"
  updated_by: "CODER"
  note: "Passed 9 focused Chrome cases and 2 expanded long list checks, 10 Calc tests, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2027-01-01T10:19:39.376Z"
  updated_by: "EVALUATOR"
  note: "Restore Calc list cursor visibility and scroll by the native page step"
  evaluated_sha: "70082aa828af7bd37614ad1056ac65b6d44be9a5"
  blueprint_digest: "7bb76128709a71fc579eb693993e0c44dc576488b583d0056f3dd87811a69d58"
  evidence_refs:
    - ".agentplane/tasks/202701011017-ZKRSR5/README.md"
    - ".agentplane/tasks/202701011017-ZKRSR5/quality/20270101-101939376-recovery-context/quality-report.json"
    - ".agentplane/tasks/202701011017-ZKRSR5/quality/20270101-101939376-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202701011017-ZKRSR5/quality/20270101-101939376-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202701011017-ZKRSR5/blueprint/resolved-snapshot.json"
    - "70082aa828af7bd37614ad1056ac65b6d44be9a5"
  findings:
    - "Passed 9 focused Chrome cases and 2 expanded long list checks, 10 Calc tests, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
commit:
  hash: "70082aa828af7bd37614ad1056ac65b6d44be9a5"
  message: "🐛 ZKRSR5 code: Restore Calc list cursor visibility and scroll by the native page step"
comments:
  -
    author: "CODER"
    body: "Start: Reproduce hidden cursor and partial page scrolling in long selection lists, compare native list navigation, correct row visibility and verify targeted cases."
  -
    author: "CODER"
    body: "Verified: Passed 9 focused Chrome cases and 2 expanded long list checks, 10 Calc tests, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
events:
  -
    type: "status"
    at: "2027-01-01T10:17:33.859Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Reproduce hidden cursor and partial page scrolling in long selection lists, compare native list navigation, correct row visibility and verify targeted cases."
  -
    type: "verify"
    at: "2027-01-01T10:19:38.789Z"
    author: "CODER"
    state: "ok"
    note: "Passed 9 focused Chrome cases and 2 expanded long list checks, 10 Calc tests, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
  -
    type: "status"
    at: "2027-01-01T10:20:45.130Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: Passed 9 focused Chrome cases and 2 expanded long list checks, 10 Calc tests, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
doc_version: 3
doc_updated_at: "2027-01-01T10:20:45.131Z"
doc_updated_by: "CODER"
description: "Check arrow navigation after independent vertical scrolling and repeated page keys against SvImpLBox. Preserve sheet position and tentative selection in the existing popup."
sections:
  Summary: |-
    Restore Calc list cursor visibility and page scroll increments

    Check arrow navigation after independent vertical scrolling and repeated page keys against SvImpLBox. Preserve sheet position and tentative selection in the existing popup.
  Scope: |-
    - In scope: Check arrow navigation after independent vertical scrolling and repeated page keys against SvImpLBox. Preserve sheet position and tentative selection in the existing popup.
    - Out of scope: unrelated refactors not required for "Restore Calc list cursor visibility and page scroll increments".
  Plan: "Reproduce hidden cursor and partial page scrolling in long selection lists, compare native list navigation, correct row visibility and verify targeted cases."
  Verify Steps: "Exercise long Calc lists with repeated page keys and manual scrolling at both ends, focus and selection, related dropdown browser and Calc unit tests, build and scoped static checks."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2027-01-01T10:19:38.789Z — VERIFY — ok

    By: CODER

    Note: Passed 9 focused Chrome cases and 2 expanded long list checks, 10 Calc tests, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2027-01-01T10:19:38.117Z, excerpt_hash=sha256:ca943ce5d4ea553c98ca15b56db371eb2276549f4bd8a525f1a2ed18b9d7df21

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202701011017-ZKRSR5/blueprint/resolved-snapshot.json
    - old_digest: 7bb76128709a71fc579eb693993e0c44dc576488b583d0056f3dd87811a69d58
    - current_digest: 7bb76128709a71fc579eb693993e0c44dc576488b583d0056f3dd87811a69d58
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202701011017-ZKRSR5

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202701011017-ZKRSR5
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
    Compared pinned vcl/source/treelist/svimpbox.cxx SvImpLBox::KeyInput, MakeVisible, FillView, IsEntryInView and KeyDown/KeyUp. No desktop execution.
    Command: cp .agentplane/tmp/playwright.local.config.ts apps/office/playwright.ZKRSR5.config.ts
    Command: node_modules/.bin/playwright test --config apps/office/playwright.ZKRSR5.config.ts --project calc --workers=1 --timeout=45000 calc/validation-button.spec.ts -g "long validity dropdown"
    Result: failed before fix. ArrowDown after independent scrolling showed offset 221 and repeated PageDown produced 179 instead of 200 for ten rows at 20 pixels.
    Command: cd apps/office && ../../node_modules/.bin/vite build
    Command: node_modules/.bin/playwright test --config apps/office/playwright.ZKRSR5.config.ts --project calc --workers=1 --timeout=45000 calc/validation-button.spec.ts calc/cell-selection.spec.ts -g "dropdown|horizontal list arrows|data selection list"
    Command: cd apps/office && npm run test:calc -- calc-validation.test.tsx validation-list-search.test.ts calc-validation-input.test.tsx --maxWorkers=1 --testTimeout=120000
    Command: node_modules/.bin/playwright test --config apps/office/playwright.ZKRSR5.config.ts --project calc --workers=1 --timeout=45000 calc/validation-button.spec.ts -g "long validity dropdown"
    Command: git diff --check && node_modules/.bin/eslint apps/office/src/sc/browser/presentation/ScValidationOverlay.tsx apps/office/e2e/calc/validation-button.spec.ts && node_modules/.bin/prettier --check apps/office/src/sc/browser/presentation/ScValidationOverlay.tsx apps/office/e2e/calc/validation-button.spec.ts
    Command: node -e 'const ts=require("typescript"), path=require("path"), cf=ts.readConfigFile("apps/office/tsconfig.json",ts.sys.readFile), config=ts.parseJsonConfigFileContent(cf.config,ts.sys,path.resolve("apps/office")), names=process.argv.slice(1).map(f=>path.resolve(f)), prog=ts.createProgram([...names,"apps/office/src/test/setup.ts",...config.fileNames.filter(x=>x.endsWith(".d.ts"))],{...config.options,types:[...config.options.types,"node"],noEmit:true}); for(const n of names){const f=prog.getSourceFile(n);for(const d of [...prog.getSyntacticDiagnostics(f),...prog.getSemanticDiagnostics(f)]){console.log(n,d.code,ts.flattenDiagnosticMessageText(d.messageText," "));process.exitCode=1}}' apps/office/src/sc/browser/presentation/ScValidationOverlay.tsx apps/office/e2e/calc/validation-button.spec.ts
    Result: pass. Evidence: 9 targeted browser cases including sheet focus, pointer travel, horizontal directions and selection, plus both long-list tests with additional upward page and first-row checks. 10 Calc tests and scoped static checks passed. Removed temporary config.
id_source: "generated"
---
## Summary

Restore Calc list cursor visibility and page scroll increments

Check arrow navigation after independent vertical scrolling and repeated page keys against SvImpLBox. Preserve sheet position and tentative selection in the existing popup.

## Scope

- In scope: Check arrow navigation after independent vertical scrolling and repeated page keys against SvImpLBox. Preserve sheet position and tentative selection in the existing popup.
- Out of scope: unrelated refactors not required for "Restore Calc list cursor visibility and page scroll increments".

## Plan

Reproduce hidden cursor and partial page scrolling in long selection lists, compare native list navigation, correct row visibility and verify targeted cases.

## Verify Steps

Exercise long Calc lists with repeated page keys and manual scrolling at both ends, focus and selection, related dropdown browser and Calc unit tests, build and scoped static checks.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2027-01-01T10:19:38.789Z — VERIFY — ok

By: CODER

Note: Passed 9 focused Chrome cases and 2 expanded long list checks, 10 Calc tests, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2027-01-01T10:19:38.117Z, excerpt_hash=sha256:ca943ce5d4ea553c98ca15b56db371eb2276549f4bd8a525f1a2ed18b9d7df21

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202701011017-ZKRSR5/blueprint/resolved-snapshot.json
- old_digest: 7bb76128709a71fc579eb693993e0c44dc576488b583d0056f3dd87811a69d58
- current_digest: 7bb76128709a71fc579eb693993e0c44dc576488b583d0056f3dd87811a69d58
- route_changed: no
- safe_command: agentplane blueprint snapshot 202701011017-ZKRSR5

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202701011017-ZKRSR5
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

Compared pinned vcl/source/treelist/svimpbox.cxx SvImpLBox::KeyInput, MakeVisible, FillView, IsEntryInView and KeyDown/KeyUp. No desktop execution.
Command: cp .agentplane/tmp/playwright.local.config.ts apps/office/playwright.ZKRSR5.config.ts
Command: node_modules/.bin/playwright test --config apps/office/playwright.ZKRSR5.config.ts --project calc --workers=1 --timeout=45000 calc/validation-button.spec.ts -g "long validity dropdown"
Result: failed before fix. ArrowDown after independent scrolling showed offset 221 and repeated PageDown produced 179 instead of 200 for ten rows at 20 pixels.
Command: cd apps/office && ../../node_modules/.bin/vite build
Command: node_modules/.bin/playwright test --config apps/office/playwright.ZKRSR5.config.ts --project calc --workers=1 --timeout=45000 calc/validation-button.spec.ts calc/cell-selection.spec.ts -g "dropdown|horizontal list arrows|data selection list"
Command: cd apps/office && npm run test:calc -- calc-validation.test.tsx validation-list-search.test.ts calc-validation-input.test.tsx --maxWorkers=1 --testTimeout=120000
Command: node_modules/.bin/playwright test --config apps/office/playwright.ZKRSR5.config.ts --project calc --workers=1 --timeout=45000 calc/validation-button.spec.ts -g "long validity dropdown"
Command: git diff --check && node_modules/.bin/eslint apps/office/src/sc/browser/presentation/ScValidationOverlay.tsx apps/office/e2e/calc/validation-button.spec.ts && node_modules/.bin/prettier --check apps/office/src/sc/browser/presentation/ScValidationOverlay.tsx apps/office/e2e/calc/validation-button.spec.ts
Command: node -e 'const ts=require("typescript"), path=require("path"), cf=ts.readConfigFile("apps/office/tsconfig.json",ts.sys.readFile), config=ts.parseJsonConfigFileContent(cf.config,ts.sys,path.resolve("apps/office")), names=process.argv.slice(1).map(f=>path.resolve(f)), prog=ts.createProgram([...names,"apps/office/src/test/setup.ts",...config.fileNames.filter(x=>x.endsWith(".d.ts"))],{...config.options,types:[...config.options.types,"node"],noEmit:true}); for(const n of names){const f=prog.getSourceFile(n);for(const d of [...prog.getSyntacticDiagnostics(f),...prog.getSemanticDiagnostics(f)]){console.log(n,d.code,ts.flattenDiagnosticMessageText(d.messageText," "));process.exitCode=1}}' apps/office/src/sc/browser/presentation/ScValidationOverlay.tsx apps/office/e2e/calc/validation-button.spec.ts
Result: pass. Evidence: 9 targeted browser cases including sheet focus, pointer travel, horizontal directions and selection, plus both long-list tests with additional upward page and first-row checks. 10 Calc tests and scoped static checks passed. Removed temporary config.

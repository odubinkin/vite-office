---
id: "202701010922-6JFM95"
title: "Preserve Writer floating table headings through oversized layout"
result_summary: "Preserve Writer split fly headings across oversized layout"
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
  updated_at: "2027-01-01T09:22:51.066Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2027-01-01T09:26:08.759Z"
  updated_by: "CODER"
  note: "Passed 49 focused Writer tests and 6 Chrome table split cases, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2027-01-01T09:26:09.293Z"
  updated_by: "EVALUATOR"
  note: "Preserve Writer split fly headings across oversized layout"
  evaluated_sha: "6ea9b609c03775deda3abca16166f96c07a36315"
  blueprint_digest: "9ad01e4e5bade98270c0b2b1623764973437e0678f9b5f64c06920c49ab25097"
  evidence_refs:
    - ".agentplane/tasks/202701010922-6JFM95/README.md"
    - ".agentplane/tasks/202701010922-6JFM95/quality/20270101-092609293-recovery-context/quality-report.json"
    - ".agentplane/tasks/202701010922-6JFM95/quality/20270101-092609293-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202701010922-6JFM95/quality/20270101-092609293-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202701010922-6JFM95/blueprint/resolved-snapshot.json"
    - "6ea9b609c03775deda3abca16166f96c07a36315"
  findings:
    - "Passed 49 focused Writer tests and 6 Chrome table split cases, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
commit:
  hash: "6ea9b609c03775deda3abca16166f96c07a36315"
  message: "🐛 6JFM95 code: Preserve Writer split fly headings across oversized layout"
comments:
  -
    author: "CODER"
    body: "Start: Reproduce oversized floating heading loss, preserve authored repetition in split fly layout, verify reflow and ordinary fallback against pinned Writer."
  -
    author: "CODER"
    body: "Verified: Passed 49 focused Writer tests and 6 Chrome table split cases, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
events:
  -
    type: "status"
    at: "2027-01-01T09:22:51.431Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Reproduce oversized floating heading loss, preserve authored repetition in split fly layout, verify reflow and ordinary fallback against pinned Writer."
  -
    type: "verify"
    at: "2027-01-01T09:26:08.759Z"
    author: "CODER"
    state: "ok"
    note: "Passed 49 focused Writer tests and 6 Chrome table split cases, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
  -
    type: "status"
    at: "2027-01-01T09:27:14.863Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: Passed 49 focused Writer tests and 6 Chrome table split cases, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
doc_version: 3
doc_updated_at: "2027-01-01T09:27:14.864Z"
doc_updated_by: "CODER"
description: "Match SwTabFrame handling of split fly headings that do not fit. Verify original heading ownership, no repeated overflow and recovery after reflow while ordinary table fallback is unchanged."
sections:
  Summary: |-
    Preserve Writer floating table headings through oversized layout

    Match SwTabFrame handling of split fly headings that do not fit. Verify original heading ownership, no repeated overflow and recovery after reflow while ordinary table fallback is unchanged.
  Scope: |-
    - In scope: Match SwTabFrame handling of split fly headings that do not fit. Verify original heading ownership, no repeated overflow and recovery after reflow while ordinary table fallback is unchanged.
    - Out of scope: unrelated refactors not required for "Preserve Writer floating table headings through oversized layout".
  Plan: "Reproduce oversized floating heading loss, preserve authored repetition in split fly layout, verify reflow and ordinary fallback against pinned Writer."
  Verify Steps: "Run focused native headline and table split tests including oversized and recovered layout, Chrome floating table cases, build, scoped TypeScript, lint and diff checks."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2027-01-01T09:26:08.759Z — VERIFY — ok

    By: CODER

    Note: Passed 49 focused Writer tests and 6 Chrome table split cases, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2027-01-01T09:26:08.087Z, excerpt_hash=sha256:2c5685ca264a9b41cf6757b24ce7ac1465d990c08e3df1efa22e7588c567a6c1

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202701010922-6JFM95/blueprint/resolved-snapshot.json
    - old_digest: 9ad01e4e5bade98270c0b2b1623764973437e0678f9b5f64c06920c49ab25097
    - current_digest: 9ad01e4e5bade98270c0b2b1623764973437e0678f9b5f64c06920c49ab25097
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202701010922-6JFM95

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202701010922-6JFM95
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
    Compared pinned sw/source/core/layout/tabfrm.cxx SwTabFrame::Split oversized headline exception for split flys without desktop execution.
    Command: cp .agentplane/tmp/playwright.local.config.ts apps/office/playwright.6JFM95.config.ts
    Command: cd apps/office && npm run test:writer -- native-table-layout-split.test.ts native-table-headlines.test.ts newfrm.test.ts --maxWorkers=1 --testTimeout=120000
    Command: node_modules/.bin/playwright test --config apps/office/playwright.6JFM95.config.ts --project writer --workers=1 --timeout=90000 writer-native-table-layout-split.spec.ts -g "oversized floating"
    Result: fail before fix. Evidence: authored count became zero and original th was missing in the pre-fix build. Rechecked markup directly after a role lookup proved ambiguous in a single-cell fragment.
    Command: cd apps/office && ../../node_modules/.bin/vite build
    Command: cd apps/office && npm run test:writer -- native-table-layout-split.test.ts native-table-headlines.test.ts newfrm.test.ts --maxWorkers=1 --testTimeout=120000
    Command: node_modules/.bin/playwright test --config apps/office/playwright.6JFM95.config.ts --project writer --workers=1 --timeout=90000 writer-native-table-layout-split.spec.ts
    Command: git diff --check && node_modules/.bin/eslint apps/office/src/sw/source/core/layout/newfrm.ts apps/office/src/sw/source/core/layout/native-table-layout-split.test.ts apps/office/e2e/writer-native-table-layout-split.spec.ts && node_modules/.bin/prettier --check apps/office/src/sw/source/core/layout/newfrm.ts apps/office/src/sw/source/core/layout/native-table-layout-split.test.ts apps/office/e2e/writer-native-table-layout-split.spec.ts
    Command: node -e 'const ts=require("typescript"), path=require("path"), cf=ts.readConfigFile("apps/office/tsconfig.json",ts.sys.readFile), config=ts.parseJsonConfigFileContent(cf.config,ts.sys,path.resolve("apps/office")), names=process.argv.slice(1).map(f=>path.resolve(f)), prog=ts.createProgram([...names,"apps/office/src/test/setup.ts",...config.fileNames.filter(x=>x.endsWith(".d.ts"))],{...config.options,types:[...config.options.types,"node"],noEmit:true}); for(const n of names){const f=prog.getSourceFile(n);for(const d of [...prog.getSyntacticDiagnostics(f),...prog.getSemanticDiagnostics(f)]){console.log(n,d.code,ts.flattenDiagnosticMessageText(d.messageText," "));process.exitCode=1}}' apps/office/src/sw/source/core/layout/newfrm.ts apps/office/src/sw/source/core/layout/native-table-layout-split.test.ts apps/office/e2e/writer-native-table-layout-split.spec.ts
    Result: pass. Evidence: 49 tests including reflow recovery, 6 Chrome cases covering original th, no repeated oversized copies, split and undo. Temporary Chrome config removed.
id_source: "generated"
---
## Summary

Preserve Writer floating table headings through oversized layout

Match SwTabFrame handling of split fly headings that do not fit. Verify original heading ownership, no repeated overflow and recovery after reflow while ordinary table fallback is unchanged.

## Scope

- In scope: Match SwTabFrame handling of split fly headings that do not fit. Verify original heading ownership, no repeated overflow and recovery after reflow while ordinary table fallback is unchanged.
- Out of scope: unrelated refactors not required for "Preserve Writer floating table headings through oversized layout".

## Plan

Reproduce oversized floating heading loss, preserve authored repetition in split fly layout, verify reflow and ordinary fallback against pinned Writer.

## Verify Steps

Run focused native headline and table split tests including oversized and recovered layout, Chrome floating table cases, build, scoped TypeScript, lint and diff checks.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2027-01-01T09:26:08.759Z — VERIFY — ok

By: CODER

Note: Passed 49 focused Writer tests and 6 Chrome table split cases, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2027-01-01T09:26:08.087Z, excerpt_hash=sha256:2c5685ca264a9b41cf6757b24ce7ac1465d990c08e3df1efa22e7588c567a6c1

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202701010922-6JFM95/blueprint/resolved-snapshot.json
- old_digest: 9ad01e4e5bade98270c0b2b1623764973437e0678f9b5f64c06920c49ab25097
- current_digest: 9ad01e4e5bade98270c0b2b1623764973437e0678f9b5f64c06920c49ab25097
- route_changed: no
- safe_command: agentplane blueprint snapshot 202701010922-6JFM95

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202701010922-6JFM95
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

Compared pinned sw/source/core/layout/tabfrm.cxx SwTabFrame::Split oversized headline exception for split flys without desktop execution.
Command: cp .agentplane/tmp/playwright.local.config.ts apps/office/playwright.6JFM95.config.ts
Command: cd apps/office && npm run test:writer -- native-table-layout-split.test.ts native-table-headlines.test.ts newfrm.test.ts --maxWorkers=1 --testTimeout=120000
Command: node_modules/.bin/playwright test --config apps/office/playwright.6JFM95.config.ts --project writer --workers=1 --timeout=90000 writer-native-table-layout-split.spec.ts -g "oversized floating"
Result: fail before fix. Evidence: authored count became zero and original th was missing in the pre-fix build. Rechecked markup directly after a role lookup proved ambiguous in a single-cell fragment.
Command: cd apps/office && ../../node_modules/.bin/vite build
Command: cd apps/office && npm run test:writer -- native-table-layout-split.test.ts native-table-headlines.test.ts newfrm.test.ts --maxWorkers=1 --testTimeout=120000
Command: node_modules/.bin/playwright test --config apps/office/playwright.6JFM95.config.ts --project writer --workers=1 --timeout=90000 writer-native-table-layout-split.spec.ts
Command: git diff --check && node_modules/.bin/eslint apps/office/src/sw/source/core/layout/newfrm.ts apps/office/src/sw/source/core/layout/native-table-layout-split.test.ts apps/office/e2e/writer-native-table-layout-split.spec.ts && node_modules/.bin/prettier --check apps/office/src/sw/source/core/layout/newfrm.ts apps/office/src/sw/source/core/layout/native-table-layout-split.test.ts apps/office/e2e/writer-native-table-layout-split.spec.ts
Command: node -e 'const ts=require("typescript"), path=require("path"), cf=ts.readConfigFile("apps/office/tsconfig.json",ts.sys.readFile), config=ts.parseJsonConfigFileContent(cf.config,ts.sys,path.resolve("apps/office")), names=process.argv.slice(1).map(f=>path.resolve(f)), prog=ts.createProgram([...names,"apps/office/src/test/setup.ts",...config.fileNames.filter(x=>x.endsWith(".d.ts"))],{...config.options,types:[...config.options.types,"node"],noEmit:true}); for(const n of names){const f=prog.getSourceFile(n);for(const d of [...prog.getSyntacticDiagnostics(f),...prog.getSemanticDiagnostics(f)]){console.log(n,d.code,ts.flattenDiagnosticMessageText(d.messageText," "));process.exitCode=1}}' apps/office/src/sw/source/core/layout/newfrm.ts apps/office/src/sw/source/core/layout/native-table-layout-split.test.ts apps/office/e2e/writer-native-table-layout-split.spec.ts
Result: pass. Evidence: 49 tests including reflow recovery, 6 Chrome cases covering original th, no repeated oversized copies, split and undo. Temporary Chrome config removed.

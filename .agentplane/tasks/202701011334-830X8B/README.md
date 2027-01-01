---
id: "202701011334-830X8B"
title: "Audit Writer rectangular formula range endpoints"
result_summary: "retain diagonal Writer formula range endpoints"
status: "DONE"
priority: "med"
owner: "CODER"
revision: 10
origin:
  system: "manual"
depends_on: []
tags:
  - "code"
verify: []
plan_approval:
  state: "approved"
  updated_at: "2027-01-01T13:34:35.715Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2027-01-01T13:36:59.649Z"
  updated_by: "CODER"
  note: "Passed 14 targeted Writer unit tests and 19 Chrome cases, Vite, scoped TypeScript, ESLint, Prettier and diff checks."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2027-01-01T13:37:00.235Z"
  updated_by: "EVALUATOR"
  note: "retain diagonal Writer formula range endpoints"
  evaluated_sha: "ad8785f8c0268c51add920c71247b842cda63bd6"
  blueprint_digest: "66a4675b2bd31e15853e1b09cc72260fcb662ec9a47c970c2a7c1259e09dfe71"
  evidence_refs:
    - ".agentplane/tasks/202701011334-830X8B/README.md"
    - ".agentplane/tasks/202701011334-830X8B/quality/20270101-133700235-recovery-context/quality-report.json"
    - ".agentplane/tasks/202701011334-830X8B/quality/20270101-133700235-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202701011334-830X8B/quality/20270101-133700235-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202701011334-830X8B/blueprint/resolved-snapshot.json"
    - "ad8785f8c0268c51add920c71247b842cda63bd6"
  findings:
    - "Passed 14 targeted Writer unit tests and 19 Chrome cases, Vite, scoped TypeScript, ESLint, Prettier and diff checks."
commit:
  hash: "ad8785f8c0268c51add920c71247b842cda63bd6"
  message: "🐛 830X8B code: retain diagonal Writer formula range endpoints"
comments:
  -
    author: "CODER"
    body: "Start: Verify the cursor endpoints used by native and browser formula input, exercise four drag directions and fix demonstrated discrepancies."
  -
    author: "CODER"
    body: "Verified: Passed 14 targeted Writer unit tests and 19 Chrome cases, Vite, scoped TypeScript, ESLint, Prettier and diff checks."
events:
  -
    type: "status"
    at: "2027-01-01T13:34:36.090Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Verify the cursor endpoints used by native and browser formula input, exercise four drag directions and fix demonstrated discrepancies."
  -
    type: "verify"
    at: "2027-01-01T13:36:59.649Z"
    author: "CODER"
    state: "ok"
    note: "Passed 14 targeted Writer unit tests and 19 Chrome cases, Vite, scoped TypeScript, ESLint, Prettier and diff checks."
  -
    type: "status"
    at: "2027-01-01T13:37:52.132Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: Passed 14 targeted Writer unit tests and 19 Chrome cases, Vite, scoped TypeScript, ESLint, Prettier and diff checks."
doc_version: 3
doc_updated_at: "2027-01-01T13:37:52.133Z"
doc_updated_by: "CODER"
description: "Compare mounted reverse and diagonal table selections with native GetBoxNms and verify calculation and selection direction. Correct proven discrepancies."
sections:
  Summary: |-
    Audit Writer rectangular formula range endpoints

    Compare mounted reverse and diagonal table selections with native GetBoxNms and verify calculation and selection direction. Correct proven discrepancies.
  Scope: "Existing Writer table formula addresses, cursor endpoints and calculation for diagonal and reverse drags."
  Plan: "Verify the cursor endpoints used by native and browser formula input, exercise four drag directions and fix demonstrated discrepancies."
  Verify Steps: "Compare pinned GetBoxNms and table cursor behavior. Focused Chrome and Vitest, build, scoped TypeScript, lint, format and diff checks."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2027-01-01T13:36:59.649Z — VERIFY — ok

    By: CODER

    Note: Passed 14 targeted Writer unit tests and 19 Chrome cases, Vite, scoped TypeScript, ESLint, Prettier and diff checks.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2027-01-01T13:36:58.947Z, excerpt_hash=sha256:07c03d6c0d8d38afe3e28433895e7fee716cf7bba0af66c9c96e1a8a316a0e8a

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202701011334-830X8B/blueprint/resolved-snapshot.json
    - old_digest: 66a4675b2bd31e15853e1b09cc72260fcb662ec9a47c970c2a7c1259e09dfe71
    - current_digest: 66a4675b2bd31e15853e1b09cc72260fcb662ec9a47c970c2a7c1259e09dfe71
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202701011334-830X8B

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202701011334-830X8B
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
    Scope: Pinned sw/source/core/crsr/trvltbl.cxx GetBoxNms uses table cursor Start and End, not the bounds of the sorted box array. Compared with mounted Writer in Chrome. No desktop executable comparison.
    Command: cp .agentplane/tmp/playwright.local.config.ts apps/office/playwright.830X8B.config.ts
    Command: node_modules/.bin/playwright test --config apps/office/playwright.830X8B.config.ts --project writer --workers=1 --timeout=35000 writer-table-navigation.spec.ts writer-table-travel.spec.ts -g "diagonal formula"
    Result: fail before changes. Evidence: B1 to A2 and A2 to B1 showed A1:B2 instead of B1:A2. Other diagonal passed.
    Command: cd apps/office && ../../node_modules/.bin/vite build
    Command: git diff --check && node_modules/.bin/eslint apps/office/src/sw/source/uibase/ribbar/inputwin.ts apps/office/e2e/writer-table-navigation.spec.ts && node_modules/.bin/prettier --check apps/office/src/sw/source/uibase/ribbar/inputwin.ts apps/office/e2e/writer-table-navigation.spec.ts
    Command: node -e 'const ts=require("typescript"), path=require("path"), cf=ts.readConfigFile("apps/office/tsconfig.json",ts.sys.readFile), config=ts.parseJsonConfigFileContent(cf.config,ts.sys,path.resolve("apps/office")), names=process.argv.slice(1).map(f=>path.resolve(f)), prog=ts.createProgram([...names,"apps/office/src/test/setup.ts",...config.fileNames.filter(x=>x.endsWith(".d.ts"))],{...config.options,types:[...config.options.types,"node"],noEmit:true}); for(const n of names){const f=prog.getSourceFile(n);for(const d of [...prog.getSyntacticDiagnostics(f),...prog.getSemanticDiagnostics(f)]){console.log(n,d.code,ts.flattenDiagnosticMessageText(d.messageText," "));process.exitCode=1}}' apps/office/src/sw/source/uibase/ribbar/inputwin.ts apps/office/e2e/writer-table-navigation.spec.ts
    Command: cd apps/office && npm run test:writer -- WriterFormulaToolbar.test.tsx WriterAutoSum.test.tsx native-table-cursor-stack.test.ts --maxWorkers=1 --testTimeout=120000
    Command: node_modules/.bin/playwright test --config apps/office/playwright.830X8B.config.ts --project writer --workers=1 --timeout=35000 writer-table-navigation.spec.ts writer-table-travel.spec.ts writer-viewport.spec.ts -g "diagonal formula|formula across|formula ignores|formula range pick|formula drag pick|same formula operand|follow heading formula|formula toolbar dismisses|late formula cell|formula reference visible"
    Result: pass. Evidence: Vite build, scoped TypeScript, lint, format and diff checks clean. 14 unit and 19 browser cases passed. Both directions on each diagonal produce native cursor addresses, keep focus and evaluate the entire rectangle to 15.
id_source: "generated"
---
## Summary

Audit Writer rectangular formula range endpoints

Compare mounted reverse and diagonal table selections with native GetBoxNms and verify calculation and selection direction. Correct proven discrepancies.

## Scope

Existing Writer table formula addresses, cursor endpoints and calculation for diagonal and reverse drags.

## Plan

Verify the cursor endpoints used by native and browser formula input, exercise four drag directions and fix demonstrated discrepancies.

## Verify Steps

Compare pinned GetBoxNms and table cursor behavior. Focused Chrome and Vitest, build, scoped TypeScript, lint, format and diff checks.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2027-01-01T13:36:59.649Z — VERIFY — ok

By: CODER

Note: Passed 14 targeted Writer unit tests and 19 Chrome cases, Vite, scoped TypeScript, ESLint, Prettier and diff checks.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2027-01-01T13:36:58.947Z, excerpt_hash=sha256:07c03d6c0d8d38afe3e28433895e7fee716cf7bba0af66c9c96e1a8a316a0e8a

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202701011334-830X8B/blueprint/resolved-snapshot.json
- old_digest: 66a4675b2bd31e15853e1b09cc72260fcb662ec9a47c970c2a7c1259e09dfe71
- current_digest: 66a4675b2bd31e15853e1b09cc72260fcb662ec9a47c970c2a7c1259e09dfe71
- route_changed: no
- safe_command: agentplane blueprint snapshot 202701011334-830X8B

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202701011334-830X8B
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

Scope: Pinned sw/source/core/crsr/trvltbl.cxx GetBoxNms uses table cursor Start and End, not the bounds of the sorted box array. Compared with mounted Writer in Chrome. No desktop executable comparison.
Command: cp .agentplane/tmp/playwright.local.config.ts apps/office/playwright.830X8B.config.ts
Command: node_modules/.bin/playwright test --config apps/office/playwright.830X8B.config.ts --project writer --workers=1 --timeout=35000 writer-table-navigation.spec.ts writer-table-travel.spec.ts -g "diagonal formula"
Result: fail before changes. Evidence: B1 to A2 and A2 to B1 showed A1:B2 instead of B1:A2. Other diagonal passed.
Command: cd apps/office && ../../node_modules/.bin/vite build
Command: git diff --check && node_modules/.bin/eslint apps/office/src/sw/source/uibase/ribbar/inputwin.ts apps/office/e2e/writer-table-navigation.spec.ts && node_modules/.bin/prettier --check apps/office/src/sw/source/uibase/ribbar/inputwin.ts apps/office/e2e/writer-table-navigation.spec.ts
Command: node -e 'const ts=require("typescript"), path=require("path"), cf=ts.readConfigFile("apps/office/tsconfig.json",ts.sys.readFile), config=ts.parseJsonConfigFileContent(cf.config,ts.sys,path.resolve("apps/office")), names=process.argv.slice(1).map(f=>path.resolve(f)), prog=ts.createProgram([...names,"apps/office/src/test/setup.ts",...config.fileNames.filter(x=>x.endsWith(".d.ts"))],{...config.options,types:[...config.options.types,"node"],noEmit:true}); for(const n of names){const f=prog.getSourceFile(n);for(const d of [...prog.getSyntacticDiagnostics(f),...prog.getSemanticDiagnostics(f)]){console.log(n,d.code,ts.flattenDiagnosticMessageText(d.messageText," "));process.exitCode=1}}' apps/office/src/sw/source/uibase/ribbar/inputwin.ts apps/office/e2e/writer-table-navigation.spec.ts
Command: cd apps/office && npm run test:writer -- WriterFormulaToolbar.test.tsx WriterAutoSum.test.tsx native-table-cursor-stack.test.ts --maxWorkers=1 --testTimeout=120000
Command: node_modules/.bin/playwright test --config apps/office/playwright.830X8B.config.ts --project writer --workers=1 --timeout=35000 writer-table-navigation.spec.ts writer-table-travel.spec.ts writer-viewport.spec.ts -g "diagonal formula|formula across|formula ignores|formula range pick|formula drag pick|same formula operand|follow heading formula|formula toolbar dismisses|late formula cell|formula reference visible"
Result: pass. Evidence: Vite build, scoped TypeScript, lint, format and diff checks clean. 14 unit and 19 browser cases passed. Both directions on each diagonal produce native cursor addresses, keep focus and evaluate the entire rectangle to 15.

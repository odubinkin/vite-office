---
id: "202701010909-4M08A5"
title: "Match Writer keyboard row shrink tolerance"
result_summary: "Match Writer keyboard row shrink tolerance to tblrwcl"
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
  updated_at: "2027-01-01T09:09:27.558Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2027-01-01T09:10:22.418Z"
  updated_by: "CODER"
  note: "Passed 19 focused Writer tests and 2 Chrome sizing scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2027-01-01T09:10:22.957Z"
  updated_by: "EVALUATOR"
  note: "Match Writer keyboard row shrink tolerance to tblrwcl"
  evaluated_sha: "6087639cdfca3c6dceaa30757cd299b8ec21d8c7"
  blueprint_digest: "1170bbe1168bee3613d3497be32c79cd07badbd7079ad0b480b18c77b66b2040"
  evidence_refs:
    - ".agentplane/tasks/202701010909-4M08A5/README.md"
    - ".agentplane/tasks/202701010909-4M08A5/quality/20270101-091022957-recovery-context/quality-report.json"
    - ".agentplane/tasks/202701010909-4M08A5/quality/20270101-091022957-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202701010909-4M08A5/quality/20270101-091022957-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202701010909-4M08A5/blueprint/resolved-snapshot.json"
    - "6087639cdfca3c6dceaa30757cd299b8ec21d8c7"
  findings:
    - "Passed 19 focused Writer tests and 2 Chrome sizing scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
commit:
  hash: "6087639cdfca3c6dceaa30757cd299b8ec21d8c7"
  message: "🐛 4M08A5 code: Match Writer keyboard row shrink tolerance to tblrwcl"
comments:
  -
    author: "CODER"
    body: "Start: Align keyboard row shrink tolerance with tblrwcl.cxx, preserve pointer behavior and verify the threshold with focused tests."
  -
    author: "CODER"
    body: "Verified: Passed 19 focused Writer tests and 2 Chrome sizing scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
events:
  -
    type: "status"
    at: "2027-01-01T09:09:27.920Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Align keyboard row shrink tolerance with tblrwcl.cxx, preserve pointer behavior and verify the threshold with focused tests."
  -
    type: "verify"
    at: "2027-01-01T09:10:22.418Z"
    author: "CODER"
    state: "ok"
    note: "Passed 19 focused Writer tests and 2 Chrome sizing scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
  -
    type: "status"
    at: "2027-01-01T09:11:14.236Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: Passed 19 focused Writer tests and 2 Chrome sizing scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
doc_version: 3
doc_updated_at: "2027-01-01T09:11:14.236Z"
doc_updated_by: "CODER"
description: "Use the native keyboard row height threshold and check history at the limit without changing pointer tolerance."
sections:
  Summary: |-
    Match Writer keyboard row shrink tolerance

    Use the native keyboard row height threshold and check history at the limit without changing pointer tolerance.
  Scope: |-
    - In scope: Use the native keyboard row height threshold and check history at the limit without changing pointer tolerance.
    - Out of scope: unrelated refactors not required for "Match Writer keyboard row shrink tolerance".
  Plan: "Align keyboard row shrink tolerance with tblrwcl.cxx, preserve pointer behavior and verify the threshold with focused tests."
  Verify Steps: "Check keyboard resize at 10 and 11 twips below content, undo history, focused Chrome sizing tests, build and changed file checks."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2027-01-01T09:10:22.418Z — VERIFY — ok

    By: CODER

    Note: Passed 19 focused Writer tests and 2 Chrome sizing scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2027-01-01T09:10:21.751Z, excerpt_hash=sha256:477f96a6e8947bc85c9be12b68efeaa57baf3db808064b93b6d9c19d52ed9177

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202701010909-4M08A5/blueprint/resolved-snapshot.json
    - old_digest: 1170bbe1168bee3613d3497be32c79cd07badbd7079ad0b480b18c77b66b2040
    - current_digest: 1170bbe1168bee3613d3497be32c79cd07badbd7079ad0b480b18c77b66b2040
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202701010909-4M08A5

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202701010909-4M08A5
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
    Compared pinned sw/source/core/doc/tblrwcl.cxx lcl_SetSelLineHeight and docnode/ndtbl.cxx pointer tolerance without desktop execution.
    Command: cp .agentplane/tmp/playwright.local.config.ts apps/office/playwright.4M08A5.config.ts
    Command: cd apps/office && npm run test:writer -- native-table-pointer.test.ts --maxWorkers=1 --testTimeout=120000
    Result: fail before fix. Evidence: rejected step changed the height at 11 twips below content.
    Command: cd apps/office && ../../node_modules/.bin/vite build
    Command: cd apps/office && npm run test:writer -- native-table-pointer.test.ts --maxWorkers=1 --testTimeout=120000
    Command: node_modules/.bin/playwright test --config apps/office/playwright.4M08A5.config.ts --project writer --workers=1 --timeout=90000 writer-table-navigation.spec.ts -g "keyboard resizing"
    Command: git diff --check && node_modules/.bin/eslint apps/office/src/sw/source/core/frmedt/fetab.ts apps/office/src/sw/source/uibase/docvw/native-table-pointer.test.ts && node_modules/.bin/prettier --check apps/office/src/sw/source/core/frmedt/fetab.ts apps/office/src/sw/source/uibase/docvw/native-table-pointer.test.ts
    Command: node -e 'const ts=require("typescript"), path=require("path"), cf=ts.readConfigFile("apps/office/tsconfig.json",ts.sys.readFile), config=ts.parseJsonConfigFileContent(cf.config,ts.sys,path.resolve("apps/office")), names=process.argv.slice(1).map(f=>path.resolve(f)), prog=ts.createProgram([...names,"apps/office/src/test/setup.ts",...config.fileNames.filter(x=>x.endsWith(".d.ts"))],{...config.options,types:[...config.options.types,"node"],noEmit:true}); for(const n of names){const f=prog.getSourceFile(n);for(const d of [...prog.getSyntacticDiagnostics(f),...prog.getSemanticDiagnostics(f)]){console.log(n,d.code,ts.flattenDiagnosticMessageText(d.messageText," "));process.exitCode=1}}' apps/office/src/sw/source/core/frmedt/fetab.ts apps/office/src/sw/source/uibase/docvw/native-table-pointer.test.ts
    Result: pass. Evidence: 19 tests including unchanged history at 11 twips and successful undo at 10, 2 Chrome sizing scenarios. Temporary Chrome config removed.
id_source: "generated"
---
## Summary

Match Writer keyboard row shrink tolerance

Use the native keyboard row height threshold and check history at the limit without changing pointer tolerance.

## Scope

- In scope: Use the native keyboard row height threshold and check history at the limit without changing pointer tolerance.
- Out of scope: unrelated refactors not required for "Match Writer keyboard row shrink tolerance".

## Plan

Align keyboard row shrink tolerance with tblrwcl.cxx, preserve pointer behavior and verify the threshold with focused tests.

## Verify Steps

Check keyboard resize at 10 and 11 twips below content, undo history, focused Chrome sizing tests, build and changed file checks.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2027-01-01T09:10:22.418Z — VERIFY — ok

By: CODER

Note: Passed 19 focused Writer tests and 2 Chrome sizing scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2027-01-01T09:10:21.751Z, excerpt_hash=sha256:477f96a6e8947bc85c9be12b68efeaa57baf3db808064b93b6d9c19d52ed9177

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202701010909-4M08A5/blueprint/resolved-snapshot.json
- old_digest: 1170bbe1168bee3613d3497be32c79cd07badbd7079ad0b480b18c77b66b2040
- current_digest: 1170bbe1168bee3613d3497be32c79cd07badbd7079ad0b480b18c77b66b2040
- route_changed: no
- safe_command: agentplane blueprint snapshot 202701010909-4M08A5

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202701010909-4M08A5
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

Compared pinned sw/source/core/doc/tblrwcl.cxx lcl_SetSelLineHeight and docnode/ndtbl.cxx pointer tolerance without desktop execution.
Command: cp .agentplane/tmp/playwright.local.config.ts apps/office/playwright.4M08A5.config.ts
Command: cd apps/office && npm run test:writer -- native-table-pointer.test.ts --maxWorkers=1 --testTimeout=120000
Result: fail before fix. Evidence: rejected step changed the height at 11 twips below content.
Command: cd apps/office && ../../node_modules/.bin/vite build
Command: cd apps/office && npm run test:writer -- native-table-pointer.test.ts --maxWorkers=1 --testTimeout=120000
Command: node_modules/.bin/playwright test --config apps/office/playwright.4M08A5.config.ts --project writer --workers=1 --timeout=90000 writer-table-navigation.spec.ts -g "keyboard resizing"
Command: git diff --check && node_modules/.bin/eslint apps/office/src/sw/source/core/frmedt/fetab.ts apps/office/src/sw/source/uibase/docvw/native-table-pointer.test.ts && node_modules/.bin/prettier --check apps/office/src/sw/source/core/frmedt/fetab.ts apps/office/src/sw/source/uibase/docvw/native-table-pointer.test.ts
Command: node -e 'const ts=require("typescript"), path=require("path"), cf=ts.readConfigFile("apps/office/tsconfig.json",ts.sys.readFile), config=ts.parseJsonConfigFileContent(cf.config,ts.sys,path.resolve("apps/office")), names=process.argv.slice(1).map(f=>path.resolve(f)), prog=ts.createProgram([...names,"apps/office/src/test/setup.ts",...config.fileNames.filter(x=>x.endsWith(".d.ts"))],{...config.options,types:[...config.options.types,"node"],noEmit:true}); for(const n of names){const f=prog.getSourceFile(n);for(const d of [...prog.getSyntacticDiagnostics(f),...prog.getSemanticDiagnostics(f)]){console.log(n,d.code,ts.flattenDiagnosticMessageText(d.messageText," "));process.exitCode=1}}' apps/office/src/sw/source/core/frmedt/fetab.ts apps/office/src/sw/source/uibase/docvw/native-table-pointer.test.ts
Result: pass. Evidence: 19 tests including unchanged history at 11 twips and successful undo at 10, 2 Chrome sizing scenarios. Temporary Chrome config removed.

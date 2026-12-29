---
id: "202612291709-CYQDCE"
title: "Align Writer arrow travel across mixed table and cell writing modes"
result_summary: "Align Writer arrow travel between vertical tables with mixed text directions"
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
  updated_at: "2026-12-29T17:09:50.205Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-12-29T17:14:47.642Z"
  updated_by: "CODER"
  note: "Passed 52 targeted Writer tests, 16 Chrome scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-12-29T17:14:48.185Z"
  updated_by: "EVALUATOR"
  note: "Align Writer arrow travel between vertical tables with mixed text directions"
  evaluated_sha: "5613d29f279d19c8fdcde438b55aa7420f12d58c"
  blueprint_digest: "32cdc6e6e1adbb2c2bb7e4c636e038ab6cbfca47317051272659fa03dfdc9012"
  evidence_refs:
    - ".agentplane/tasks/202612291709-CYQDCE/README.md"
    - ".agentplane/tasks/202612291709-CYQDCE/quality/20261229-171448185-recovery-context/quality-report.json"
    - ".agentplane/tasks/202612291709-CYQDCE/quality/20261229-171448185-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202612291709-CYQDCE/quality/20261229-171448185-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202612291709-CYQDCE/blueprint/resolved-snapshot.json"
    - "5613d29f279d19c8fdcde438b55aa7420f12d58c"
  findings:
    - "Passed 52 targeted Writer tests, 16 Chrome scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check."
commit:
  hash: "5613d29f279d19c8fdcde438b55aa7420f12d58c"
  message: "🐛 CYQDCE code: Align Writer arrow travel between vertical tables with mixed text directions"
comments:
  -
    author: "CODER"
    body: "Start: Reproduce and correct Writer navigation across mixed table and cell directions."
  -
    author: "CODER"
    body: "Verified: Passed 52 targeted Writer tests, 16 Chrome scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check."
events:
  -
    type: "status"
    at: "2026-12-29T17:09:50.573Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Reproduce and correct Writer navigation across mixed table and cell directions."
  -
    type: "verify"
    at: "2026-12-29T17:14:47.642Z"
    author: "CODER"
    state: "ok"
    note: "Passed 52 targeted Writer tests, 16 Chrome scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check."
  -
    type: "status"
    at: "2026-12-29T17:15:44.852Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: Passed 52 targeted Writer tests, 16 Chrome scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check."
doc_version: 3
doc_updated_at: "2026-12-29T17:15:44.853Z"
doc_updated_by: "CODER"
description: "Check existing arrow paths across tables and cells with different writing directions against LibreOffice, correct discrepancies and cover them in focused tests."
sections:
  Summary: |-
    Align Writer arrow travel across mixed table and cell writing modes

    Check existing arrow paths across tables and cells with different writing directions against LibreOffice, correct discrepancies and cover them in focused tests.
  Scope: |-
    - In scope: Check existing arrow paths across tables and cells with different writing directions against LibreOffice, correct discrepancies and cover them in focused tests.
    - Out of scope: unrelated refactors not required for "Align Writer arrow travel across mixed table and cell writing modes".
  Plan: "Compare Writer travel in mixed writing modes against pinned upstream, reproduce and fix incorrect destinations, run targeted checks and close."
  Verify Steps: |-
    1. Compare mixed direction table travel with pinned Writer source.
    2. Run targeted Writer unit and browser tests including mixed direction arrow movement.
    3. Check changed code with ESLint, Prettier and git diff --check.
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-12-29T17:14:47.642Z — VERIFY — ok

    By: CODER

    Note: Passed 52 targeted Writer tests, 16 Chrome scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-29T17:14:46.740Z, excerpt_hash=sha256:85b1c24b93782af26768a1260a62ee083f34198d6cb943fd8babf6e894d286d5

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612291709-CYQDCE/blueprint/resolved-snapshot.json
    - old_digest: 32cdc6e6e1adbb2c2bb7e4c636e038ab6cbfca47317051272659fa03dfdc9012
    - current_digest: 32cdc6e6e1adbb2c2bb7e4c636e038ab6cbfca47317051272659fa03dfdc9012
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202612291709-CYQDCE

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202612291709-CYQDCE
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
    Command: cd apps/office && npm run test:writer -- writer-geometry.test writer-table-geometry.test native-table-traversal native-independent-columns writer-line-measurement --maxWorkers=1 --testTimeout=120000
    Command: node_modules/.bin/playwright test --config apps/office/playwright.CYQDCE.config.ts --workers=1 --project=writer writer-table-travel.spec.ts --timeout=60000 -g "bottom-up table|adjacent Writer tables|merged column|body arrows enter|physical arrows|nested table in text order|short paragraph chooses|vertical travel skips nested"
    Command: node_modules/.bin/playwright test --config apps/office/playwright.CYQDCE.config.ts --workers=1 --project=writer writer-table-travel.spec.ts --timeout=60000 -g "physical hit"
    Command: git diff --check && node_modules/.bin/eslint apps/office/e2e/writer-table-travel.spec.ts apps/office/src/sw/browser/editor/writer-geometry.ts --max-warnings 0 && node_modules/.bin/prettier --check apps/office/e2e/writer-table-travel.spec.ts apps/office/src/sw/browser/editor/writer-geometry.ts
    Command: node -e 'const ts=require("typescript"), path=require("path"), cf=ts.readConfigFile("apps/office/tsconfig.json",ts.sys.readFile), config=ts.parseJsonConfigFileContent(cf.config,ts.sys,path.resolve("apps/office")), names=process.argv.slice(1).map(f=>path.resolve(f)), prog=ts.createProgram([...names,"apps/office/src/test/setup.ts",...config.fileNames.filter(x=>x.endsWith(".d.ts"))],{...config.options,types:[...config.options.types,"node"],noEmit:true}); for(const n of names){const f=prog.getSourceFile(n);for(const d of [...prog.getSyntacticDiagnostics(f),...prog.getSemanticDiagnostics(f)]){console.log(n,d.code,ts.flattenDiagnosticMessageText(d.messageText," "));process.exitCode=1}}' apps/office/e2e/writer-table-travel.spec.ts apps/office/src/sw/browser/editor/writer-geometry.ts
    Result: pass
    Evidence: Compared pinned sw/source/core/layout/trvlfrm.cxx lcl_UpDown and newfrm.cxx aVerticalLeftToRightBottomToTop. Chrome originally entered Destination0 instead of Destination2 from bottom-up text in both vertical row directions. Verified transitions between tables of unequal heights, physical left correction during a longer search and preserved rotated cell travel inside horizontal grids. Temporary Chrome config copied from .agentplane/tmp/playwright.local.config.ts and removed.
    Scope: Existing Writer adjacent frame navigation and table travel tests. ODT extended bottom-up direction is set on a cell because the exporter omits this direction at table level. No file filter changes.
id_source: "generated"
---
## Summary

Align Writer arrow travel across mixed table and cell writing modes

Check existing arrow paths across tables and cells with different writing directions against LibreOffice, correct discrepancies and cover them in focused tests.

## Scope

- In scope: Check existing arrow paths across tables and cells with different writing directions against LibreOffice, correct discrepancies and cover them in focused tests.
- Out of scope: unrelated refactors not required for "Align Writer arrow travel across mixed table and cell writing modes".

## Plan

Compare Writer travel in mixed writing modes against pinned upstream, reproduce and fix incorrect destinations, run targeted checks and close.

## Verify Steps

1. Compare mixed direction table travel with pinned Writer source.
2. Run targeted Writer unit and browser tests including mixed direction arrow movement.
3. Check changed code with ESLint, Prettier and git diff --check.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-12-29T17:14:47.642Z — VERIFY — ok

By: CODER

Note: Passed 52 targeted Writer tests, 16 Chrome scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-29T17:14:46.740Z, excerpt_hash=sha256:85b1c24b93782af26768a1260a62ee083f34198d6cb943fd8babf6e894d286d5

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612291709-CYQDCE/blueprint/resolved-snapshot.json
- old_digest: 32cdc6e6e1adbb2c2bb7e4c636e038ab6cbfca47317051272659fa03dfdc9012
- current_digest: 32cdc6e6e1adbb2c2bb7e4c636e038ab6cbfca47317051272659fa03dfdc9012
- route_changed: no
- safe_command: agentplane blueprint snapshot 202612291709-CYQDCE

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202612291709-CYQDCE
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
Command: cd apps/office && npm run test:writer -- writer-geometry.test writer-table-geometry.test native-table-traversal native-independent-columns writer-line-measurement --maxWorkers=1 --testTimeout=120000
Command: node_modules/.bin/playwright test --config apps/office/playwright.CYQDCE.config.ts --workers=1 --project=writer writer-table-travel.spec.ts --timeout=60000 -g "bottom-up table|adjacent Writer tables|merged column|body arrows enter|physical arrows|nested table in text order|short paragraph chooses|vertical travel skips nested"
Command: node_modules/.bin/playwright test --config apps/office/playwright.CYQDCE.config.ts --workers=1 --project=writer writer-table-travel.spec.ts --timeout=60000 -g "physical hit"
Command: git diff --check && node_modules/.bin/eslint apps/office/e2e/writer-table-travel.spec.ts apps/office/src/sw/browser/editor/writer-geometry.ts --max-warnings 0 && node_modules/.bin/prettier --check apps/office/e2e/writer-table-travel.spec.ts apps/office/src/sw/browser/editor/writer-geometry.ts
Command: node -e 'const ts=require("typescript"), path=require("path"), cf=ts.readConfigFile("apps/office/tsconfig.json",ts.sys.readFile), config=ts.parseJsonConfigFileContent(cf.config,ts.sys,path.resolve("apps/office")), names=process.argv.slice(1).map(f=>path.resolve(f)), prog=ts.createProgram([...names,"apps/office/src/test/setup.ts",...config.fileNames.filter(x=>x.endsWith(".d.ts"))],{...config.options,types:[...config.options.types,"node"],noEmit:true}); for(const n of names){const f=prog.getSourceFile(n);for(const d of [...prog.getSyntacticDiagnostics(f),...prog.getSemanticDiagnostics(f)]){console.log(n,d.code,ts.flattenDiagnosticMessageText(d.messageText," "));process.exitCode=1}}' apps/office/e2e/writer-table-travel.spec.ts apps/office/src/sw/browser/editor/writer-geometry.ts
Result: pass
Evidence: Compared pinned sw/source/core/layout/trvlfrm.cxx lcl_UpDown and newfrm.cxx aVerticalLeftToRightBottomToTop. Chrome originally entered Destination0 instead of Destination2 from bottom-up text in both vertical row directions. Verified transitions between tables of unequal heights, physical left correction during a longer search and preserved rotated cell travel inside horizontal grids. Temporary Chrome config copied from .agentplane/tmp/playwright.local.config.ts and removed.
Scope: Existing Writer adjacent frame navigation and table travel tests. ODT extended bottom-up direction is set on a cell because the exporter omits this direction at table level. No file filter changes.

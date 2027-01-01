---
id: "202701011437-GB6GHG"
title: "Audit Writer vertical travel through multiline table cells"
result_summary: "respect trailing wrap spaces in Writer vertical cursor travel"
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
  updated_at: "2027-01-01T14:37:35.161Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2027-01-01T14:41:31.906Z"
  updated_by: "CODER"
  note: "Passed 35 focused Writer unit tests and 11 Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff checks."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2027-01-01T14:41:32.761Z"
  updated_by: "EVALUATOR"
  note: "respect trailing wrap spaces in Writer vertical cursor travel"
  evaluated_sha: "e39f9c8116a78aafe0dd8389eb0d5373268d2802"
  blueprint_digest: "7882574f47adacef176c8e429cb40e89722709458261eebbcc710241de032d52"
  evidence_refs:
    - ".agentplane/tasks/202701011437-GB6GHG/README.md"
    - ".agentplane/tasks/202701011437-GB6GHG/quality/20270101-144132761-recovery-context/quality-report.json"
    - ".agentplane/tasks/202701011437-GB6GHG/quality/20270101-144132761-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202701011437-GB6GHG/quality/20270101-144132761-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202701011437-GB6GHG/blueprint/resolved-snapshot.json"
    - "e39f9c8116a78aafe0dd8389eb0d5373268d2802"
  findings:
    - "Passed 35 focused Writer unit tests and 11 Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff checks."
commit:
  hash: "e39f9c8116a78aafe0dd8389eb0d5373268d2802"
  message: "🐛 GB6GHG code: respect trailing wrap spaces in Writer vertical cursor travel"
comments:
  -
    author: "CODER"
    body: "Start: Trace vertical movement in existing table cells. Reproduce differences, correct cursor behavior and verify navigation and scroll retention with targeted tests."
  -
    author: "CODER"
    body: "Verified: Passed 35 focused Writer unit tests and 11 Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff checks."
events:
  -
    type: "status"
    at: "2027-01-01T14:37:35.588Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Trace vertical movement in existing table cells. Reproduce differences, correct cursor behavior and verify navigation and scroll retention with targeted tests."
  -
    type: "verify"
    at: "2027-01-01T14:41:31.906Z"
    author: "CODER"
    state: "ok"
    note: "Passed 35 focused Writer unit tests and 11 Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff checks."
  -
    type: "status"
    at: "2027-01-01T14:42:35.723Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: Passed 35 focused Writer unit tests and 11 Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff checks."
doc_version: 3
doc_updated_at: "2027-01-01T14:42:35.724Z"
doc_updated_by: "CODER"
description: "Compare existing Writer table arrow navigation, caret geometry and viewport retention with pinned native behavior. Fix confirmed discrepancies without extending the UI."
sections:
  Summary: |-
    Audit Writer vertical travel through multiline table cells

    Compare existing Writer table arrow navigation, caret geometry and viewport retention with pinned native behavior. Fix confirmed discrepancies without extending the UI.
  Scope: "Existing Writer table vertical cursor travel and retained position across multiline and neighboring cells. No new commands or dialog changes."
  Plan: "Trace vertical movement in existing table cells. Reproduce differences, correct cursor behavior and verify navigation and scroll retention with targeted tests."
  Verify Steps: "Check pinned Writer cursor sources. Run focused Writer browser and unit scenarios, scoped TS, lint, formatting, build and diff checks."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2027-01-01T14:41:31.906Z — VERIFY — ok

    By: CODER

    Note: Passed 35 focused Writer unit tests and 11 Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff checks.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2027-01-01T14:41:30.847Z, excerpt_hash=sha256:cb711498eee603ac25f153e846c9e4eaf63895bece961b0d5281350d3b125173

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202701011437-GB6GHG/blueprint/resolved-snapshot.json
    - old_digest: 7882574f47adacef176c8e429cb40e89722709458261eebbcc710241de032d52
    - current_digest: 7882574f47adacef176c8e429cb40e89722709458261eebbcc710241de032d52
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202701011437-GB6GHG

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202701011437-GB6GHG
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
    Scope: Compared SwCursor::UpDown, SwTextFrame::UnitDown_ and SwTextCursor::GetModelPositionForViewPoint (itrcrsr.cxx lines 1774-1780) with mounted Chrome. No desktop executable comparison.
    Command: cp .agentplane/tmp/playwright.local.config.ts apps/office/playwright.GB6GHG.config.ts
    Command: node_modules/.bin/playwright test --config apps/office/playwright.GB6GHG.config.ts --project writer --workers=1 --timeout=35000 writer-table-navigation.spec.ts -g "Writer vertical wrap space"
    Result: two failures, inserting after the wrap separator on ArrowUp both in and outside the viewport.
    Command: cd apps/office && ../../node_modules/.bin/vite build
    Command: git diff --check && node_modules/.bin/eslint apps/office/e2e/writer-table-navigation.spec.ts apps/office/src/sw/browser/editor/writer-geometry.ts && node_modules/.bin/prettier --check apps/office/e2e/writer-table-navigation.spec.ts apps/office/src/sw/browser/editor/writer-geometry.ts
    Command: node -e 'const ts=require("typescript"), path=require("path"), cf=ts.readConfigFile("apps/office/tsconfig.json",ts.sys.readFile), config=ts.parseJsonConfigFileContent(cf.config,ts.sys,path.resolve("apps/office")), names=process.argv.slice(1).map(f=>path.resolve(f)), prog=ts.createProgram([...names,"apps/office/src/test/setup.ts",...config.fileNames.filter(x=>x.endsWith(".d.ts"))],{...config.options,types:[...config.options.types,"node"],noEmit:true}); for(const n of names){const f=prog.getSourceFile(n);for(const d of [...prog.getSyntacticDiagnostics(f),...prog.getSemanticDiagnostics(f)]){console.log(n,d.code,ts.flattenDiagnosticMessageText(d.messageText," "));process.exitCode=1}}' apps/office/e2e/writer-table-navigation.spec.ts apps/office/src/sw/browser/editor/writer-geometry.ts
    Command: cd apps/office && npm run test:writer -- writer-geometry.test.ts writer-line-measurement.test.ts writer-selection.test.ts writer-table-geometry.test.ts --maxWorkers=1 --testTimeout=120000
    Command: node_modules/.bin/playwright test --config apps/office/playwright.GB6GHG.config.ts --project writer --workers=1 --timeout=35000 writer-table-navigation.spec.ts -g "Writer vertical wrap space|Writer moves down from End|Writer forced lines retain|vertical travel preserves inline|Writer moves between a wrapped|Writer screen travel retains"
    Result: pass. 35 unit tests and 11 Chrome cases. Verified returned caret visibility and exact insertion for wrapped, double and paragraph-final spaces, plus forced lines, screen travel and Shift. Removed temporary config.
id_source: "generated"
---
## Summary

Audit Writer vertical travel through multiline table cells

Compare existing Writer table arrow navigation, caret geometry and viewport retention with pinned native behavior. Fix confirmed discrepancies without extending the UI.

## Scope

Existing Writer table vertical cursor travel and retained position across multiline and neighboring cells. No new commands or dialog changes.

## Plan

Trace vertical movement in existing table cells. Reproduce differences, correct cursor behavior and verify navigation and scroll retention with targeted tests.

## Verify Steps

Check pinned Writer cursor sources. Run focused Writer browser and unit scenarios, scoped TS, lint, formatting, build and diff checks.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2027-01-01T14:41:31.906Z — VERIFY — ok

By: CODER

Note: Passed 35 focused Writer unit tests and 11 Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff checks.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2027-01-01T14:41:30.847Z, excerpt_hash=sha256:cb711498eee603ac25f153e846c9e4eaf63895bece961b0d5281350d3b125173

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202701011437-GB6GHG/blueprint/resolved-snapshot.json
- old_digest: 7882574f47adacef176c8e429cb40e89722709458261eebbcc710241de032d52
- current_digest: 7882574f47adacef176c8e429cb40e89722709458261eebbcc710241de032d52
- route_changed: no
- safe_command: agentplane blueprint snapshot 202701011437-GB6GHG

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202701011437-GB6GHG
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

Scope: Compared SwCursor::UpDown, SwTextFrame::UnitDown_ and SwTextCursor::GetModelPositionForViewPoint (itrcrsr.cxx lines 1774-1780) with mounted Chrome. No desktop executable comparison.
Command: cp .agentplane/tmp/playwright.local.config.ts apps/office/playwright.GB6GHG.config.ts
Command: node_modules/.bin/playwright test --config apps/office/playwright.GB6GHG.config.ts --project writer --workers=1 --timeout=35000 writer-table-navigation.spec.ts -g "Writer vertical wrap space"
Result: two failures, inserting after the wrap separator on ArrowUp both in and outside the viewport.
Command: cd apps/office && ../../node_modules/.bin/vite build
Command: git diff --check && node_modules/.bin/eslint apps/office/e2e/writer-table-navigation.spec.ts apps/office/src/sw/browser/editor/writer-geometry.ts && node_modules/.bin/prettier --check apps/office/e2e/writer-table-navigation.spec.ts apps/office/src/sw/browser/editor/writer-geometry.ts
Command: node -e 'const ts=require("typescript"), path=require("path"), cf=ts.readConfigFile("apps/office/tsconfig.json",ts.sys.readFile), config=ts.parseJsonConfigFileContent(cf.config,ts.sys,path.resolve("apps/office")), names=process.argv.slice(1).map(f=>path.resolve(f)), prog=ts.createProgram([...names,"apps/office/src/test/setup.ts",...config.fileNames.filter(x=>x.endsWith(".d.ts"))],{...config.options,types:[...config.options.types,"node"],noEmit:true}); for(const n of names){const f=prog.getSourceFile(n);for(const d of [...prog.getSyntacticDiagnostics(f),...prog.getSemanticDiagnostics(f)]){console.log(n,d.code,ts.flattenDiagnosticMessageText(d.messageText," "));process.exitCode=1}}' apps/office/e2e/writer-table-navigation.spec.ts apps/office/src/sw/browser/editor/writer-geometry.ts
Command: cd apps/office && npm run test:writer -- writer-geometry.test.ts writer-line-measurement.test.ts writer-selection.test.ts writer-table-geometry.test.ts --maxWorkers=1 --testTimeout=120000
Command: node_modules/.bin/playwright test --config apps/office/playwright.GB6GHG.config.ts --project writer --workers=1 --timeout=35000 writer-table-navigation.spec.ts -g "Writer vertical wrap space|Writer moves down from End|Writer forced lines retain|vertical travel preserves inline|Writer moves between a wrapped|Writer screen travel retains"
Result: pass. 35 unit tests and 11 Chrome cases. Verified returned caret visibility and exact insertion for wrapped, double and paragraph-final spaces, plus forced lines, screen travel and Shift. Removed temporary config.

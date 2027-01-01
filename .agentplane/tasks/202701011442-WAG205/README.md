---
id: "202701011442-WAG205"
title: "Audit Writer caret travel at inline field boundaries in table cells"
result_summary: "retain Writer caret geometry around inline fields across table rows"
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
  updated_at: "2027-01-01T14:43:10.175Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2027-01-01T14:47:53.591Z"
  updated_by: "CODER"
  note: "Passed 46 focused Writer unit tests and 12 distinct Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff checks."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2027-01-01T14:47:54.485Z"
  updated_by: "EVALUATOR"
  note: "retain Writer caret geometry around inline fields across table rows"
  evaluated_sha: "908d0d1ccb3d7dbb8905daf331abcb3918e928c4"
  blueprint_digest: "0b102329f6b9e237434ed0f0422f7c7eb0d997d0b96b8f477c5e3a0e4f127321"
  evidence_refs:
    - ".agentplane/tasks/202701011442-WAG205/README.md"
    - ".agentplane/tasks/202701011442-WAG205/quality/20270101-144754485-recovery-context/quality-report.json"
    - ".agentplane/tasks/202701011442-WAG205/quality/20270101-144754485-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202701011442-WAG205/quality/20270101-144754485-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202701011442-WAG205/blueprint/resolved-snapshot.json"
    - "908d0d1ccb3d7dbb8905daf331abcb3918e928c4"
  findings:
    - "Passed 46 focused Writer unit tests and 12 distinct Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff checks."
commit:
  hash: "908d0d1ccb3d7dbb8905daf331abcb3918e928c4"
  message: "🐛 WAG205 code: retain Writer caret geometry around inline fields across table rows"
comments:
  -
    author: "CODER"
    body: "Start: Compare model markers with painted field caret coordinates, reproduce field travel errors in mounted Writer, fix and verify both scrolled and visible positions."
  -
    author: "CODER"
    body: "Verified: Passed 46 focused Writer unit tests and 12 distinct Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff checks."
events:
  -
    type: "status"
    at: "2027-01-01T14:43:10.597Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Compare model markers with painted field caret coordinates, reproduce field travel errors in mounted Writer, fix and verify both scrolled and visible positions."
  -
    type: "verify"
    at: "2027-01-01T14:47:53.591Z"
    author: "CODER"
    state: "ok"
    note: "Passed 46 focused Writer unit tests and 12 distinct Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff checks."
  -
    type: "status"
    at: "2027-01-01T14:51:31.631Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: Passed 46 focused Writer unit tests and 12 distinct Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff checks."
doc_version: 3
doc_updated_at: "2027-01-01T14:51:31.634Z"
doc_updated_by: "CODER"
description: "Check existing vertical cursor behavior around rendered fields in Writer tables inside and outside the viewport against pinned upstream, fixing demonstrated differences."
sections:
  Summary: |-
    Audit Writer caret travel at inline field boundaries in table cells

    Check existing vertical cursor behavior around rendered fields in Writer tables inside and outside the viewport against pinned upstream, fixing demonstrated differences.
  Scope: "Existing Writer insertion positions and vertical motion near inline fields in table paragraphs. No new UI, file or dialog changes."
  Plan: "Compare model markers with painted field caret coordinates, reproduce field travel errors in mounted Writer, fix and verify both scrolled and visible positions."
  Verify Steps: "Inspect native field and cursor sources. Run scoped Chrome table and Writer unit tests, TypeScript, lint, format, build and diff checks."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2027-01-01T14:47:53.591Z — VERIFY — ok

    By: CODER

    Note: Passed 46 focused Writer unit tests and 12 distinct Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff checks.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2027-01-01T14:47:52.500Z, excerpt_hash=sha256:3cea14a64f22d543945a4de5738a58a348ed388a2c53a41ea1af6cadfffc49e2

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202701011442-WAG205/blueprint/resolved-snapshot.json
    - old_digest: 0b102329f6b9e237434ed0f0422f7c7eb0d997d0b96b8f477c5e3a0e4f127321
    - current_digest: 0b102329f6b9e237434ed0f0422f7c7eb0d997d0b96b8f477c5e3a0e4f127321
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202701011442-WAG205

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202701011442-WAG205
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
    Scope: Compared SwCursor::UpDown and SwTextCursor::GetModelPositionForViewPoint (itrcrsr.cxx lines 1694-1736) with mounted Chrome. No desktop executable comparison.
    Command: cp .agentplane/tmp/playwright.local.config.ts apps/office/playwright.WAG205.config.ts
    Command: node_modules/.bin/playwright test --config apps/office/playwright.WAG205.config.ts --project writer --workers=1 --timeout=35000 writer-table-navigation.spec.ts -g "Writer field caret"
    Command: node_modules/.bin/playwright test --config apps/office/playwright.WAG205.config.ts --project writer --workers=1 --timeout=35000 writer-table-navigation.spec.ts -g "Writer field caret inside"
    Result: ArrowUp from a page number lost the insertion column and scrolled ArrowDown landed before the field. An interior date hit landed after the expansion only when visible.
    Command: cd apps/office && ../../node_modules/.bin/vite build
    Command: git diff --check && node_modules/.bin/eslint apps/office/e2e/writer-table-navigation.spec.ts apps/office/src/sw/browser/editor/writer-geometry.ts apps/office/src/sw/browser/editor/writer-empty-caret.ts && node_modules/.bin/prettier --check apps/office/e2e/writer-table-navigation.spec.ts apps/office/src/sw/browser/editor/writer-geometry.ts apps/office/src/sw/browser/editor/writer-empty-caret.ts
    Command: node -e 'const ts=require("typescript"), path=require("path"), cf=ts.readConfigFile("apps/office/tsconfig.json",ts.sys.readFile), config=ts.parseJsonConfigFileContent(cf.config,ts.sys,path.resolve("apps/office")), names=process.argv.slice(1).map(f=>path.resolve(f)), prog=ts.createProgram([...names,"apps/office/src/test/setup.ts",...config.fileNames.filter(x=>x.endsWith(".d.ts"))],{...config.options,types:[...config.options.types,"node"],noEmit:true}); for(const n of names){const f=prog.getSourceFile(n);for(const d of [...prog.getSyntacticDiagnostics(f),...prog.getSemanticDiagnostics(f)]){console.log(n,d.code,ts.flattenDiagnosticMessageText(d.messageText," "));process.exitCode=1}}' apps/office/e2e/writer-table-navigation.spec.ts apps/office/src/sw/browser/editor/writer-geometry.ts apps/office/src/sw/browser/editor/writer-empty-caret.ts
    Command: cd apps/office && npm run test:writer -- writer-geometry.test.ts writer-line-measurement.test.ts writer-selection.test.ts writer-table-geometry.test.ts WriterFieldInsertion.test.tsx writer-cursor-reveal.test.ts --maxWorkers=1 --testTimeout=120000
    Command: node_modules/.bin/playwright test --config apps/office/playwright.WAG205.config.ts --project writer --workers=1 --timeout=35000 writer-table-navigation.spec.ts -g "Writer field caret|Writer vertical wrap space|Writer moves down from End|vertical travel preserves inline"
    Command: node_modules/.bin/playwright test --config apps/office/playwright.WAG205.config.ts --project writer --workers=1 --timeout=35000 writer-table-navigation.spec.ts -g "Writer field caret"
    Result: pass. 46 unit tests, 11 Chrome scenarios plus 5 field scenarios (4 repeated). Verified exact insertion around dates and page numbers, including an offscreen field before a manual break. Removed temporary config.
id_source: "generated"
---
## Summary

Audit Writer caret travel at inline field boundaries in table cells

Check existing vertical cursor behavior around rendered fields in Writer tables inside and outside the viewport against pinned upstream, fixing demonstrated differences.

## Scope

Existing Writer insertion positions and vertical motion near inline fields in table paragraphs. No new UI, file or dialog changes.

## Plan

Compare model markers with painted field caret coordinates, reproduce field travel errors in mounted Writer, fix and verify both scrolled and visible positions.

## Verify Steps

Inspect native field and cursor sources. Run scoped Chrome table and Writer unit tests, TypeScript, lint, format, build and diff checks.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2027-01-01T14:47:53.591Z — VERIFY — ok

By: CODER

Note: Passed 46 focused Writer unit tests and 12 distinct Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff checks.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2027-01-01T14:47:52.500Z, excerpt_hash=sha256:3cea14a64f22d543945a4de5738a58a348ed388a2c53a41ea1af6cadfffc49e2

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202701011442-WAG205/blueprint/resolved-snapshot.json
- old_digest: 0b102329f6b9e237434ed0f0422f7c7eb0d997d0b96b8f477c5e3a0e4f127321
- current_digest: 0b102329f6b9e237434ed0f0422f7c7eb0d997d0b96b8f477c5e3a0e4f127321
- route_changed: no
- safe_command: agentplane blueprint snapshot 202701011442-WAG205

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202701011442-WAG205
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

Scope: Compared SwCursor::UpDown and SwTextCursor::GetModelPositionForViewPoint (itrcrsr.cxx lines 1694-1736) with mounted Chrome. No desktop executable comparison.
Command: cp .agentplane/tmp/playwright.local.config.ts apps/office/playwright.WAG205.config.ts
Command: node_modules/.bin/playwright test --config apps/office/playwright.WAG205.config.ts --project writer --workers=1 --timeout=35000 writer-table-navigation.spec.ts -g "Writer field caret"
Command: node_modules/.bin/playwright test --config apps/office/playwright.WAG205.config.ts --project writer --workers=1 --timeout=35000 writer-table-navigation.spec.ts -g "Writer field caret inside"
Result: ArrowUp from a page number lost the insertion column and scrolled ArrowDown landed before the field. An interior date hit landed after the expansion only when visible.
Command: cd apps/office && ../../node_modules/.bin/vite build
Command: git diff --check && node_modules/.bin/eslint apps/office/e2e/writer-table-navigation.spec.ts apps/office/src/sw/browser/editor/writer-geometry.ts apps/office/src/sw/browser/editor/writer-empty-caret.ts && node_modules/.bin/prettier --check apps/office/e2e/writer-table-navigation.spec.ts apps/office/src/sw/browser/editor/writer-geometry.ts apps/office/src/sw/browser/editor/writer-empty-caret.ts
Command: node -e 'const ts=require("typescript"), path=require("path"), cf=ts.readConfigFile("apps/office/tsconfig.json",ts.sys.readFile), config=ts.parseJsonConfigFileContent(cf.config,ts.sys,path.resolve("apps/office")), names=process.argv.slice(1).map(f=>path.resolve(f)), prog=ts.createProgram([...names,"apps/office/src/test/setup.ts",...config.fileNames.filter(x=>x.endsWith(".d.ts"))],{...config.options,types:[...config.options.types,"node"],noEmit:true}); for(const n of names){const f=prog.getSourceFile(n);for(const d of [...prog.getSyntacticDiagnostics(f),...prog.getSemanticDiagnostics(f)]){console.log(n,d.code,ts.flattenDiagnosticMessageText(d.messageText," "));process.exitCode=1}}' apps/office/e2e/writer-table-navigation.spec.ts apps/office/src/sw/browser/editor/writer-geometry.ts apps/office/src/sw/browser/editor/writer-empty-caret.ts
Command: cd apps/office && npm run test:writer -- writer-geometry.test.ts writer-line-measurement.test.ts writer-selection.test.ts writer-table-geometry.test.ts WriterFieldInsertion.test.tsx writer-cursor-reveal.test.ts --maxWorkers=1 --testTimeout=120000
Command: node_modules/.bin/playwright test --config apps/office/playwright.WAG205.config.ts --project writer --workers=1 --timeout=35000 writer-table-navigation.spec.ts -g "Writer field caret|Writer vertical wrap space|Writer moves down from End|vertical travel preserves inline"
Command: node_modules/.bin/playwright test --config apps/office/playwright.WAG205.config.ts --project writer --workers=1 --timeout=35000 writer-table-navigation.spec.ts -g "Writer field caret"
Result: pass. 46 unit tests, 11 Chrome scenarios plus 5 field scenarios (4 repeated). Verified exact insertion around dates and page numbers, including an offscreen field before a manual break. Removed temporary config.

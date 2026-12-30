---
id: "202612300153-VFP9QM"
title: "Align Writer multi-match search and replacement viewport with active selection"
result_summary: "Honor the table boundary when restarting Writer search after Find All"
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
  updated_at: "2026-12-30T01:54:03.443Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-12-30T01:58:45.865Z"
  updated_by: "CODER"
  note: "Passed 49 targeted Writer tests, 12 Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-12-30T01:58:46.431Z"
  updated_by: "EVALUATOR"
  note: "Honor the table boundary when restarting Writer search after Find All"
  evaluated_sha: "878dd80abf493dea945296f842ea9e0f75347ceb"
  blueprint_digest: "5e1e796f35cc1563ff893f33511c386a4ec0bd6d65938f155e8101eaad9e9346"
  evidence_refs:
    - ".agentplane/tasks/202612300153-VFP9QM/README.md"
    - ".agentplane/tasks/202612300153-VFP9QM/quality/20261230-015846431-recovery-context/quality-report.json"
    - ".agentplane/tasks/202612300153-VFP9QM/quality/20261230-015846431-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202612300153-VFP9QM/quality/20261230-015846431-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202612300153-VFP9QM/blueprint/resolved-snapshot.json"
    - "878dd80abf493dea945296f842ea9e0f75347ceb"
  findings:
    - "Passed 49 targeted Writer tests, 12 Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
commit:
  hash: "878dd80abf493dea945296f842ea9e0f75347ceb"
  message: "🐛 VFP9QM code: Honor the table boundary when restarting Writer search after Find All"
comments:
  -
    author: "CODER"
    body: "Start: Verify Writer multi-match search and replacement focus and scrolling."
  -
    author: "CODER"
    body: "Verified: Passed 49 targeted Writer tests, 12 Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
events:
  -
    type: "status"
    at: "2026-12-30T01:54:03.801Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Verify Writer multi-match search and replacement focus and scrolling."
  -
    type: "verify"
    at: "2026-12-30T01:58:45.865Z"
    author: "CODER"
    state: "ok"
    note: "Passed 49 targeted Writer tests, 12 Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
  -
    type: "status"
    at: "2026-12-30T01:59:52.073Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: Passed 49 targeted Writer tests, 12 Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
doc_version: 3
doc_updated_at: "2026-12-30T01:59:52.074Z"
doc_updated_by: "CODER"
description: "Compare Writer search and replace selection order, focus and viewport across pages with pinned Writer. Fix verified discrepancies and cover browser behavior."
sections:
  Summary: |-
    Align Writer multi-match search and replacement viewport with active selection

    Compare Writer search and replace selection order, focus and viewport across pages with pinned Writer. Fix verified discrepancies and cover browser behavior.
  Scope: |-
    - In scope: Compare Writer search and replace selection order, focus and viewport across pages with pinned Writer. Fix verified discrepancies and cover browser behavior.
    - Out of scope: unrelated refactors not required for "Align Writer multi-match search and replacement viewport with active selection".
  Plan: "Trace Find All primary selection and replacement follow-up through Writer search state, highlights and viewport. Reproduce discrepancies on distant matches and verify direction, focus and scroll after fixes."
  Verify Steps: "Compare pinned Writer search and cursor sources. Run targeted Writer search tests and multi-page Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-12-30T01:58:45.865Z — VERIFY — ok

    By: CODER

    Note: Passed 49 targeted Writer tests, 12 Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-30T01:58:45.183Z, excerpt_hash=sha256:22ee3a388db3265b94610c0ca8732aa5cd26d5f5938d8a8f140e171bfa17f55e

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612300153-VFP9QM/blueprint/resolved-snapshot.json
    - old_digest: 5e1e796f35cc1563ff893f33511c386a4ec0bd6d65938f155e8101eaad9e9346
    - current_digest: 5e1e796f35cc1563ff893f33511c386a4ec0bd6d65938f155e8101eaad9e9346
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202612300153-VFP9QM

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202612300153-VFP9QM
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
    Command: node_modules/.bin/playwright test --config apps/office/playwright.VFP9QM.config.ts --project writer --workers=1 --timeout=12000 writer-search-toolbar.spec.ts writer-viewport.spec.ts -g "multi-page Find All|backward replacement"
    Result: two multi-page checks passed. Backward replacement required opening Other options in the fixture.
    Command: node_modules/.bin/playwright test --config apps/office/playwright.VFP9QM.config.ts --project writer --workers=1 --timeout=15000 writer-search-toolbar.spec.ts writer-viewport.spec.ts -g "backward replacement"
    Result: pass
    Command: cd apps/office && npm run test:writer -- WriterSearch.test -t "table boundary after Find All" --maxWorkers=1 --testTimeout=120000
    Command: node_modules/.bin/playwright test --config apps/office/playwright.VFP9QM.config.ts --project writer --workers=1 --timeout=15000 writer-table-navigation.spec.ts -g "Find All at a cell edge"
    Result: fail before fix. Previous search after Find All returned row 1 column 1 instead of row 2 column 2.
    Command: cd apps/office && ../../node_modules/.bin/vite build
    Command: node_modules/.bin/playwright test --config apps/office/playwright.VFP9QM.config.ts --project writer --workers=1 --timeout=45000 writer-search-toolbar.spec.ts writer-viewport.spec.ts writer-table-navigation.spec.ts -g "Find All at a cell edge|table arrows retain|multi-page Find All|backward replacement|long Find match|distant Find|distant matches|Replace All keeps|editing and formatting|document shortcuts|Find toolbar keeps"
    Command: cd apps/office && npm run test:writer -- WriterSearchPreferences writer-cursor-reveal WriterSearch.test WriterSearchRedlines --maxWorkers=1 --testTimeout=120000
    Command: git diff --check && node_modules/.bin/eslint apps/office/src/sw/source/uibase/uiview/viewsrch.ts apps/office/src/sw/browser/presentation/WriterSearch.test.tsx apps/office/e2e/writer-search-toolbar.spec.ts apps/office/e2e/writer-table-navigation.spec.ts --max-warnings 0 && node_modules/.bin/prettier --check apps/office/src/sw/source/uibase/uiview/viewsrch.ts apps/office/src/sw/browser/presentation/WriterSearch.test.tsx apps/office/e2e/writer-search-toolbar.spec.ts apps/office/e2e/writer-table-navigation.spec.ts
    Command: node -e 'const ts=require("typescript"), path=require("path"), cf=ts.readConfigFile("apps/office/tsconfig.json",ts.sys.readFile), config=ts.parseJsonConfigFileContent(cf.config,ts.sys,path.resolve("apps/office")), names=process.argv.slice(1).map(f=>path.resolve(f)), prog=ts.createProgram([...names,"apps/office/src/test/setup.ts",...config.fileNames.filter(x=>x.endsWith(".d.ts"))],{...config.options,types:[...config.options.types,"node"],noEmit:true}); for(const n of names){const f=prog.getSourceFile(n);for(const d of [...prog.getSyntacticDiagnostics(f),...prog.getSemanticDiagnostics(f)]){console.log(n,d.code,ts.flattenDiagnosticMessageText(d.messageText," "));process.exitCode=1}}' apps/office/src/sw/source/uibase/uiview/viewsrch.ts apps/office/src/sw/browser/presentation/WriterSearch.test.tsx apps/office/e2e/writer-search-toolbar.spec.ts apps/office/e2e/writer-table-navigation.spec.ts
    Result: pass. Unit environment reports unavailable canvas getContext. Geometry verified in Chrome.
    Evidence: Pinned viewsrch.cxx SearchAndWrap restarts via StartOfSection or EndOfSection. move.cxx GoStart and GoEnd fall through to MoveTable when GoCurrSection in pam.cxx reports an unchanged position. Confirmed the active cell and selected text in Chrome, first and last multi-page matches in both search surfaces, and backward replacement with a replacement containing the search term.
    Scope: Writer search after Find All. Temporary Chrome config copied from .agentplane/tmp/playwright.local.config.ts and removed.
id_source: "generated"
---
## Summary

Align Writer multi-match search and replacement viewport with active selection

Compare Writer search and replace selection order, focus and viewport across pages with pinned Writer. Fix verified discrepancies and cover browser behavior.

## Scope

- In scope: Compare Writer search and replace selection order, focus and viewport across pages with pinned Writer. Fix verified discrepancies and cover browser behavior.
- Out of scope: unrelated refactors not required for "Align Writer multi-match search and replacement viewport with active selection".

## Plan

Trace Find All primary selection and replacement follow-up through Writer search state, highlights and viewport. Reproduce discrepancies on distant matches and verify direction, focus and scroll after fixes.

## Verify Steps

Compare pinned Writer search and cursor sources. Run targeted Writer search tests and multi-page Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-12-30T01:58:45.865Z — VERIFY — ok

By: CODER

Note: Passed 49 targeted Writer tests, 12 Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-30T01:58:45.183Z, excerpt_hash=sha256:22ee3a388db3265b94610c0ca8732aa5cd26d5f5938d8a8f140e171bfa17f55e

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612300153-VFP9QM/blueprint/resolved-snapshot.json
- old_digest: 5e1e796f35cc1563ff893f33511c386a4ec0bd6d65938f155e8101eaad9e9346
- current_digest: 5e1e796f35cc1563ff893f33511c386a4ec0bd6d65938f155e8101eaad9e9346
- route_changed: no
- safe_command: agentplane blueprint snapshot 202612300153-VFP9QM

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202612300153-VFP9QM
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

Command: node_modules/.bin/playwright test --config apps/office/playwright.VFP9QM.config.ts --project writer --workers=1 --timeout=12000 writer-search-toolbar.spec.ts writer-viewport.spec.ts -g "multi-page Find All|backward replacement"
Result: two multi-page checks passed. Backward replacement required opening Other options in the fixture.
Command: node_modules/.bin/playwright test --config apps/office/playwright.VFP9QM.config.ts --project writer --workers=1 --timeout=15000 writer-search-toolbar.spec.ts writer-viewport.spec.ts -g "backward replacement"
Result: pass
Command: cd apps/office && npm run test:writer -- WriterSearch.test -t "table boundary after Find All" --maxWorkers=1 --testTimeout=120000
Command: node_modules/.bin/playwright test --config apps/office/playwright.VFP9QM.config.ts --project writer --workers=1 --timeout=15000 writer-table-navigation.spec.ts -g "Find All at a cell edge"
Result: fail before fix. Previous search after Find All returned row 1 column 1 instead of row 2 column 2.
Command: cd apps/office && ../../node_modules/.bin/vite build
Command: node_modules/.bin/playwright test --config apps/office/playwright.VFP9QM.config.ts --project writer --workers=1 --timeout=45000 writer-search-toolbar.spec.ts writer-viewport.spec.ts writer-table-navigation.spec.ts -g "Find All at a cell edge|table arrows retain|multi-page Find All|backward replacement|long Find match|distant Find|distant matches|Replace All keeps|editing and formatting|document shortcuts|Find toolbar keeps"
Command: cd apps/office && npm run test:writer -- WriterSearchPreferences writer-cursor-reveal WriterSearch.test WriterSearchRedlines --maxWorkers=1 --testTimeout=120000
Command: git diff --check && node_modules/.bin/eslint apps/office/src/sw/source/uibase/uiview/viewsrch.ts apps/office/src/sw/browser/presentation/WriterSearch.test.tsx apps/office/e2e/writer-search-toolbar.spec.ts apps/office/e2e/writer-table-navigation.spec.ts --max-warnings 0 && node_modules/.bin/prettier --check apps/office/src/sw/source/uibase/uiview/viewsrch.ts apps/office/src/sw/browser/presentation/WriterSearch.test.tsx apps/office/e2e/writer-search-toolbar.spec.ts apps/office/e2e/writer-table-navigation.spec.ts
Command: node -e 'const ts=require("typescript"), path=require("path"), cf=ts.readConfigFile("apps/office/tsconfig.json",ts.sys.readFile), config=ts.parseJsonConfigFileContent(cf.config,ts.sys,path.resolve("apps/office")), names=process.argv.slice(1).map(f=>path.resolve(f)), prog=ts.createProgram([...names,"apps/office/src/test/setup.ts",...config.fileNames.filter(x=>x.endsWith(".d.ts"))],{...config.options,types:[...config.options.types,"node"],noEmit:true}); for(const n of names){const f=prog.getSourceFile(n);for(const d of [...prog.getSyntacticDiagnostics(f),...prog.getSemanticDiagnostics(f)]){console.log(n,d.code,ts.flattenDiagnosticMessageText(d.messageText," "));process.exitCode=1}}' apps/office/src/sw/source/uibase/uiview/viewsrch.ts apps/office/src/sw/browser/presentation/WriterSearch.test.tsx apps/office/e2e/writer-search-toolbar.spec.ts apps/office/e2e/writer-table-navigation.spec.ts
Result: pass. Unit environment reports unavailable canvas getContext. Geometry verified in Chrome.
Evidence: Pinned viewsrch.cxx SearchAndWrap restarts via StartOfSection or EndOfSection. move.cxx GoStart and GoEnd fall through to MoveTable when GoCurrSection in pam.cxx reports an unchanged position. Confirmed the active cell and selected text in Chrome, first and last multi-page matches in both search surfaces, and backward replacement with a replacement containing the search term.
Scope: Writer search after Find All. Temporary Chrome config copied from .agentplane/tmp/playwright.local.config.ts and removed.

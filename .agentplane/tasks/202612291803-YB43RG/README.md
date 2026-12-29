---
id: "202612291803-YB43RG"
title: "Audit Writer travel from repeated headlines into table rows"
result_summary: "Use the current repeated table heading page in Writer Go to Page"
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
  updated_at: "2026-12-29T18:03:40.527Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-12-29T18:09:47.814Z"
  updated_by: "CODER"
  note: "Passed 42 targeted Writer tests, 14 Chrome scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-12-29T18:09:48.326Z"
  updated_by: "EVALUATOR"
  note: "Use the current repeated table heading page in Writer Go to Page"
  evaluated_sha: "97402b2af99fb2d975246958c86b78384485963d"
  blueprint_digest: "7d464f433a6351c644ed132b41965cb00a25aae6e5b34de7f95eafc8ccdb510f"
  evidence_refs:
    - ".agentplane/tasks/202612291803-YB43RG/README.md"
    - ".agentplane/tasks/202612291803-YB43RG/quality/20261229-180948326-recovery-context/quality-report.json"
    - ".agentplane/tasks/202612291803-YB43RG/quality/20261229-180948326-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202612291803-YB43RG/quality/20261229-180948326-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202612291803-YB43RG/blueprint/resolved-snapshot.json"
    - "97402b2af99fb2d975246958c86b78384485963d"
  findings:
    - "Passed 42 targeted Writer tests, 14 Chrome scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check."
commit:
  hash: "97402b2af99fb2d975246958c86b78384485963d"
  message: "🐛 YB43RG code: Use the current repeated table heading page in Writer Go to Page"
comments:
  -
    author: "CODER"
    body: "Start: Reproduce and correct navigation in existing Writer repeated table headings."
  -
    author: "CODER"
    body: "Verified: Passed 42 targeted Writer tests, 14 Chrome scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check."
events:
  -
    type: "status"
    at: "2026-12-29T18:03:40.891Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Reproduce and correct navigation in existing Writer repeated table headings."
  -
    type: "verify"
    at: "2026-12-29T18:09:47.814Z"
    author: "CODER"
    state: "ok"
    note: "Passed 42 targeted Writer tests, 14 Chrome scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check."
  -
    type: "status"
    at: "2026-12-29T18:10:40.163Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: Passed 42 targeted Writer tests, 14 Chrome scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check."
doc_version: 3
doc_updated_at: "2026-12-29T18:10:40.163Z"
doc_updated_by: "CODER"
description: "Compare existing Writer arrow and Tab handling near repeated headings with pinned Writer and correct physical cursor and viewport discrepancies after table reflow."
sections:
  Summary: |-
    Audit Writer travel from repeated headlines into table rows

    Compare existing Writer arrow and Tab handling near repeated headings with pinned Writer and correct physical cursor and viewport discrepancies after table reflow.
  Scope: |-
    - In scope: Compare existing Writer arrow and Tab handling near repeated headings with pinned Writer and correct physical cursor and viewport discrepancies after table reflow.
    - Out of scope: unrelated refactors not required for "Audit Writer travel from repeated headlines into table rows".
  Plan: "Compare headline travel to pinned Writer, reproduce discrepancies in targeted tests, fix existing physical cursor travel, run targeted checks and close."
  Verify Steps: |-
    1. Compare repeated row navigation with pinned Writer cursor and layout source.
    2. Run targeted Writer tests including Chrome repeated headline travel checks.
    3. Check changed code with ESLint, Prettier and git diff --check.
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-12-29T18:09:47.814Z — VERIFY — ok

    By: CODER

    Note: Passed 42 targeted Writer tests, 14 Chrome scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-29T18:09:47.173Z, excerpt_hash=sha256:ba14165e41b6b3a0f22f5a12f20163fe9c615444e2c4ec948f5fc5751763fdf9

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612291803-YB43RG/blueprint/resolved-snapshot.json
    - old_digest: 7d464f433a6351c644ed132b41965cb00a25aae6e5b34de7f95eafc8ccdb510f
    - current_digest: 7d464f433a6351c644ed132b41965cb00a25aae6e5b34de7f95eafc8ccdb510f
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202612291803-YB43RG

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202612291803-YB43RG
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
    Command: cd apps/office && npm run test:writer -- WriterGotoPage native-headline-selection writer-geometry --maxWorkers=1 --testTimeout=120000
    Command: node_modules/.bin/playwright test --config apps/office/playwright.YB43RG.config.ts --workers=1 --project=writer writer-table-headlines.spec.ts writer-table-travel.spec.ts --timeout=45000 -g "two repeated heading rows|vertical travel at a repeated|repeated table headlines edit|headline-adjacent|nearest physical headline|follow heading edits stay|headline arrows retain|Tab retains the physical headline"
    Command: git diff --check && node_modules/.bin/eslint apps/office/e2e/writer-table-headlines.spec.ts apps/office/e2e/writer-table-travel.spec.ts apps/office/src/sw/browser/presentation/use-writer-page-viewport.ts apps/office/src/sw/source/uibase/uiview/view.ts apps/office/src/sw/source/uibase/uiview/viewmdi.ts --max-warnings 0 && node_modules/.bin/prettier --check apps/office/e2e/writer-table-headlines.spec.ts apps/office/e2e/writer-table-travel.spec.ts apps/office/src/sw/browser/presentation/use-writer-page-viewport.ts apps/office/src/sw/source/uibase/uiview/view.ts apps/office/src/sw/source/uibase/uiview/viewmdi.ts
    Command: node -e 'const ts=require("typescript"), path=require("path"), cf=ts.readConfigFile("apps/office/tsconfig.json",ts.sys.readFile), config=ts.parseJsonConfigFileContent(cf.config,ts.sys,path.resolve("apps/office")), names=process.argv.slice(1).map(f=>path.resolve(f)), prog=ts.createProgram([...names,"apps/office/src/test/setup.ts",...config.fileNames.filter(x=>x.endsWith(".d.ts"))],{...config.options,types:[...config.options.types,"node"],noEmit:true}); for(const n of names){const f=prog.getSourceFile(n);for(const d of [...prog.getSyntacticDiagnostics(f),...prog.getSemanticDiagnostics(f)]){console.log(n,d.code,ts.flattenDiagnosticMessageText(d.messageText," "));process.exitCode=1}}' apps/office/e2e/writer-table-headlines.spec.ts apps/office/e2e/writer-table-travel.spec.ts apps/office/src/sw/browser/presentation/use-writer-page-viewport.ts apps/office/src/sw/source/uibase/uiview/view.ts apps/office/src/sw/source/uibase/uiview/viewmdi.ts
    Result: pass
    Evidence: Compared pinned trvlfrm.cxx lcl_UpDown, trvltbl.cxx GoNextCell, crsrsh.cxx UpdateCursor, GetCurrFrame and GetPageNum and view2.cxx SID_GO_TO_PAGE. Chrome reproduced a page 1 default while the caret was on page 4 after Tab between two heading rows. Confirmed physical page 4 and Shift+Tab after cancellation. Verified physical arrow and model Tab order after repagination at widths 390 and 1280. Temporary Chrome config copied from .agentplane/tmp/playwright.local.config.ts and removed.
    Scope: Existing Writer physical cursor page reporting and repeated table heading travel regressions.
id_source: "generated"
---
## Summary

Audit Writer travel from repeated headlines into table rows

Compare existing Writer arrow and Tab handling near repeated headings with pinned Writer and correct physical cursor and viewport discrepancies after table reflow.

## Scope

- In scope: Compare existing Writer arrow and Tab handling near repeated headings with pinned Writer and correct physical cursor and viewport discrepancies after table reflow.
- Out of scope: unrelated refactors not required for "Audit Writer travel from repeated headlines into table rows".

## Plan

Compare headline travel to pinned Writer, reproduce discrepancies in targeted tests, fix existing physical cursor travel, run targeted checks and close.

## Verify Steps

1. Compare repeated row navigation with pinned Writer cursor and layout source.
2. Run targeted Writer tests including Chrome repeated headline travel checks.
3. Check changed code with ESLint, Prettier and git diff --check.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-12-29T18:09:47.814Z — VERIFY — ok

By: CODER

Note: Passed 42 targeted Writer tests, 14 Chrome scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-29T18:09:47.173Z, excerpt_hash=sha256:ba14165e41b6b3a0f22f5a12f20163fe9c615444e2c4ec948f5fc5751763fdf9

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612291803-YB43RG/blueprint/resolved-snapshot.json
- old_digest: 7d464f433a6351c644ed132b41965cb00a25aae6e5b34de7f95eafc8ccdb510f
- current_digest: 7d464f433a6351c644ed132b41965cb00a25aae6e5b34de7f95eafc8ccdb510f
- route_changed: no
- safe_command: agentplane blueprint snapshot 202612291803-YB43RG

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202612291803-YB43RG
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
Command: cd apps/office && npm run test:writer -- WriterGotoPage native-headline-selection writer-geometry --maxWorkers=1 --testTimeout=120000
Command: node_modules/.bin/playwright test --config apps/office/playwright.YB43RG.config.ts --workers=1 --project=writer writer-table-headlines.spec.ts writer-table-travel.spec.ts --timeout=45000 -g "two repeated heading rows|vertical travel at a repeated|repeated table headlines edit|headline-adjacent|nearest physical headline|follow heading edits stay|headline arrows retain|Tab retains the physical headline"
Command: git diff --check && node_modules/.bin/eslint apps/office/e2e/writer-table-headlines.spec.ts apps/office/e2e/writer-table-travel.spec.ts apps/office/src/sw/browser/presentation/use-writer-page-viewport.ts apps/office/src/sw/source/uibase/uiview/view.ts apps/office/src/sw/source/uibase/uiview/viewmdi.ts --max-warnings 0 && node_modules/.bin/prettier --check apps/office/e2e/writer-table-headlines.spec.ts apps/office/e2e/writer-table-travel.spec.ts apps/office/src/sw/browser/presentation/use-writer-page-viewport.ts apps/office/src/sw/source/uibase/uiview/view.ts apps/office/src/sw/source/uibase/uiview/viewmdi.ts
Command: node -e 'const ts=require("typescript"), path=require("path"), cf=ts.readConfigFile("apps/office/tsconfig.json",ts.sys.readFile), config=ts.parseJsonConfigFileContent(cf.config,ts.sys,path.resolve("apps/office")), names=process.argv.slice(1).map(f=>path.resolve(f)), prog=ts.createProgram([...names,"apps/office/src/test/setup.ts",...config.fileNames.filter(x=>x.endsWith(".d.ts"))],{...config.options,types:[...config.options.types,"node"],noEmit:true}); for(const n of names){const f=prog.getSourceFile(n);for(const d of [...prog.getSyntacticDiagnostics(f),...prog.getSemanticDiagnostics(f)]){console.log(n,d.code,ts.flattenDiagnosticMessageText(d.messageText," "));process.exitCode=1}}' apps/office/e2e/writer-table-headlines.spec.ts apps/office/e2e/writer-table-travel.spec.ts apps/office/src/sw/browser/presentation/use-writer-page-viewport.ts apps/office/src/sw/source/uibase/uiview/view.ts apps/office/src/sw/source/uibase/uiview/viewmdi.ts
Result: pass
Evidence: Compared pinned trvlfrm.cxx lcl_UpDown, trvltbl.cxx GoNextCell, crsrsh.cxx UpdateCursor, GetCurrFrame and GetPageNum and view2.cxx SID_GO_TO_PAGE. Chrome reproduced a page 1 default while the caret was on page 4 after Tab between two heading rows. Confirmed physical page 4 and Shift+Tab after cancellation. Verified physical arrow and model Tab order after repagination at widths 390 and 1280. Temporary Chrome config copied from .agentplane/tmp/playwright.local.config.ts and removed.
Scope: Existing Writer physical cursor page reporting and repeated table heading travel regressions.

---
id: "202701011001-0RH6NN"
title: "Synchronize Writer screen travel across rapid page keys"
result_summary: "Reveal Writer text page movements before the next page key"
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
  updated_at: "2027-01-01T10:01:41.955Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2027-01-01T10:06:34.519Z"
  updated_by: "CODER"
  note: "Passed 12 table and 6 viewport Chrome scenarios, 6 repeated rapid key runs, 24 Writer unit tests, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2027-01-01T10:06:35.049Z"
  updated_by: "EVALUATOR"
  note: "Reveal Writer text page movements before the next page key"
  evaluated_sha: "d8c4fdd12f8945760250d03b81f47c1270067b19"
  blueprint_digest: "4adfecdbc413dfbf941864499c0019339f3a3d54b26369023ce14afefbff12b2"
  evidence_refs:
    - ".agentplane/tasks/202701011001-0RH6NN/README.md"
    - ".agentplane/tasks/202701011001-0RH6NN/quality/20270101-100635049-recovery-context/quality-report.json"
    - ".agentplane/tasks/202701011001-0RH6NN/quality/20270101-100635049-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202701011001-0RH6NN/quality/20270101-100635049-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202701011001-0RH6NN/blueprint/resolved-snapshot.json"
    - "d8c4fdd12f8945760250d03b81f47c1270067b19"
  findings:
    - "Passed 12 table and 6 viewport Chrome scenarios, 6 repeated rapid key runs, 24 Writer unit tests, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
commit:
  hash: "d8c4fdd12f8945760250d03b81f47c1270067b19"
  message: "🐛 0RH6NN code: Reveal Writer text page movements before the next page key"
comments:
  -
    author: "CODER"
    body: "Start: Check rapid page keys against native cursor updates, reproduce with deterministic browser events, fix stale viewport reads and verify insertion targets."
  -
    author: "CODER"
    body: "Verified: Passed 12 table and 6 viewport Chrome scenarios, 6 repeated rapid key runs, 24 Writer unit tests, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
events:
  -
    type: "status"
    at: "2027-01-01T10:01:42.318Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Check rapid page keys against native cursor updates, reproduce with deterministic browser events, fix stale viewport reads and verify insertion targets."
  -
    type: "verify"
    at: "2027-01-01T10:06:34.519Z"
    author: "CODER"
    state: "ok"
    note: "Passed 12 table and 6 viewport Chrome scenarios, 6 repeated rapid key runs, 24 Writer unit tests, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
  -
    type: "status"
    at: "2027-01-01T10:07:41.419Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: Passed 12 table and 6 viewport Chrome scenarios, 6 repeated rapid key runs, 24 Writer unit tests, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
doc_version: 3
doc_updated_at: "2027-01-01T10:07:41.420Z"
doc_updated_by: "CODER"
description: "Investigate reversal before a paint in ordinary text and vertical cells, align cursor movement and scrolling with SwWrtShell and verify real insertion locations."
sections:
  Summary: |-
    Synchronize Writer screen travel across rapid page keys

    Investigate reversal before a paint in ordinary text and vertical cells, align cursor movement and scrolling with SwWrtShell and verify real insertion locations.
  Scope: |-
    - In scope: Investigate reversal before a paint in ordinary text and vertical cells, align cursor movement and scrolling with SwWrtShell and verify real insertion locations.
    - Out of scope: unrelated refactors not required for "Synchronize Writer screen travel across rapid page keys".
  Plan: "Check rapid page keys against native cursor updates, reproduce with deterministic browser events, fix stale viewport reads and verify insertion targets."
  Verify Steps: "Exercise same-frame page reversal and subsequent typing with targeted Chrome Writer tests in text and tables. Run scoped types, lint, formatting, build, diff and Writer geometry tests."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2027-01-01T10:06:34.519Z — VERIFY — ok

    By: CODER

    Note: Passed 12 table and 6 viewport Chrome scenarios, 6 repeated rapid key runs, 24 Writer unit tests, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2027-01-01T10:06:33.851Z, excerpt_hash=sha256:329912c9cace5f89455261db8f2665d1ce2b8edf602b33e2add261f2f2386a77

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202701011001-0RH6NN/blueprint/resolved-snapshot.json
    - old_digest: 4adfecdbc413dfbf941864499c0019339f3a3d54b26369023ce14afefbff12b2
    - current_digest: 4adfecdbc413dfbf941864499c0019339f3a3d54b26369023ce14afefbff12b2
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202701011001-0RH6NN

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202701011001-0RH6NN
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
    Compared pinned sw/source/uibase/wrtsh/move.cxx SwWrtShell::PushCursor and PopCursor with browser selection and visible area timing. No desktop execution.
    Command: cp .agentplane/tmp/playwright.local.config.ts apps/office/playwright.0RH6NN.config.ts
    Command: node_modules/.bin/playwright test --config apps/office/playwright.0RH6NN.config.ts --project writer --workers=1 --timeout=90000 writer-viewport.spec.ts writer-table-travel.spec.ts -g "before the next paint|restores a vertical-rl"
    Result: failed twice before fix. PageDown and PageUp in one browser task left the caret in AB07 instead of AB00 and inserted on another line in body text.
    Command: cd apps/office && ../../node_modules/.bin/vite build
    Command: node_modules/.bin/playwright test --config apps/office/playwright.0RH6NN.config.ts --project writer --workers=1 --timeout=90000 writer-viewport.spec.ts writer-table-travel.spec.ts -g "screen travel|Shift page selection|physical page shortcut"
    Command: node_modules/.bin/playwright test --config apps/office/playwright.0RH6NN.config.ts --project writer --workers=1 --timeout=90000 writer-viewport.spec.ts -g "before the next paint"
    Command: node_modules/.bin/playwright test --config apps/office/playwright.0RH6NN.config.ts --project writer --workers=1 --timeout=90000 writer-viewport.spec.ts writer-table-travel.spec.ts -g "before the next paint|Screen travel restores a" --repeat-each=2
    Command: node_modules/.bin/playwright test --config apps/office/playwright.0RH6NN.config.ts --project writer --workers=1 --timeout=90000 writer-viewport.spec.ts -g "screen travel|physical page shortcut|visible line in place"
    Command: cd apps/office && npm run test:writer -- writer-cursor-reveal.test.ts writer-geometry.test.ts --maxWorkers=1 --testTimeout=120000
    Command: git diff --check && node_modules/.bin/eslint apps/office/src/sw/browser/editor/browser-writer-edit-window.ts apps/office/src/sw/browser/presentation/writer-cursor-reveal.ts apps/office/e2e/writer-table-travel.spec.ts apps/office/e2e/writer-viewport.spec.ts apps/office/test-support/writer-page-keys.ts && node_modules/.bin/prettier --check apps/office/src/sw/browser/editor/browser-writer-edit-window.ts apps/office/src/sw/browser/presentation/writer-cursor-reveal.ts apps/office/e2e/writer-table-travel.spec.ts apps/office/e2e/writer-viewport.spec.ts apps/office/test-support/writer-page-keys.ts
    Command: node -e 'const ts=require("typescript"), path=require("path"), cf=ts.readConfigFile("apps/office/tsconfig.json",ts.sys.readFile), config=ts.parseJsonConfigFileContent(cf.config,ts.sys,path.resolve("apps/office")), names=process.argv.slice(1).map(f=>path.resolve(f)), prog=ts.createProgram([...names,"apps/office/src/test/setup.ts",...config.fileNames.filter(x=>x.endsWith(".d.ts"))],{...config.options,types:[...config.options.types,"node"],noEmit:true}); for(const n of names){const f=prog.getSourceFile(n);for(const d of [...prog.getSyntacticDiagnostics(f),...prog.getSemanticDiagnostics(f)]){console.log(n,d.code,ts.flattenDiagnosticMessageText(d.messageText," "));process.exitCode=1}}' apps/office/src/sw/browser/editor/browser-writer-edit-window.ts apps/office/src/sw/browser/presentation/writer-cursor-reveal.ts apps/office/e2e/writer-table-travel.spec.ts apps/office/e2e/writer-viewport.spec.ts apps/office/test-support/writer-page-keys.ts
    Result: after change all 12 table cases passed. One body assertion assumed ArrowRight after Ctrl+Home established offset 1, but tracing measured 0 even before page travel. Used End and asserted the nonzero starting and final offsets independently. All 6 viewport tests and 6 rapid key repetitions passed, as did unit and static checks. Investigate initial arrow separately. Temporary config and tracing removed.
id_source: "generated"
---
## Summary

Synchronize Writer screen travel across rapid page keys

Investigate reversal before a paint in ordinary text and vertical cells, align cursor movement and scrolling with SwWrtShell and verify real insertion locations.

## Scope

- In scope: Investigate reversal before a paint in ordinary text and vertical cells, align cursor movement and scrolling with SwWrtShell and verify real insertion locations.
- Out of scope: unrelated refactors not required for "Synchronize Writer screen travel across rapid page keys".

## Plan

Check rapid page keys against native cursor updates, reproduce with deterministic browser events, fix stale viewport reads and verify insertion targets.

## Verify Steps

Exercise same-frame page reversal and subsequent typing with targeted Chrome Writer tests in text and tables. Run scoped types, lint, formatting, build, diff and Writer geometry tests.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2027-01-01T10:06:34.519Z — VERIFY — ok

By: CODER

Note: Passed 12 table and 6 viewport Chrome scenarios, 6 repeated rapid key runs, 24 Writer unit tests, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2027-01-01T10:06:33.851Z, excerpt_hash=sha256:329912c9cace5f89455261db8f2665d1ce2b8edf602b33e2add261f2f2386a77

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202701011001-0RH6NN/blueprint/resolved-snapshot.json
- old_digest: 4adfecdbc413dfbf941864499c0019339f3a3d54b26369023ce14afefbff12b2
- current_digest: 4adfecdbc413dfbf941864499c0019339f3a3d54b26369023ce14afefbff12b2
- route_changed: no
- safe_command: agentplane blueprint snapshot 202701011001-0RH6NN

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202701011001-0RH6NN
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

Compared pinned sw/source/uibase/wrtsh/move.cxx SwWrtShell::PushCursor and PopCursor with browser selection and visible area timing. No desktop execution.
Command: cp .agentplane/tmp/playwright.local.config.ts apps/office/playwright.0RH6NN.config.ts
Command: node_modules/.bin/playwright test --config apps/office/playwright.0RH6NN.config.ts --project writer --workers=1 --timeout=90000 writer-viewport.spec.ts writer-table-travel.spec.ts -g "before the next paint|restores a vertical-rl"
Result: failed twice before fix. PageDown and PageUp in one browser task left the caret in AB07 instead of AB00 and inserted on another line in body text.
Command: cd apps/office && ../../node_modules/.bin/vite build
Command: node_modules/.bin/playwright test --config apps/office/playwright.0RH6NN.config.ts --project writer --workers=1 --timeout=90000 writer-viewport.spec.ts writer-table-travel.spec.ts -g "screen travel|Shift page selection|physical page shortcut"
Command: node_modules/.bin/playwright test --config apps/office/playwright.0RH6NN.config.ts --project writer --workers=1 --timeout=90000 writer-viewport.spec.ts -g "before the next paint"
Command: node_modules/.bin/playwright test --config apps/office/playwright.0RH6NN.config.ts --project writer --workers=1 --timeout=90000 writer-viewport.spec.ts writer-table-travel.spec.ts -g "before the next paint|Screen travel restores a" --repeat-each=2
Command: node_modules/.bin/playwright test --config apps/office/playwright.0RH6NN.config.ts --project writer --workers=1 --timeout=90000 writer-viewport.spec.ts -g "screen travel|physical page shortcut|visible line in place"
Command: cd apps/office && npm run test:writer -- writer-cursor-reveal.test.ts writer-geometry.test.ts --maxWorkers=1 --testTimeout=120000
Command: git diff --check && node_modules/.bin/eslint apps/office/src/sw/browser/editor/browser-writer-edit-window.ts apps/office/src/sw/browser/presentation/writer-cursor-reveal.ts apps/office/e2e/writer-table-travel.spec.ts apps/office/e2e/writer-viewport.spec.ts apps/office/test-support/writer-page-keys.ts && node_modules/.bin/prettier --check apps/office/src/sw/browser/editor/browser-writer-edit-window.ts apps/office/src/sw/browser/presentation/writer-cursor-reveal.ts apps/office/e2e/writer-table-travel.spec.ts apps/office/e2e/writer-viewport.spec.ts apps/office/test-support/writer-page-keys.ts
Command: node -e 'const ts=require("typescript"), path=require("path"), cf=ts.readConfigFile("apps/office/tsconfig.json",ts.sys.readFile), config=ts.parseJsonConfigFileContent(cf.config,ts.sys,path.resolve("apps/office")), names=process.argv.slice(1).map(f=>path.resolve(f)), prog=ts.createProgram([...names,"apps/office/src/test/setup.ts",...config.fileNames.filter(x=>x.endsWith(".d.ts"))],{...config.options,types:[...config.options.types,"node"],noEmit:true}); for(const n of names){const f=prog.getSourceFile(n);for(const d of [...prog.getSyntacticDiagnostics(f),...prog.getSemanticDiagnostics(f)]){console.log(n,d.code,ts.flattenDiagnosticMessageText(d.messageText," "));process.exitCode=1}}' apps/office/src/sw/browser/editor/browser-writer-edit-window.ts apps/office/src/sw/browser/presentation/writer-cursor-reveal.ts apps/office/e2e/writer-table-travel.spec.ts apps/office/e2e/writer-viewport.spec.ts apps/office/test-support/writer-page-keys.ts
Result: after change all 12 table cases passed. One body assertion assumed ArrowRight after Ctrl+Home established offset 1, but tracing measured 0 even before page travel. Used End and asserted the nonzero starting and final offsets independently. All 6 viewport tests and 6 rapid key repetitions passed, as did unit and static checks. Investigate initial arrow separately. Temporary config and tracing removed.

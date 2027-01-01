---
id: "202701011347-74NXJS"
title: "Audit Writer arrow travel after rectangular cell selection"
result_summary: "verify Writer arrow travel after dragging across cells"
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
  updated_at: "2027-01-01T13:48:45.669Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2027-01-01T13:51:21.894Z"
  updated_by: "CODER"
  note: "Passed 29 focused Writer units and 16 Chrome cases, Vite, scoped TypeScript, ESLint, Prettier and diff checks."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2027-01-01T13:51:22.429Z"
  updated_by: "EVALUATOR"
  note: "verify Writer arrow travel after dragging across cells"
  evaluated_sha: "4a2a7cc8952914cdc12fa1bf91c0087e5079122d"
  blueprint_digest: "9003560a631b553f3400b097d6e1bfa757c0c01de3a06339ad146fc86c6f601b"
  evidence_refs:
    - ".agentplane/tasks/202701011347-74NXJS/README.md"
    - ".agentplane/tasks/202701011347-74NXJS/quality/20270101-135122429-recovery-context/quality-report.json"
    - ".agentplane/tasks/202701011347-74NXJS/quality/20270101-135122429-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202701011347-74NXJS/quality/20270101-135122429-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202701011347-74NXJS/blueprint/resolved-snapshot.json"
    - "4a2a7cc8952914cdc12fa1bf91c0087e5079122d"
  findings:
    - "Passed 29 focused Writer units and 16 Chrome cases, Vite, scoped TypeScript, ESLint, Prettier and diff checks."
commit:
  hash: "4a2a7cc8952914cdc12fa1bf91c0087e5079122d"
  message: "🧪 74NXJS code: verify Writer arrow travel after dragging across cells"
comments:
  -
    author: "CODER"
    body: "Start: Verify release at the active endpoint and subsequent typing after four arrow directions, correct demonstrated differences and guard against selection loss."
  -
    author: "CODER"
    body: "Verified: Passed 29 focused Writer units and 16 Chrome cases, Vite, scoped TypeScript, ESLint, Prettier and diff checks."
events:
  -
    type: "status"
    at: "2027-01-01T13:48:46.031Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Verify release at the active endpoint and subsequent typing after four arrow directions, correct demonstrated differences and guard against selection loss."
  -
    type: "verify"
    at: "2027-01-01T13:51:21.894Z"
    author: "CODER"
    state: "ok"
    note: "Passed 29 focused Writer units and 16 Chrome cases, Vite, scoped TypeScript, ESLint, Prettier and diff checks."
  -
    type: "status"
    at: "2027-01-01T13:51:51.405Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: Passed 29 focused Writer units and 16 Chrome cases, Vite, scoped TypeScript, ESLint, Prettier and diff checks."
doc_version: 3
doc_updated_at: "2027-01-01T13:51:51.406Z"
doc_updated_by: "CODER"
description: "Compare existing unmodified arrow key behavior after drag selection with pinned Writer and fix verified discrepancies. Check cursor and subsequent typing in focused tests."
sections:
  Summary: |-
    Audit Writer arrow travel after rectangular cell selection

    Compare existing unmodified arrow key behavior after drag selection with pinned Writer and fix verified discrepancies. Check cursor and subsequent typing in focused tests.
  Scope: "Existing Writer arrow travel immediately after selecting multiple cells with the mouse, in both directions."
  Plan: "Verify release at the active endpoint and subsequent typing after four arrow directions, correct demonstrated differences and guard against selection loss."
  Verify Steps: "Compare native MoveCursor and KillPams. Focused Chrome and Writer Vitest tests, scoped TypeScript, lint, format, build and diff checks."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2027-01-01T13:51:21.894Z — VERIFY — ok

    By: CODER

    Note: Passed 29 focused Writer units and 16 Chrome cases, Vite, scoped TypeScript, ESLint, Prettier and diff checks.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2027-01-01T13:51:21.202Z, excerpt_hash=sha256:eee40f5da7b702b5030fdc5e55d63be215234d05b2ab87a734e8cb50e2f44e64

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202701011347-74NXJS/blueprint/resolved-snapshot.json
    - old_digest: 9003560a631b553f3400b097d6e1bfa757c0c01de3a06339ad146fc86c6f601b
    - current_digest: 9003560a631b553f3400b097d6e1bfa757c0c01de3a06339ad146fc86c6f601b
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202701011347-74NXJS

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202701011347-74NXJS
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
    Scope: Unmodified arrows after mouse selection. Native sw/source/uibase/wrtsh/move.cxx ShellMoveCursor and MoveCursor clear the selection before stepping. In sw/source/core/crsr/crsrsh.cxx KillPams keeps the table cursor point. Compared browser typing after travel from either direction and offsets 0 and 2 against those source paths. No desktop executable comparison.
    Command: cp .agentplane/tmp/playwright.local.config.ts apps/office/playwright.74NXJS.config.ts
    Command: node_modules/.bin/playwright test --config apps/office/playwright.74NXJS.config.ts --project writer --workers=1 --timeout=35000 writer-table-navigation.spec.ts writer-table-travel.spec.ts -g "arrow releases dragged cells"
    Command: node_modules/.bin/playwright test --config apps/office/playwright.74NXJS.config.ts --project writer --workers=1 --timeout=35000 writer-table-navigation.spec.ts writer-table-travel.spec.ts -g "arrow releases at"
    Command: cd apps/office && ../../node_modules/.bin/vite build
    Command: git diff --check && node_modules/.bin/eslint apps/office/e2e/writer-table-navigation.spec.ts && node_modules/.bin/prettier --check apps/office/e2e/writer-table-navigation.spec.ts
    Command: node -e 'const ts=require("typescript"), path=require("path"), cf=ts.readConfigFile("apps/office/tsconfig.json",ts.sys.readFile), config=ts.parseJsonConfigFileContent(cf.config,ts.sys,path.resolve("apps/office")), names=process.argv.slice(1).map(f=>path.resolve(f)), prog=ts.createProgram([...names,"apps/office/src/test/setup.ts",...config.fileNames.filter(x=>x.endsWith(".d.ts"))],{...config.options,types:[...config.options.types,"node"],noEmit:true}); for(const n of names){const f=prog.getSourceFile(n);for(const d of [...prog.getSyntacticDiagnostics(f),...prog.getSemanticDiagnostics(f)]){console.log(n,d.code,ts.flattenDiagnosticMessageText(d.messageText," "));process.exitCode=1}}' apps/office/e2e/writer-table-navigation.spec.ts
    Command: cd apps/office && npm run test:writer -- writer-geometry.test.ts writer-table-geometry.test.ts native-table-cursor-rings.test.tsx native-table-cursor-stack.test.ts --maxWorkers=1 --testTimeout=120000
    Command: node_modules/.bin/playwright test --config apps/office/playwright.74NXJS.config.ts --project writer --workers=1 --timeout=35000 writer-table-navigation.spec.ts writer-table-travel.spec.ts -g "arrow releases dragged cells|arrow releases at|table arrows retain column|Shift arrows extend a box|a mouse drag back|Shift travel preserves the single box"
    Result: pass. Evidence: 12 new cases passed before and after formatting. No runtime divergence demonstrated. Vite build, scoped TypeScript, lint, format and diff checks clean. 29 unit and 16 browser cases passed including adjacent Shift and reversal paths.
id_source: "generated"
---
## Summary

Audit Writer arrow travel after rectangular cell selection

Compare existing unmodified arrow key behavior after drag selection with pinned Writer and fix verified discrepancies. Check cursor and subsequent typing in focused tests.

## Scope

Existing Writer arrow travel immediately after selecting multiple cells with the mouse, in both directions.

## Plan

Verify release at the active endpoint and subsequent typing after four arrow directions, correct demonstrated differences and guard against selection loss.

## Verify Steps

Compare native MoveCursor and KillPams. Focused Chrome and Writer Vitest tests, scoped TypeScript, lint, format, build and diff checks.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2027-01-01T13:51:21.894Z — VERIFY — ok

By: CODER

Note: Passed 29 focused Writer units and 16 Chrome cases, Vite, scoped TypeScript, ESLint, Prettier and diff checks.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2027-01-01T13:51:21.202Z, excerpt_hash=sha256:eee40f5da7b702b5030fdc5e55d63be215234d05b2ab87a734e8cb50e2f44e64

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202701011347-74NXJS/blueprint/resolved-snapshot.json
- old_digest: 9003560a631b553f3400b097d6e1bfa757c0c01de3a06339ad146fc86c6f601b
- current_digest: 9003560a631b553f3400b097d6e1bfa757c0c01de3a06339ad146fc86c6f601b
- route_changed: no
- safe_command: agentplane blueprint snapshot 202701011347-74NXJS

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202701011347-74NXJS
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

Scope: Unmodified arrows after mouse selection. Native sw/source/uibase/wrtsh/move.cxx ShellMoveCursor and MoveCursor clear the selection before stepping. In sw/source/core/crsr/crsrsh.cxx KillPams keeps the table cursor point. Compared browser typing after travel from either direction and offsets 0 and 2 against those source paths. No desktop executable comparison.
Command: cp .agentplane/tmp/playwright.local.config.ts apps/office/playwright.74NXJS.config.ts
Command: node_modules/.bin/playwright test --config apps/office/playwright.74NXJS.config.ts --project writer --workers=1 --timeout=35000 writer-table-navigation.spec.ts writer-table-travel.spec.ts -g "arrow releases dragged cells"
Command: node_modules/.bin/playwright test --config apps/office/playwright.74NXJS.config.ts --project writer --workers=1 --timeout=35000 writer-table-navigation.spec.ts writer-table-travel.spec.ts -g "arrow releases at"
Command: cd apps/office && ../../node_modules/.bin/vite build
Command: git diff --check && node_modules/.bin/eslint apps/office/e2e/writer-table-navigation.spec.ts && node_modules/.bin/prettier --check apps/office/e2e/writer-table-navigation.spec.ts
Command: node -e 'const ts=require("typescript"), path=require("path"), cf=ts.readConfigFile("apps/office/tsconfig.json",ts.sys.readFile), config=ts.parseJsonConfigFileContent(cf.config,ts.sys,path.resolve("apps/office")), names=process.argv.slice(1).map(f=>path.resolve(f)), prog=ts.createProgram([...names,"apps/office/src/test/setup.ts",...config.fileNames.filter(x=>x.endsWith(".d.ts"))],{...config.options,types:[...config.options.types,"node"],noEmit:true}); for(const n of names){const f=prog.getSourceFile(n);for(const d of [...prog.getSyntacticDiagnostics(f),...prog.getSemanticDiagnostics(f)]){console.log(n,d.code,ts.flattenDiagnosticMessageText(d.messageText," "));process.exitCode=1}}' apps/office/e2e/writer-table-navigation.spec.ts
Command: cd apps/office && npm run test:writer -- writer-geometry.test.ts writer-table-geometry.test.ts native-table-cursor-rings.test.tsx native-table-cursor-stack.test.ts --maxWorkers=1 --testTimeout=120000
Command: node_modules/.bin/playwright test --config apps/office/playwright.74NXJS.config.ts --project writer --workers=1 --timeout=35000 writer-table-navigation.spec.ts writer-table-travel.spec.ts -g "arrow releases dragged cells|arrow releases at|table arrows retain column|Shift arrows extend a box|a mouse drag back|Shift travel preserves the single box"
Result: pass. Evidence: 12 new cases passed before and after formatting. No runtime divergence demonstrated. Vite build, scoped TypeScript, lint, format and diff checks clean. 29 unit and 16 browser cases passed including adjacent Shift and reversal paths.

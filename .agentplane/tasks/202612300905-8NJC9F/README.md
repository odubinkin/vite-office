---
id: "202612300905-8NJC9F"
title: "Match Calc position box input and single-cell travel to upstream"
result_summary: "Match Calc position box validation and same-cell cursor travel"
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
  updated_at: "2026-12-30T09:05:53.433Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-12-30T09:10:13.190Z"
  updated_by: "CODER"
  note: "Passed 31 targeted Calc tests and 13 Chrome cases including two repeated panel checks, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-12-30T09:10:13.721Z"
  updated_by: "EVALUATOR"
  note: "Match Calc position box validation and same-cell cursor travel"
  evaluated_sha: "c06cb87ad5d277d45fa9ce9372cdf29a8120750a"
  blueprint_digest: "f72e9cf93451a079a85ecde2d48f520199fa2f63587f02ccc232f05a3d7d3cee"
  evidence_refs:
    - ".agentplane/tasks/202612300905-8NJC9F/README.md"
    - ".agentplane/tasks/202612300905-8NJC9F/quality/20261230-091013721-recovery-context/quality-report.json"
    - ".agentplane/tasks/202612300905-8NJC9F/quality/20261230-091013721-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202612300905-8NJC9F/quality/20261230-091013721-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202612300905-8NJC9F/blueprint/resolved-snapshot.json"
    - "c06cb87ad5d277d45fa9ce9372cdf29a8120750a"
  findings:
    - "Passed 31 targeted Calc tests and 13 Chrome cases including two repeated panel checks, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
commit:
  hash: "c06cb87ad5d277d45fa9ce9372cdf29a8120750a"
  message: "🐛 8NJC9F code: Match Calc position box validation and same-cell cursor travel"
comments:
  -
    author: "CODER"
    body: "Start: Check Calc name box and keyboard travel."
  -
    author: "CODER"
    body: "Verified: Passed 31 targeted Calc tests and 13 Chrome cases including two repeated panel checks, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
events:
  -
    type: "status"
    at: "2026-12-30T09:05:53.827Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Check Calc name box and keyboard travel."
  -
    type: "verify"
    at: "2026-12-30T09:10:13.190Z"
    author: "CODER"
    state: "ok"
    note: "Passed 31 targeted Calc tests and 13 Chrome cases including two repeated panel checks, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
  -
    type: "status"
    at: "2026-12-30T09:11:21.154Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: Passed 31 targeted Calc tests and 13 Chrome cases including two repeated panel checks, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
doc_version: 3
doc_updated_at: "2026-12-30T09:11:21.154Z"
doc_updated_by: "CODER"
description: "Verify existing Calc position input, rejection and keyboard travel after direct jumps against the pinned native view. Repair confirmed mismatches and cover with focused tests."
sections:
  Summary: |-
    Match Calc position box input and single-cell travel to upstream

    Verify existing Calc position input, rejection and keyboard travel after direct jumps against the pinned native view. Repair confirmed mismatches and cover with focused tests.
  Scope: |-
    - In scope: Verify existing Calc position input, rejection and keyboard travel after direct jumps against the pinned native view. Repair confirmed mismatches and cover with focused tests.
    - Out of scope: unrelated refactors not required for "Match Calc position box input and single-cell travel to upstream".
  Plan: "Compare Calc position input, invalid addresses and single-cell jumps with upstream. Reproduce and repair navigation and selection differences in existing commands."
  Verify Steps: "Compare pinned Calc sources. Run targeted Calc navigation tests and Chrome grid scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-12-30T09:10:13.190Z — VERIFY — ok

    By: CODER

    Note: Passed 31 targeted Calc tests and 13 Chrome cases including two repeated panel checks, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-30T09:10:12.501Z, excerpt_hash=sha256:52ddea57b805bafb1af83a49aa167b395197de5bdaae9814001dacfcd09762b2

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612300905-8NJC9F/blueprint/resolved-snapshot.json
    - old_digest: f72e9cf93451a079a85ecde2d48f520199fa2f63587f02ccc232f05a3d7d3cee
    - current_digest: f72e9cf93451a079a85ecde2d48f520199fa2f63587f02ccc232f05a3d7d3cee
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202612300905-8NJC9F

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202612300905-8NJC9F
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
    Scope: Calc position box input and grid navigation. Compared pinned sc/source/ui/app/inputwin.cxx ScPosWnd::DoEnter, sc/inc/globstr.hrc, tabview2.cxx ErrorMessage, tabvwsh3.cxx SID_CURRENTCELL, tabview3.cxx MoveCursorAbs and SetCursor, select.cxx SetCursorAtCell. Source comparison without desktop execution.
    Command: cp .agentplane/tmp/playwright.local.config.ts apps/office/playwright.8NJC9F.config.ts
    Command: node_modules/.bin/playwright test --config apps/office/playwright.8NJC9F.config.ts --project calc --workers=1 --timeout=60000 calc/name-box.spec.ts -g "Name Box (preserves|reports|sets)"
    Result: fail before fix. Enter landed at C4 instead of B4. Vertical Ctrl+End was 229px off center. Invalid input did not open the expected informational dialog.
    Command: cd apps/office && ../../node_modules/.bin/vite build
    Command: node_modules/.bin/playwright test --config apps/office/playwright.8NJC9F.config.ts --project calc --workers=1 --timeout=60000 calc/name-box.spec.ts calc/cell-selection.spec.ts -g "Name Box|active formula line|Tab origin|original input column|follows Ctrl|cycles a marked merge"
    Command: cd apps/office && npm run test:calc -- calc-workbench.test.tsx calc-view-controller.test.ts calc-input-traversal.test.tsx --maxWorkers=1 --testTimeout=120000
    Command: node_modules/.bin/playwright test --config apps/office/playwright.8NJC9F.config.ts --project calc --workers=1 --timeout=60000 calc/name-box.spec.ts -g "Name Box reports"
    Command: git diff --check && node_modules/.bin/eslint apps/office/src/sc/browser/controller/calc-name-box.ts apps/office/src/sc/browser/controller/calc-view-controller.ts apps/office/src/sc/browser/presentation/ScPosWnd.tsx apps/office/src/sc/browser/presentation/calc-workbench.tsx apps/office/src/sc/browser/presentation/calc-workbench.test.tsx apps/office/e2e/calc/name-box.spec.ts apps/office/src/sc/browser/controller/calc-cursor-selection.ts --max-warnings 0 && node_modules/.bin/prettier --check apps/office/src/sc/browser/controller/calc-name-box.ts apps/office/src/sc/browser/controller/calc-view-controller.ts apps/office/src/sc/browser/presentation/ScPosWnd.tsx apps/office/src/sc/browser/presentation/calc-workbench.tsx apps/office/src/sc/browser/presentation/calc-workbench.test.tsx apps/office/e2e/calc/name-box.spec.ts apps/office/src/sc/browser/controller/calc-cursor-selection.ts
    Command: node -e 'const ts=require("typescript"), path=require("path"), cf=ts.readConfigFile("apps/office/tsconfig.json",ts.sys.readFile), config=ts.parseJsonConfigFileContent(cf.config,ts.sys,path.resolve("apps/office")), names=process.argv.slice(1).map(f=>path.resolve(f)), prog=ts.createProgram([...names,"apps/office/src/test/setup.ts",...config.fileNames.filter(x=>x.endsWith(".d.ts"))],{...config.options,types:[...config.options.types,"node"],noEmit:true}); for(const n of names){const f=prog.getSourceFile(n);for(const d of [...prog.getSyntacticDiagnostics(f),...prog.getSemanticDiagnostics(f)]){console.log(n,d.code,ts.flattenDiagnosticMessageText(d.messageText," "));process.exitCode=1}}' apps/office/src/sc/browser/controller/calc-name-box.ts apps/office/src/sc/browser/controller/calc-view-controller.ts apps/office/src/sc/browser/presentation/ScPosWnd.tsx apps/office/src/sc/browser/presentation/calc-workbench.tsx apps/office/src/sc/browser/presentation/calc-workbench.test.tsx apps/office/e2e/calc/name-box.spec.ts apps/office/src/sc/browser/controller/calc-cursor-selection.ts
    Result: pass. Checked Tab origin on same and changed addresses, Ctrl+End, invalid names and disjoint selections, modal focus and dismissal with Enter and Escape, white opaque panels and compact viewport fit. Removed the temporary Chrome config.
id_source: "generated"
---
## Summary

Match Calc position box input and single-cell travel to upstream

Verify existing Calc position input, rejection and keyboard travel after direct jumps against the pinned native view. Repair confirmed mismatches and cover with focused tests.

## Scope

- In scope: Verify existing Calc position input, rejection and keyboard travel after direct jumps against the pinned native view. Repair confirmed mismatches and cover with focused tests.
- Out of scope: unrelated refactors not required for "Match Calc position box input and single-cell travel to upstream".

## Plan

Compare Calc position input, invalid addresses and single-cell jumps with upstream. Reproduce and repair navigation and selection differences in existing commands.

## Verify Steps

Compare pinned Calc sources. Run targeted Calc navigation tests and Chrome grid scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-12-30T09:10:13.190Z — VERIFY — ok

By: CODER

Note: Passed 31 targeted Calc tests and 13 Chrome cases including two repeated panel checks, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-30T09:10:12.501Z, excerpt_hash=sha256:52ddea57b805bafb1af83a49aa167b395197de5bdaae9814001dacfcd09762b2

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612300905-8NJC9F/blueprint/resolved-snapshot.json
- old_digest: f72e9cf93451a079a85ecde2d48f520199fa2f63587f02ccc232f05a3d7d3cee
- current_digest: f72e9cf93451a079a85ecde2d48f520199fa2f63587f02ccc232f05a3d7d3cee
- route_changed: no
- safe_command: agentplane blueprint snapshot 202612300905-8NJC9F

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202612300905-8NJC9F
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

Scope: Calc position box input and grid navigation. Compared pinned sc/source/ui/app/inputwin.cxx ScPosWnd::DoEnter, sc/inc/globstr.hrc, tabview2.cxx ErrorMessage, tabvwsh3.cxx SID_CURRENTCELL, tabview3.cxx MoveCursorAbs and SetCursor, select.cxx SetCursorAtCell. Source comparison without desktop execution.
Command: cp .agentplane/tmp/playwright.local.config.ts apps/office/playwright.8NJC9F.config.ts
Command: node_modules/.bin/playwright test --config apps/office/playwright.8NJC9F.config.ts --project calc --workers=1 --timeout=60000 calc/name-box.spec.ts -g "Name Box (preserves|reports|sets)"
Result: fail before fix. Enter landed at C4 instead of B4. Vertical Ctrl+End was 229px off center. Invalid input did not open the expected informational dialog.
Command: cd apps/office && ../../node_modules/.bin/vite build
Command: node_modules/.bin/playwright test --config apps/office/playwright.8NJC9F.config.ts --project calc --workers=1 --timeout=60000 calc/name-box.spec.ts calc/cell-selection.spec.ts -g "Name Box|active formula line|Tab origin|original input column|follows Ctrl|cycles a marked merge"
Command: cd apps/office && npm run test:calc -- calc-workbench.test.tsx calc-view-controller.test.ts calc-input-traversal.test.tsx --maxWorkers=1 --testTimeout=120000
Command: node_modules/.bin/playwright test --config apps/office/playwright.8NJC9F.config.ts --project calc --workers=1 --timeout=60000 calc/name-box.spec.ts -g "Name Box reports"
Command: git diff --check && node_modules/.bin/eslint apps/office/src/sc/browser/controller/calc-name-box.ts apps/office/src/sc/browser/controller/calc-view-controller.ts apps/office/src/sc/browser/presentation/ScPosWnd.tsx apps/office/src/sc/browser/presentation/calc-workbench.tsx apps/office/src/sc/browser/presentation/calc-workbench.test.tsx apps/office/e2e/calc/name-box.spec.ts apps/office/src/sc/browser/controller/calc-cursor-selection.ts --max-warnings 0 && node_modules/.bin/prettier --check apps/office/src/sc/browser/controller/calc-name-box.ts apps/office/src/sc/browser/controller/calc-view-controller.ts apps/office/src/sc/browser/presentation/ScPosWnd.tsx apps/office/src/sc/browser/presentation/calc-workbench.tsx apps/office/src/sc/browser/presentation/calc-workbench.test.tsx apps/office/e2e/calc/name-box.spec.ts apps/office/src/sc/browser/controller/calc-cursor-selection.ts
Command: node -e 'const ts=require("typescript"), path=require("path"), cf=ts.readConfigFile("apps/office/tsconfig.json",ts.sys.readFile), config=ts.parseJsonConfigFileContent(cf.config,ts.sys,path.resolve("apps/office")), names=process.argv.slice(1).map(f=>path.resolve(f)), prog=ts.createProgram([...names,"apps/office/src/test/setup.ts",...config.fileNames.filter(x=>x.endsWith(".d.ts"))],{...config.options,types:[...config.options.types,"node"],noEmit:true}); for(const n of names){const f=prog.getSourceFile(n);for(const d of [...prog.getSyntacticDiagnostics(f),...prog.getSemanticDiagnostics(f)]){console.log(n,d.code,ts.flattenDiagnosticMessageText(d.messageText," "));process.exitCode=1}}' apps/office/src/sc/browser/controller/calc-name-box.ts apps/office/src/sc/browser/controller/calc-view-controller.ts apps/office/src/sc/browser/presentation/ScPosWnd.tsx apps/office/src/sc/browser/presentation/calc-workbench.tsx apps/office/src/sc/browser/presentation/calc-workbench.test.tsx apps/office/e2e/calc/name-box.spec.ts apps/office/src/sc/browser/controller/calc-cursor-selection.ts
Result: pass. Checked Tab origin on same and changed addresses, Ctrl+End, invalid names and disjoint selections, modal focus and dismissal with Enter and Escape, white opaque panels and compact viewport fit. Removed the temporary Chrome config.

---
id: "202612300207-ZB1RAK"
title: "Preserve Writer merged cell traversal across text edits"
result_summary: "Keep Writer merged cell traversal on the same row through text edits and replay"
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
  updated_at: "2026-12-30T02:07:34.334Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-12-30T02:10:03.806Z"
  updated_by: "CODER"
  note: "Passed 2535 targeted Writer tests, 12 Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-12-30T02:10:04.331Z"
  updated_by: "EVALUATOR"
  note: "Keep Writer merged cell traversal on the same row through text edits and replay"
  evaluated_sha: "cc1e47c1e837c4820cf8bc94864f9ef52da647a8"
  blueprint_digest: "91c1a6c5f3a4db4d1deaa1675aa3cde89725a40d928af8ec8ed0d6d7ca84d145"
  evidence_refs:
    - ".agentplane/tasks/202612300207-ZB1RAK/README.md"
    - ".agentplane/tasks/202612300207-ZB1RAK/quality/20261230-021004331-recovery-context/quality-report.json"
    - ".agentplane/tasks/202612300207-ZB1RAK/quality/20261230-021004331-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202612300207-ZB1RAK/quality/20261230-021004331-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202612300207-ZB1RAK/blueprint/resolved-snapshot.json"
    - "cc1e47c1e837c4820cf8bc94864f9ef52da647a8"
  findings:
    - "Passed 2535 targeted Writer tests, 12 Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
commit:
  hash: "cc1e47c1e837c4820cf8bc94864f9ef52da647a8"
  message: "🐛 ZB1RAK code: Keep Writer merged cell traversal on the same row through text edits and replay"
comments:
  -
    author: "CODER"
    body: "Start: Audit keyboard travel after editing merged Writer cells and replaying text history."
  -
    author: "CODER"
    body: "Verified: Passed 2535 targeted Writer tests, 12 Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
events:
  -
    type: "status"
    at: "2026-12-30T02:07:34.688Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Audit keyboard travel after editing merged Writer cells and replaying text history."
  -
    type: "verify"
    at: "2026-12-30T02:10:03.806Z"
    author: "CODER"
    state: "ok"
    note: "Passed 2535 targeted Writer tests, 12 Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
  -
    type: "status"
    at: "2026-12-30T02:10:55.771Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: Passed 2535 targeted Writer tests, 12 Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
doc_version: 3
doc_updated_at: "2026-12-30T02:10:55.772Z"
doc_updated_by: "CODER"
description: "Audit connected Writer text insertion and deletion and subsequent keyboard navigation and history in merged cells, compare upstream and correct confirmed discrepancies."
sections:
  Summary: |-
    Preserve Writer merged cell traversal across text edits

    Audit connected Writer text insertion and deletion and subsequent keyboard navigation and history in merged cells, compare upstream and correct confirmed discrepancies.
  Scope: |-
    - In scope: Audit connected Writer text insertion and deletion and subsequent keyboard navigation and history in merged cells, compare upstream and correct confirmed discrepancies.
    - Out of scope: unrelated refactors not required for "Preserve Writer merged cell traversal across text edits".
  Plan: "Trace Writer text editing from a covered position through history and cell navigation. Reproduce failed transitions, fix confirmed differences and guard direct master navigation."
  Verify Steps: "Compare pinned Writer cursor and edit sources. Run targeted Writer editing and table tests and Chrome traversal scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-12-30T02:10:03.806Z — VERIFY — ok

    By: CODER

    Note: Passed 2535 targeted Writer tests, 12 Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-30T02:10:03.154Z, excerpt_hash=sha256:db82abb04f459f3733303a383c96ee470d1eafa136cecf14a4ab184598cb7baf

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612300207-ZB1RAK/blueprint/resolved-snapshot.json
    - old_digest: 91c1a6c5f3a4db4d1deaa1675aa3cde89725a40d928af8ec8ed0d6d7ca84d145
    - current_digest: 91c1a6c5f3a4db4d1deaa1675aa3cde89725a40d928af8ec8ed0d6d7ca84d145
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202612300207-ZB1RAK

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202612300207-ZB1RAK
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
    Command: node_modules/.bin/playwright test --config apps/office/playwright.ZB1RAK.config.ts --project writer --workers=1 --timeout=35000 writer-table-travel.spec.ts -g "merged cell text|final covered"
    Command: cd apps/office && npm run test:writer -- native-table-traversal -t "merged cell text" --maxWorkers=1 --testTimeout=120000
    Result: fail before fix. Chrome reached Right0 instead of Right1. Both edits reset the signed offset to zero.
    Command: cd apps/office && ../../node_modules/.bin/vite build
    Command: node_modules/.bin/playwright test --config apps/office/playwright.ZB1RAK.config.ts --project writer --workers=1 --timeout=35000 writer-table-travel.spec.ts -g "merged cell text|final covered|Tab traverses|Tab and Shift Tab|Writer Tab|after Tab|resume the covered|paragraph arrows skip a covered"
    Command: cd apps/office && npm run test:writer -- native-table-traversal native-table-shell-owner native-insert-table-history native-table-selection-ownership undobj.test native-table-editing native-selected-insertion native-shell-insert-modes wrtsh1.test --maxWorkers=1 --testTimeout=120000
    Command: cd apps/office && npm run test:writer -- native-table-traversal -t "merged cell text" --maxWorkers=1 --testTimeout=120000
    Command: git diff --check && node_modules/.bin/eslint apps/office/src/sw/source/uibase/wrtsh/wrtsh1.ts apps/office/src/sw/source/uibase/wrtsh/native-table-traversal.test.ts apps/office/e2e/writer-table-travel.spec.ts --max-warnings 0 && node_modules/.bin/prettier --check apps/office/src/sw/source/uibase/wrtsh/wrtsh1.ts apps/office/src/sw/source/uibase/wrtsh/native-table-traversal.test.ts apps/office/e2e/writer-table-travel.spec.ts
    Command: node -e 'const ts=require("typescript"), path=require("path"), cf=ts.readConfigFile("apps/office/tsconfig.json",ts.sys.readFile), config=ts.parseJsonConfigFileContent(cf.config,ts.sys,path.resolve("apps/office")), names=process.argv.slice(1).map(f=>path.resolve(f)), prog=ts.createProgram([...names,"apps/office/src/test/setup.ts",...config.fileNames.filter(x=>x.endsWith(".d.ts"))],{...config.options,types:[...config.options.types,"node"],noEmit:true}); for(const n of names){const f=prog.getSourceFile(n);for(const d of [...prog.getSyntacticDiagnostics(f),...prog.getSemanticDiagnostics(f)]){console.log(n,d.code,ts.flattenDiagnosticMessageText(d.messageText," "));process.exitCode=1}}' apps/office/src/sw/source/uibase/wrtsh/wrtsh1.ts apps/office/src/sw/source/uibase/wrtsh/native-table-traversal.test.ts apps/office/e2e/writer-table-travel.spec.ts
    Result: pass. 2535 tests and 12 Chrome scenarios passed. Both edit cases passed again with extra direct master and cross-cell checks.
    Evidence: Pinned swcrsr.cxx cursor copy, LeftRight and GoPrevNextCell use the signed offset. unins.cxx UndoImpl and RedoImpl use CreateNewShellCursor which returns the current cursor without selection in crsrsh.cxx.
    Scope: existing Writer collapsed text edit endpoints inside the same table box. Inferred undo behavior from native cursor semantics. No live desktop LibreOffice execution. Temporary Chrome config copied from .agentplane/tmp/playwright.local.config.ts and removed.
id_source: "generated"
---
## Summary

Preserve Writer merged cell traversal across text edits

Audit connected Writer text insertion and deletion and subsequent keyboard navigation and history in merged cells, compare upstream and correct confirmed discrepancies.

## Scope

- In scope: Audit connected Writer text insertion and deletion and subsequent keyboard navigation and history in merged cells, compare upstream and correct confirmed discrepancies.
- Out of scope: unrelated refactors not required for "Preserve Writer merged cell traversal across text edits".

## Plan

Trace Writer text editing from a covered position through history and cell navigation. Reproduce failed transitions, fix confirmed differences and guard direct master navigation.

## Verify Steps

Compare pinned Writer cursor and edit sources. Run targeted Writer editing and table tests and Chrome traversal scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-12-30T02:10:03.806Z — VERIFY — ok

By: CODER

Note: Passed 2535 targeted Writer tests, 12 Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-30T02:10:03.154Z, excerpt_hash=sha256:db82abb04f459f3733303a383c96ee470d1eafa136cecf14a4ab184598cb7baf

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612300207-ZB1RAK/blueprint/resolved-snapshot.json
- old_digest: 91c1a6c5f3a4db4d1deaa1675aa3cde89725a40d928af8ec8ed0d6d7ca84d145
- current_digest: 91c1a6c5f3a4db4d1deaa1675aa3cde89725a40d928af8ec8ed0d6d7ca84d145
- route_changed: no
- safe_command: agentplane blueprint snapshot 202612300207-ZB1RAK

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202612300207-ZB1RAK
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

Command: node_modules/.bin/playwright test --config apps/office/playwright.ZB1RAK.config.ts --project writer --workers=1 --timeout=35000 writer-table-travel.spec.ts -g "merged cell text|final covered"
Command: cd apps/office && npm run test:writer -- native-table-traversal -t "merged cell text" --maxWorkers=1 --testTimeout=120000
Result: fail before fix. Chrome reached Right0 instead of Right1. Both edits reset the signed offset to zero.
Command: cd apps/office && ../../node_modules/.bin/vite build
Command: node_modules/.bin/playwright test --config apps/office/playwright.ZB1RAK.config.ts --project writer --workers=1 --timeout=35000 writer-table-travel.spec.ts -g "merged cell text|final covered|Tab traverses|Tab and Shift Tab|Writer Tab|after Tab|resume the covered|paragraph arrows skip a covered"
Command: cd apps/office && npm run test:writer -- native-table-traversal native-table-shell-owner native-insert-table-history native-table-selection-ownership undobj.test native-table-editing native-selected-insertion native-shell-insert-modes wrtsh1.test --maxWorkers=1 --testTimeout=120000
Command: cd apps/office && npm run test:writer -- native-table-traversal -t "merged cell text" --maxWorkers=1 --testTimeout=120000
Command: git diff --check && node_modules/.bin/eslint apps/office/src/sw/source/uibase/wrtsh/wrtsh1.ts apps/office/src/sw/source/uibase/wrtsh/native-table-traversal.test.ts apps/office/e2e/writer-table-travel.spec.ts --max-warnings 0 && node_modules/.bin/prettier --check apps/office/src/sw/source/uibase/wrtsh/wrtsh1.ts apps/office/src/sw/source/uibase/wrtsh/native-table-traversal.test.ts apps/office/e2e/writer-table-travel.spec.ts
Command: node -e 'const ts=require("typescript"), path=require("path"), cf=ts.readConfigFile("apps/office/tsconfig.json",ts.sys.readFile), config=ts.parseJsonConfigFileContent(cf.config,ts.sys,path.resolve("apps/office")), names=process.argv.slice(1).map(f=>path.resolve(f)), prog=ts.createProgram([...names,"apps/office/src/test/setup.ts",...config.fileNames.filter(x=>x.endsWith(".d.ts"))],{...config.options,types:[...config.options.types,"node"],noEmit:true}); for(const n of names){const f=prog.getSourceFile(n);for(const d of [...prog.getSyntacticDiagnostics(f),...prog.getSemanticDiagnostics(f)]){console.log(n,d.code,ts.flattenDiagnosticMessageText(d.messageText," "));process.exitCode=1}}' apps/office/src/sw/source/uibase/wrtsh/wrtsh1.ts apps/office/src/sw/source/uibase/wrtsh/native-table-traversal.test.ts apps/office/e2e/writer-table-travel.spec.ts
Result: pass. 2535 tests and 12 Chrome scenarios passed. Both edit cases passed again with extra direct master and cross-cell checks.
Evidence: Pinned swcrsr.cxx cursor copy, LeftRight and GoPrevNextCell use the signed offset. unins.cxx UndoImpl and RedoImpl use CreateNewShellCursor which returns the current cursor without selection in crsrsh.cxx.
Scope: existing Writer collapsed text edit endpoints inside the same table box. Inferred undo behavior from native cursor semantics. No live desktop LibreOffice execution. Temporary Chrome config copied from .agentplane/tmp/playwright.local.config.ts and removed.

---
id: "202701011230-S44BCQ"
title: "Audit Writer table drag selection at viewport edges"
result_summary: "Stop Writer table tracking and selection scrolling on pointer cancellation"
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
  updated_at: "2027-01-01T12:31:43.385Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2027-01-01T12:35:57.426Z"
  updated_by: "CODER"
  note: "Passed 114 targeted Writer unit tests, 14 Chrome drag scenarios including four interrupted gestures, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2027-01-01T12:35:57.958Z"
  updated_by: "EVALUATOR"
  note: "Stop Writer table tracking and selection scrolling on pointer cancellation"
  evaluated_sha: "0f48f9e6b271946e0a2a4b5ebd86ef540c44f58f"
  blueprint_digest: "0cdc5cf32a4ac7a63745fab420f236c689fb1cdf074c80a5683f48da3f241bab"
  evidence_refs:
    - ".agentplane/tasks/202701011230-S44BCQ/README.md"
    - ".agentplane/tasks/202701011230-S44BCQ/quality/20270101-123557958-recovery-context/quality-report.json"
    - ".agentplane/tasks/202701011230-S44BCQ/quality/20270101-123557958-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202701011230-S44BCQ/quality/20270101-123557958-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202701011230-S44BCQ/blueprint/resolved-snapshot.json"
    - "0f48f9e6b271946e0a2a4b5ebd86ef540c44f58f"
  findings:
    - "Passed 114 targeted Writer unit tests, 14 Chrome drag scenarios including four interrupted gestures, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
commit:
  hash: "0f48f9e6b271946e0a2a4b5ebd86ef540c44f58f"
  message: "🐛 S44BCQ code: Stop Writer table tracking and selection scrolling on pointer cancellation"
comments:
  -
    author: "CODER"
    body: "Start: Exercise Writer table drag cleanup on pointer loss and verify ordinary release behavior."
  -
    author: "CODER"
    body: "Verified: Passed 114 targeted Writer unit tests, 14 Chrome drag scenarios including four interrupted gestures, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
events:
  -
    type: "status"
    at: "2027-01-01T12:31:43.769Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Exercise Writer table drag cleanup on pointer loss and verify ordinary release behavior."
  -
    type: "verify"
    at: "2027-01-01T12:35:57.426Z"
    author: "CODER"
    state: "ok"
    note: "Passed 114 targeted Writer unit tests, 14 Chrome drag scenarios including four interrupted gestures, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
  -
    type: "status"
    at: "2027-01-01T12:36:50.699Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: Passed 114 targeted Writer unit tests, 14 Chrome drag scenarios including four interrupted gestures, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
doc_version: 3
doc_updated_at: "2027-01-01T12:36:50.700Z"
doc_updated_by: "CODER"
description: "Compare existing mouse selection across table cells with pinned Writer outside-window tracking. Verify scrolling, selection growth and release and correct observed differences."
sections:
  Summary: |-
    Audit Writer table drag selection at viewport edges

    Compare existing mouse selection across table cells with pinned Writer outside-window tracking. Verify scrolling, selection growth and release and correct observed differences.
  Scope: "Writer browser edit-window mouse capture, existing drag timers, row and cell selection and separator cancellation. Add targeted Writer browser regression tests."
  Plan: "Reproduce interrupted pointer gestures and lost primary releases on paged tables, ensure timer and tracking cleanup preserves selection and cancels pending geometry, then verify active and interrupted paths."
  Verify Steps: "Compare pinned SwEditWin mouse release and selection timer handling. Build Office with Vite, run targeted Chrome Writer drag scenarios and focused Writer unit tests, scoped TypeScript, ESLint, Prettier and git diff --check."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2027-01-01T12:35:57.426Z — VERIFY — ok

    By: CODER

    Note: Passed 114 targeted Writer unit tests, 14 Chrome drag scenarios including four interrupted gestures, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2027-01-01T12:35:56.737Z, excerpt_hash=sha256:4f8ec3c8b96b8068ffa8adc781f6213111947127207fe87f3e41d4c7d8c83836

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202701011230-S44BCQ/blueprint/resolved-snapshot.json
    - old_digest: 0cdc5cf32a4ac7a63745fab420f236c689fb1cdf074c80a5683f48da3f241bab
    - current_digest: 0cdc5cf32a4ac7a63745fab420f236c689fb1cdf074c80a5683f48da3f241bab
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202701011230-S44BCQ

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202701011230-S44BCQ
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
    Scope: Writer edit window capture and table drag cleanup. Compared pinned sw/source/uibase/docvw/edtwin.cxx TimerHandler, LeaveArea, EnterArea and MouseButtonUp. No desktop execution.
    Command: cp .agentplane/tmp/playwright.local.config.ts apps/office/playwright.S44BCQ.config.ts
    Command: node_modules/.bin/playwright test --config apps/office/playwright.S44BCQ.config.ts --project writer --workers=1 --timeout=45000 writer-table-travel.spec.ts -g "interrupted table"
    Result: fail before fix in all four cases. Evidence: row selection continued from scrollTop 199 to 383, cell selection from 62 to 110, missed release continued scrolling and separator guide persisted.
    Command: cd apps/office && ../../node_modules/.bin/vite build
    Command: cd apps/office && npm run test:writer -- writer-selection-drag.test.ts native-table-mouse.test.tsx native-table-row-drag.test native-table-column-drag.test native-table-linear-drag.test native-table-proportional-drag.test WriterPlainTextEditor.test.tsx --maxWorkers=1 --testTimeout=120000
    Command: node_modules/.bin/playwright test --config apps/office/playwright.S44BCQ.config.ts --project writer --workers=1 --timeout=45000 writer-table-travel.spec.ts writer-native-table-column-drag.spec.ts writer-repeated-click.spec.ts -g "interrupted table|stationary|captured row drag|oversized row|mouse drag back|native mouse column|outer-left tracking"
    Command: git diff --check && node_modules/.bin/eslint apps/office/e2e/writer-table-travel.spec.ts apps/office/src/sw/browser/editor/browser-writer-edit-window.ts apps/office/src/sw/browser/editor/native-table-mouse.test.tsx apps/office/src/sw/browser/editor/native-table-row-drag.test.tsx apps/office/src/sw/browser/editor/native-table-column-drag.test.tsx apps/office/src/sw/browser/editor/native-table-linear-drag.test.tsx && node_modules/.bin/prettier --check apps/office/e2e/writer-table-travel.spec.ts apps/office/src/sw/browser/editor/browser-writer-edit-window.ts apps/office/src/sw/browser/editor/native-table-mouse.test.tsx apps/office/src/sw/browser/editor/native-table-row-drag.test.tsx apps/office/src/sw/browser/editor/native-table-column-drag.test.tsx apps/office/src/sw/browser/editor/native-table-linear-drag.test.tsx
    Command: node -e 'const ts=require("typescript"), path=require("path"), cf=ts.readConfigFile("apps/office/tsconfig.json",ts.sys.readFile), config=ts.parseJsonConfigFileContent(cf.config,ts.sys,path.resolve("apps/office")), names=process.argv.slice(1).map(f=>path.resolve(f)), prog=ts.createProgram([...names,"apps/office/src/test/setup.ts",...config.fileNames.filter(x=>x.endsWith(".d.ts"))],{...config.options,types:[...config.options.types,"node"],noEmit:true}); for(const n of names){const f=prog.getSourceFile(n);for(const d of [...prog.getSyntacticDiagnostics(f),...prog.getSemanticDiagnostics(f)]){console.log(n,d.code,ts.flattenDiagnosticMessageText(d.messageText," "));process.exitCode=1}}' apps/office/e2e/writer-table-travel.spec.ts apps/office/src/sw/browser/editor/browser-writer-edit-window.ts apps/office/src/sw/browser/editor/native-table-mouse.test.tsx apps/office/src/sw/browser/editor/native-table-row-drag.test.tsx apps/office/src/sw/browser/editor/native-table-column-drag.test.tsx apps/office/src/sw/browser/editor/native-table-linear-drag.test.tsx
    Command: node_modules/.bin/playwright test --config apps/office/playwright.S44BCQ.config.ts --project writer --workers=1 --timeout=45000 writer-table-travel.spec.ts -g "interrupted table"
    Result: pass. Evidence: 114 unit tests include stale mouseup and undo checks. Synthetic held moves now set buttons to 1. Chrome passed 14 checks, with four interruptions rerun after recording actual pointer IDs and checking unrelated cancellation. Real mouse drag with synthetic pointercancel or buttonless reentry. Fixed a test listener type narrowing before final checks. Static checks and build passed. Temporary Chrome config removed.
id_source: "generated"
---
## Summary

Audit Writer table drag selection at viewport edges

Compare existing mouse selection across table cells with pinned Writer outside-window tracking. Verify scrolling, selection growth and release and correct observed differences.

## Scope

Writer browser edit-window mouse capture, existing drag timers, row and cell selection and separator cancellation. Add targeted Writer browser regression tests.

## Plan

Reproduce interrupted pointer gestures and lost primary releases on paged tables, ensure timer and tracking cleanup preserves selection and cancels pending geometry, then verify active and interrupted paths.

## Verify Steps

Compare pinned SwEditWin mouse release and selection timer handling. Build Office with Vite, run targeted Chrome Writer drag scenarios and focused Writer unit tests, scoped TypeScript, ESLint, Prettier and git diff --check.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2027-01-01T12:35:57.426Z — VERIFY — ok

By: CODER

Note: Passed 114 targeted Writer unit tests, 14 Chrome drag scenarios including four interrupted gestures, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2027-01-01T12:35:56.737Z, excerpt_hash=sha256:4f8ec3c8b96b8068ffa8adc781f6213111947127207fe87f3e41d4c7d8c83836

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202701011230-S44BCQ/blueprint/resolved-snapshot.json
- old_digest: 0cdc5cf32a4ac7a63745fab420f236c689fb1cdf074c80a5683f48da3f241bab
- current_digest: 0cdc5cf32a4ac7a63745fab420f236c689fb1cdf074c80a5683f48da3f241bab
- route_changed: no
- safe_command: agentplane blueprint snapshot 202701011230-S44BCQ

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202701011230-S44BCQ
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

Scope: Writer edit window capture and table drag cleanup. Compared pinned sw/source/uibase/docvw/edtwin.cxx TimerHandler, LeaveArea, EnterArea and MouseButtonUp. No desktop execution.
Command: cp .agentplane/tmp/playwright.local.config.ts apps/office/playwright.S44BCQ.config.ts
Command: node_modules/.bin/playwright test --config apps/office/playwright.S44BCQ.config.ts --project writer --workers=1 --timeout=45000 writer-table-travel.spec.ts -g "interrupted table"
Result: fail before fix in all four cases. Evidence: row selection continued from scrollTop 199 to 383, cell selection from 62 to 110, missed release continued scrolling and separator guide persisted.
Command: cd apps/office && ../../node_modules/.bin/vite build
Command: cd apps/office && npm run test:writer -- writer-selection-drag.test.ts native-table-mouse.test.tsx native-table-row-drag.test native-table-column-drag.test native-table-linear-drag.test native-table-proportional-drag.test WriterPlainTextEditor.test.tsx --maxWorkers=1 --testTimeout=120000
Command: node_modules/.bin/playwright test --config apps/office/playwright.S44BCQ.config.ts --project writer --workers=1 --timeout=45000 writer-table-travel.spec.ts writer-native-table-column-drag.spec.ts writer-repeated-click.spec.ts -g "interrupted table|stationary|captured row drag|oversized row|mouse drag back|native mouse column|outer-left tracking"
Command: git diff --check && node_modules/.bin/eslint apps/office/e2e/writer-table-travel.spec.ts apps/office/src/sw/browser/editor/browser-writer-edit-window.ts apps/office/src/sw/browser/editor/native-table-mouse.test.tsx apps/office/src/sw/browser/editor/native-table-row-drag.test.tsx apps/office/src/sw/browser/editor/native-table-column-drag.test.tsx apps/office/src/sw/browser/editor/native-table-linear-drag.test.tsx && node_modules/.bin/prettier --check apps/office/e2e/writer-table-travel.spec.ts apps/office/src/sw/browser/editor/browser-writer-edit-window.ts apps/office/src/sw/browser/editor/native-table-mouse.test.tsx apps/office/src/sw/browser/editor/native-table-row-drag.test.tsx apps/office/src/sw/browser/editor/native-table-column-drag.test.tsx apps/office/src/sw/browser/editor/native-table-linear-drag.test.tsx
Command: node -e 'const ts=require("typescript"), path=require("path"), cf=ts.readConfigFile("apps/office/tsconfig.json",ts.sys.readFile), config=ts.parseJsonConfigFileContent(cf.config,ts.sys,path.resolve("apps/office")), names=process.argv.slice(1).map(f=>path.resolve(f)), prog=ts.createProgram([...names,"apps/office/src/test/setup.ts",...config.fileNames.filter(x=>x.endsWith(".d.ts"))],{...config.options,types:[...config.options.types,"node"],noEmit:true}); for(const n of names){const f=prog.getSourceFile(n);for(const d of [...prog.getSyntacticDiagnostics(f),...prog.getSemanticDiagnostics(f)]){console.log(n,d.code,ts.flattenDiagnosticMessageText(d.messageText," "));process.exitCode=1}}' apps/office/e2e/writer-table-travel.spec.ts apps/office/src/sw/browser/editor/browser-writer-edit-window.ts apps/office/src/sw/browser/editor/native-table-mouse.test.tsx apps/office/src/sw/browser/editor/native-table-row-drag.test.tsx apps/office/src/sw/browser/editor/native-table-column-drag.test.tsx apps/office/src/sw/browser/editor/native-table-linear-drag.test.tsx
Command: node_modules/.bin/playwright test --config apps/office/playwright.S44BCQ.config.ts --project writer --workers=1 --timeout=45000 writer-table-travel.spec.ts -g "interrupted table"
Result: pass. Evidence: 114 unit tests include stale mouseup and undo checks. Synthetic held moves now set buttons to 1. Chrome passed 14 checks, with four interruptions rerun after recording actual pointer IDs and checking unrelated cancellation. Real mouse drag with synthetic pointercancel or buttonless reentry. Fixed a test listener type narrowing before final checks. Static checks and build passed. Temporary Chrome config removed.

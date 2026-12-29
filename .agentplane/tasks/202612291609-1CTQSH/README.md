---
id: "202612291609-1CTQSH"
title: "Align Calc Multiple Operations dialog and reference selection"
result_summary: "Align Calc Multiple Operations reference picking, focus and compact controls"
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
  updated_at: "2026-12-29T16:10:09.196Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-12-29T16:12:36.662Z"
  updated_by: "CODER"
  note: "Passed three targeted Calc tests, Chrome scenario at three sizes, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-12-29T16:12:37.397Z"
  updated_by: "EVALUATOR"
  note: "Align Calc Multiple Operations reference picking, focus and compact controls"
  evaluated_sha: "89a586fb5d672a3efeeea732d975654390ca19f9"
  blueprint_digest: "960a72d075410dee8e8f50d6e598dc7285cfa3cdd690d7010dafd428756dfc9a"
  evidence_refs:
    - ".agentplane/tasks/202612291609-1CTQSH/README.md"
    - ".agentplane/tasks/202612291609-1CTQSH/quality/20261229-161237397-recovery-context/quality-report.json"
    - ".agentplane/tasks/202612291609-1CTQSH/quality/20261229-161237397-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202612291609-1CTQSH/quality/20261229-161237397-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202612291609-1CTQSH/blueprint/resolved-snapshot.json"
    - "89a586fb5d672a3efeeea732d975654390ca19f9"
  findings:
    - "Passed three targeted Calc tests, Chrome scenario at three sizes, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check."
commit:
  hash: "89a586fb5d672a3efeeea732d975654390ca19f9"
  message: "🐛 1CTQSH code: Align Calc Multiple Operations reference picking, focus and compact controls"
comments:
  -
    author: "CODER"
    body: "Start: Audit existing Calc Multiple Operations reference picker surfaces, compact layout and keyboard navigation."
  -
    author: "CODER"
    body: "Verified: Passed three targeted Calc tests, Chrome scenario at three sizes, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check."
events:
  -
    type: "status"
    at: "2026-12-29T16:10:09.592Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Audit existing Calc Multiple Operations reference picker surfaces, compact layout and keyboard navigation."
  -
    type: "verify"
    at: "2026-12-29T16:12:36.662Z"
    author: "CODER"
    state: "ok"
    note: "Passed three targeted Calc tests, Chrome scenario at three sizes, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check."
  -
    type: "status"
    at: "2026-12-29T16:13:45.309Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: Passed three targeted Calc tests, Chrome scenario at three sizes, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check."
doc_version: 3
doc_updated_at: "2026-12-29T16:13:45.310Z"
doc_updated_by: "CODER"
description: "Compare the existing Multiple Operations panel to pinned Calc, fix layout and reference interaction and cover the changes with targeted tests."
sections:
  Summary: |-
    Align Calc Multiple Operations dialog and reference selection

    Compare the existing Multiple Operations panel to pinned Calc, fix layout and reference interaction and cover the changes with targeted tests.
  Scope: |-
    - In scope: Compare the existing Multiple Operations panel to pinned Calc, fix layout and reference interaction and cover the changes with targeted tests.
    - Out of scope: unrelated refactors not required for "Align Calc Multiple Operations dialog and reference selection".
  Plan: "Inspect Calc Multiple Operations reference picker rendering and keyboard handling, reproduce and fix discrepancies in the existing UI, validate in Chrome and close."
  Verify Steps: |-
    1. Compare Calc Multiple Operations reference picker dialog with shared UI and pinned Calc reference handling.
    2. Run targeted browser scenarios for layout and keyboard travel.
    3. Check ESLint, Prettier and git diff --check.
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-12-29T16:12:36.662Z — VERIFY — ok

    By: CODER

    Note: Passed three targeted Calc tests, Chrome scenario at three sizes, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-29T16:12:35.814Z, excerpt_hash=sha256:4a7e771bd78133ca0d112c73f08b9fc05199521ad168f72c254d4c7eac8e38b7

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612291609-1CTQSH/blueprint/resolved-snapshot.json
    - old_digest: 960a72d075410dee8e8f50d6e598dc7285cfa3cdd690d7010dafd428756dfc9a
    - current_digest: 960a72d075410dee8e8f50d6e598dc7285cfa3cdd690d7010dafd428756dfc9a
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202612291609-1CTQSH

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202612291609-1CTQSH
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
    Command: cd apps/office && npm run test:calc -- calc-table-op --maxWorkers=1 --testTimeout=120000
    Command: node_modules/.bin/playwright test --config apps/office/playwright.1CTQSH.config.ts --workers=1 --project=calc calc/dialog-surfaces.spec.ts -g "Calc range picker" --timeout=22000
    Command: git diff --check && node_modules/.bin/eslint apps/office/e2e/calc/dialog-surfaces.spec.ts apps/office/src/sc/browser/presentation/calc-table-op.test.tsx apps/office/src/sc/browser/presentation/miscdlgs/ScTabOpDlg.tsx --max-warnings 0 && node_modules/.bin/prettier --check apps/office/e2e/calc/dialog-surfaces.spec.ts apps/office/src/sc/browser/presentation/calc-table-op.test.tsx apps/office/src/sc/browser/presentation/miscdlgs/ScTabOpDlg.tsx
    Command: node -e 'const ts=require("typescript"), path=require("path"), cf=ts.readConfigFile("apps/office/tsconfig.json",ts.sys.readFile), config=ts.parseJsonConfigFileContent(cf.config,ts.sys,path.resolve("apps/office")), names=process.argv.slice(1).map(f=>path.resolve(f)), prog=ts.createProgram([...names,"apps/office/src/test/setup.ts",...config.fileNames.filter(x=>x.endsWith(".d.ts"))],{...config.options,types:[...config.options.types,"node"],noEmit:true}); for(const n of names){const f=prog.getSourceFile(n);for(const d of [...prog.getSyntacticDiagnostics(f),...prog.getSemanticDiagnostics(f)]){console.log(n,d.code,ts.flattenDiagnosticMessageText(d.messageText," "));process.exitCode=1}}' apps/office/e2e/calc/dialog-surfaces.spec.ts apps/office/src/sc/browser/presentation/calc-table-op.test.tsx apps/office/src/sc/browser/presentation/miscdlgs/ScTabOpDlg.tsx
    Result: pass
    Evidence: Compared tabopdlg.cxx SetReference and GetButtonFocusHdl, anyrefdg.hxx CanInputDone. Chrome reproduced premature expansion and autofocus stealing column focus on remount. Verified manual and drag selection, Enter and Escape, focus, opaque surface and layout at 640x360, 320x600 and 1280x800. Temporary Playwright config copied from .agentplane/tmp/playwright.local.config.ts used installed Chrome and was removed.
    Scope: Existing Calc Multiple Operations panel and tests.
id_source: "generated"
---
## Summary

Align Calc Multiple Operations dialog and reference selection

Compare the existing Multiple Operations panel to pinned Calc, fix layout and reference interaction and cover the changes with targeted tests.

## Scope

- In scope: Compare the existing Multiple Operations panel to pinned Calc, fix layout and reference interaction and cover the changes with targeted tests.
- Out of scope: unrelated refactors not required for "Align Calc Multiple Operations dialog and reference selection".

## Plan

Inspect Calc Multiple Operations reference picker rendering and keyboard handling, reproduce and fix discrepancies in the existing UI, validate in Chrome and close.

## Verify Steps

1. Compare Calc Multiple Operations reference picker dialog with shared UI and pinned Calc reference handling.
2. Run targeted browser scenarios for layout and keyboard travel.
3. Check ESLint, Prettier and git diff --check.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-12-29T16:12:36.662Z — VERIFY — ok

By: CODER

Note: Passed three targeted Calc tests, Chrome scenario at three sizes, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-29T16:12:35.814Z, excerpt_hash=sha256:4a7e771bd78133ca0d112c73f08b9fc05199521ad168f72c254d4c7eac8e38b7

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612291609-1CTQSH/blueprint/resolved-snapshot.json
- old_digest: 960a72d075410dee8e8f50d6e598dc7285cfa3cdd690d7010dafd428756dfc9a
- current_digest: 960a72d075410dee8e8f50d6e598dc7285cfa3cdd690d7010dafd428756dfc9a
- route_changed: no
- safe_command: agentplane blueprint snapshot 202612291609-1CTQSH

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202612291609-1CTQSH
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
Command: cd apps/office && npm run test:calc -- calc-table-op --maxWorkers=1 --testTimeout=120000
Command: node_modules/.bin/playwright test --config apps/office/playwright.1CTQSH.config.ts --workers=1 --project=calc calc/dialog-surfaces.spec.ts -g "Calc range picker" --timeout=22000
Command: git diff --check && node_modules/.bin/eslint apps/office/e2e/calc/dialog-surfaces.spec.ts apps/office/src/sc/browser/presentation/calc-table-op.test.tsx apps/office/src/sc/browser/presentation/miscdlgs/ScTabOpDlg.tsx --max-warnings 0 && node_modules/.bin/prettier --check apps/office/e2e/calc/dialog-surfaces.spec.ts apps/office/src/sc/browser/presentation/calc-table-op.test.tsx apps/office/src/sc/browser/presentation/miscdlgs/ScTabOpDlg.tsx
Command: node -e 'const ts=require("typescript"), path=require("path"), cf=ts.readConfigFile("apps/office/tsconfig.json",ts.sys.readFile), config=ts.parseJsonConfigFileContent(cf.config,ts.sys,path.resolve("apps/office")), names=process.argv.slice(1).map(f=>path.resolve(f)), prog=ts.createProgram([...names,"apps/office/src/test/setup.ts",...config.fileNames.filter(x=>x.endsWith(".d.ts"))],{...config.options,types:[...config.options.types,"node"],noEmit:true}); for(const n of names){const f=prog.getSourceFile(n);for(const d of [...prog.getSyntacticDiagnostics(f),...prog.getSemanticDiagnostics(f)]){console.log(n,d.code,ts.flattenDiagnosticMessageText(d.messageText," "));process.exitCode=1}}' apps/office/e2e/calc/dialog-surfaces.spec.ts apps/office/src/sc/browser/presentation/calc-table-op.test.tsx apps/office/src/sc/browser/presentation/miscdlgs/ScTabOpDlg.tsx
Result: pass
Evidence: Compared tabopdlg.cxx SetReference and GetButtonFocusHdl, anyrefdg.hxx CanInputDone. Chrome reproduced premature expansion and autofocus stealing column focus on remount. Verified manual and drag selection, Enter and Escape, focus, opaque surface and layout at 640x360, 320x600 and 1280x800. Temporary Playwright config copied from .agentplane/tmp/playwright.local.config.ts used installed Chrome and was removed.
Scope: Existing Calc Multiple Operations panel and tests.

---
id: "202612300422-PHQVQ6"
title: "Align Writer table formatting cursor reveal for mixed selections"
result_summary: "Reveal the Writer cursor when formatting mixed table selections"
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
  updated_at: "2026-12-30T04:22:26.630Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-12-30T04:28:00.042Z"
  updated_by: "CODER"
  note: "Passed 11 targeted Chrome scenarios, 38 Writer tests, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-12-30T04:28:00.572Z"
  updated_by: "EVALUATOR"
  note: "Reveal the Writer cursor when formatting mixed table selections"
  evaluated_sha: "4781ebfedaeef87adb66c92b0ba12656cf0afa6d"
  blueprint_digest: "9e9c50d98761983861cb8cd420442c2b86621d91496e2db6bd33f3d5467d2c77"
  evidence_refs:
    - ".agentplane/tasks/202612300422-PHQVQ6/README.md"
    - ".agentplane/tasks/202612300422-PHQVQ6/quality/20261230-042800572-recovery-context/quality-report.json"
    - ".agentplane/tasks/202612300422-PHQVQ6/quality/20261230-042800572-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202612300422-PHQVQ6/quality/20261230-042800572-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202612300422-PHQVQ6/blueprint/resolved-snapshot.json"
    - "4781ebfedaeef87adb66c92b0ba12656cf0afa6d"
  findings:
    - "Passed 11 targeted Chrome scenarios, 38 Writer tests, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
commit:
  hash: "4781ebfedaeef87adb66c92b0ba12656cf0afa6d"
  message: "🐛 PHQVQ6 code: Reveal the Writer cursor when formatting mixed table selections"
comments:
  -
    author: "CODER"
    body: "Start: Check Writer table formatting on later pages."
  -
    author: "CODER"
    body: "Verified: Passed 11 targeted Chrome scenarios, 38 Writer tests, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
events:
  -
    type: "status"
    at: "2026-12-30T04:22:26.997Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Check Writer table formatting on later pages."
  -
    type: "verify"
    at: "2026-12-30T04:28:00.042Z"
    author: "CODER"
    state: "ok"
    note: "Passed 11 targeted Chrome scenarios, 38 Writer tests, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
  -
    type: "status"
    at: "2026-12-30T04:29:21.082Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: Passed 11 targeted Chrome scenarios, 38 Writer tests, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
doc_version: 3
doc_updated_at: "2026-12-30T04:29:21.083Z"
doc_updated_by: "CODER"
description: "Audit existing cell alignment, background and border commands on later pages when the active cell already has the requested attributes. Fix confirmed cursor reveal and history differences."
sections:
  Summary: |-
    Align Writer table formatting cursor reveal for mixed selections

    Audit existing cell alignment, background and border commands on later pages when the active cell already has the requested attributes. Fix confirmed cursor reveal and history differences.
  Scope: |-
    - In scope: Audit existing cell alignment, background and border commands on later pages when the active cell already has the requested attributes. Fix confirmed cursor reveal and history differences.
    - Out of scope: unrelated refactors not required for "Align Writer table formatting cursor reveal for mixed selections".
  Plan: "Trace Writer alignment, background and border commands on mixed table selections and their history. Reproduce and repair discrepancies and cover boundary movements."
  Verify Steps: "Compare pinned Writer sources. Run targeted Writer table tests and Chrome formatting scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-12-30T04:28:00.042Z — VERIFY — ok

    By: CODER

    Note: Passed 11 targeted Chrome scenarios, 38 Writer tests, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-30T04:27:59.386Z, excerpt_hash=sha256:305e8b1a6b1ca00d1d1b9e26db33b20cb84ec2845ec59201e1adc2904a845de8

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612300422-PHQVQ6/blueprint/resolved-snapshot.json
    - old_digest: 9e9c50d98761983861cb8cd420442c2b86621d91496e2db6bd33f3d5467d2c77
    - current_digest: 9e9c50d98761983861cb8cd420442c2b86621d91496e2db6bd33f3d5467d2c77
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202612300422-PHQVQ6

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202612300422-PHQVQ6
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
    Command: node_modules/.bin/playwright test --config apps/office/playwright.PHQVQ6.config.ts --project writer --workers=1 --timeout=30000 writer-viewport.spec.ts -g "mixed row"
    Result: fail before fix. Applying Bottom and Table Cell Background Color to a mixed row with the requested format on its first cell left that row outside the viewport.
    Command: cd apps/office && ../../node_modules/.bin/vite build
    Command: node_modules/.bin/playwright test --config apps/office/playwright.PHQVQ6.config.ts --project writer --workers=1 --timeout=30000 writer-viewport.spec.ts -g "mixed row|same-size table changes with Bottom|same-size table changes with Table Cell Background Color|table metric viewport|stationary table caret|stationary cell after"
    Command: node_modules/.bin/playwright test --config apps/office/playwright.PHQVQ6.config.ts --project writer --workers=1 --timeout=30000 writer-viewport.spec.ts -g "stationary cell after (Background|Borders)" --timeout=12000
    Command: cd apps/office && npm run test:writer -- native-table-properties.test WriterTableBackground.test native-table-border-owner-history.test native-table-border-changed-items.test native-cell-alignment-owner.test native-row-height-owner-history.test --maxWorkers=1
    Command: git diff --check && node_modules/.bin/eslint apps/office/e2e/writer-viewport.spec.ts apps/office/src/sw/source/core/frmedt/fetab.ts apps/office/src/sw/source/uibase/shells/basesh.ts apps/office/src/sw/source/uibase/shells/tabsh-background.ts apps/office/src/sw/browser/presentation/native-table-border-owner-history.test.tsx --max-warnings 0 && node_modules/.bin/prettier --check apps/office/e2e/writer-viewport.spec.ts apps/office/src/sw/source/core/frmedt/fetab.ts apps/office/src/sw/source/uibase/shells/basesh.ts apps/office/src/sw/source/uibase/shells/tabsh-background.ts apps/office/src/sw/browser/presentation/native-table-border-owner-history.test.tsx
    Command: node -e 'const ts=require("typescript"), path=require("path"), cf=ts.readConfigFile("apps/office/tsconfig.json",ts.sys.readFile), config=ts.parseJsonConfigFileContent(cf.config,ts.sys,path.resolve("apps/office")), names=process.argv.slice(1).map(f=>path.resolve(f)), prog=ts.createProgram([...names,"apps/office/src/test/setup.ts",...config.fileNames.filter(x=>x.endsWith(".d.ts"))],{...config.options,types:[...config.options.types,"node"],noEmit:true}); for(const n of names){const f=prog.getSourceFile(n);for(const d of [...prog.getSyntacticDiagnostics(f),...prog.getSemanticDiagnostics(f)]){console.log(n,d.code,ts.flattenDiagnosticMessageText(d.messageText," "));process.exitCode=1}}' apps/office/e2e/writer-viewport.spec.ts apps/office/src/sw/source/core/frmedt/fetab.ts apps/office/src/sw/source/uibase/shells/basesh.ts apps/office/src/sw/source/uibase/shells/tabsh-background.ts apps/office/src/sw/browser/presentation/native-table-border-owner-history.test.tsx
    Result: pass. Nine Chrome scenarios passed immediately after the fix, two more after correcting the Table options toolbar locator. All 38 Writer tests passed after asserting the new history flag alongside the original cursor.
    Evidence: Pinned sw/source/core/frmedt/fetab.cxx SetBoxAlign, SetRowBackground, SetBoxBackground and SetTabBorders use EndAllActionAndCall. crsrsh.cxx EndAction requests SCROLLWIN and UpdateCursor makes the active selection visible. Checked mixed selection, commands and history.
    Scope: Writer table alignment, background and borders. Compared pinned source without live desktop execution. Temporary Chrome configuration copied from .agentplane/tmp/playwright.local.config.ts and removed.
id_source: "generated"
---
## Summary

Align Writer table formatting cursor reveal for mixed selections

Audit existing cell alignment, background and border commands on later pages when the active cell already has the requested attributes. Fix confirmed cursor reveal and history differences.

## Scope

- In scope: Audit existing cell alignment, background and border commands on later pages when the active cell already has the requested attributes. Fix confirmed cursor reveal and history differences.
- Out of scope: unrelated refactors not required for "Align Writer table formatting cursor reveal for mixed selections".

## Plan

Trace Writer alignment, background and border commands on mixed table selections and their history. Reproduce and repair discrepancies and cover boundary movements.

## Verify Steps

Compare pinned Writer sources. Run targeted Writer table tests and Chrome formatting scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-12-30T04:28:00.042Z — VERIFY — ok

By: CODER

Note: Passed 11 targeted Chrome scenarios, 38 Writer tests, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-30T04:27:59.386Z, excerpt_hash=sha256:305e8b1a6b1ca00d1d1b9e26db33b20cb84ec2845ec59201e1adc2904a845de8

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612300422-PHQVQ6/blueprint/resolved-snapshot.json
- old_digest: 9e9c50d98761983861cb8cd420442c2b86621d91496e2db6bd33f3d5467d2c77
- current_digest: 9e9c50d98761983861cb8cd420442c2b86621d91496e2db6bd33f3d5467d2c77
- route_changed: no
- safe_command: agentplane blueprint snapshot 202612300422-PHQVQ6

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202612300422-PHQVQ6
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

Command: node_modules/.bin/playwright test --config apps/office/playwright.PHQVQ6.config.ts --project writer --workers=1 --timeout=30000 writer-viewport.spec.ts -g "mixed row"
Result: fail before fix. Applying Bottom and Table Cell Background Color to a mixed row with the requested format on its first cell left that row outside the viewport.
Command: cd apps/office && ../../node_modules/.bin/vite build
Command: node_modules/.bin/playwright test --config apps/office/playwright.PHQVQ6.config.ts --project writer --workers=1 --timeout=30000 writer-viewport.spec.ts -g "mixed row|same-size table changes with Bottom|same-size table changes with Table Cell Background Color|table metric viewport|stationary table caret|stationary cell after"
Command: node_modules/.bin/playwright test --config apps/office/playwright.PHQVQ6.config.ts --project writer --workers=1 --timeout=30000 writer-viewport.spec.ts -g "stationary cell after (Background|Borders)" --timeout=12000
Command: cd apps/office && npm run test:writer -- native-table-properties.test WriterTableBackground.test native-table-border-owner-history.test native-table-border-changed-items.test native-cell-alignment-owner.test native-row-height-owner-history.test --maxWorkers=1
Command: git diff --check && node_modules/.bin/eslint apps/office/e2e/writer-viewport.spec.ts apps/office/src/sw/source/core/frmedt/fetab.ts apps/office/src/sw/source/uibase/shells/basesh.ts apps/office/src/sw/source/uibase/shells/tabsh-background.ts apps/office/src/sw/browser/presentation/native-table-border-owner-history.test.tsx --max-warnings 0 && node_modules/.bin/prettier --check apps/office/e2e/writer-viewport.spec.ts apps/office/src/sw/source/core/frmedt/fetab.ts apps/office/src/sw/source/uibase/shells/basesh.ts apps/office/src/sw/source/uibase/shells/tabsh-background.ts apps/office/src/sw/browser/presentation/native-table-border-owner-history.test.tsx
Command: node -e 'const ts=require("typescript"), path=require("path"), cf=ts.readConfigFile("apps/office/tsconfig.json",ts.sys.readFile), config=ts.parseJsonConfigFileContent(cf.config,ts.sys,path.resolve("apps/office")), names=process.argv.slice(1).map(f=>path.resolve(f)), prog=ts.createProgram([...names,"apps/office/src/test/setup.ts",...config.fileNames.filter(x=>x.endsWith(".d.ts"))],{...config.options,types:[...config.options.types,"node"],noEmit:true}); for(const n of names){const f=prog.getSourceFile(n);for(const d of [...prog.getSyntacticDiagnostics(f),...prog.getSemanticDiagnostics(f)]){console.log(n,d.code,ts.flattenDiagnosticMessageText(d.messageText," "));process.exitCode=1}}' apps/office/e2e/writer-viewport.spec.ts apps/office/src/sw/source/core/frmedt/fetab.ts apps/office/src/sw/source/uibase/shells/basesh.ts apps/office/src/sw/source/uibase/shells/tabsh-background.ts apps/office/src/sw/browser/presentation/native-table-border-owner-history.test.tsx
Result: pass. Nine Chrome scenarios passed immediately after the fix, two more after correcting the Table options toolbar locator. All 38 Writer tests passed after asserting the new history flag alongside the original cursor.
Evidence: Pinned sw/source/core/frmedt/fetab.cxx SetBoxAlign, SetRowBackground, SetBoxBackground and SetTabBorders use EndAllActionAndCall. crsrsh.cxx EndAction requests SCROLLWIN and UpdateCursor makes the active selection visible. Checked mixed selection, commands and history.
Scope: Writer table alignment, background and borders. Compared pinned source without live desktop execution. Temporary Chrome configuration copied from .agentplane/tmp/playwright.local.config.ts and removed.

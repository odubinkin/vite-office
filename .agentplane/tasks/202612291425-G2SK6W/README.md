---
id: "202612291425-G2SK6W"
title: "Align Calc and Writer character formatting dialog layouts and tab navigation"
result_summary: "Align Calc and Writer character dialog tab navigation and scrolling"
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
  updated_at: "2026-12-29T14:26:05.902Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-12-29T14:31:29.594Z"
  updated_by: "CODER"
  note: "Passed 33 targeted Calc and Writer tests, 5 Chrome scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-12-29T14:31:30.107Z"
  updated_by: "EVALUATOR"
  note: "Align Calc and Writer character dialog tab navigation and scrolling"
  evaluated_sha: "82da978d6a903668f33668ed58549c6e7fb5de05"
  blueprint_digest: "96b88c0d0fccdeb999249d658a1ca93eb769edb91832b0a6ab0e06f929501aa9"
  evidence_refs:
    - ".agentplane/tasks/202612291425-G2SK6W/README.md"
    - ".agentplane/tasks/202612291425-G2SK6W/quality/20261229-143130107-recovery-context/quality-report.json"
    - ".agentplane/tasks/202612291425-G2SK6W/quality/20261229-143130107-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202612291425-G2SK6W/quality/20261229-143130107-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202612291425-G2SK6W/blueprint/resolved-snapshot.json"
    - "82da978d6a903668f33668ed58549c6e7fb5de05"
  findings:
    - "Passed 33 targeted Calc and Writer tests, 5 Chrome scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check."
commit:
  hash: "82da978d6a903668f33668ed58549c6e7fb5de05"
  message: "🐛 G2SK6W code: Align Calc and Writer character dialog tab navigation and scrolling"
comments:
  -
    author: "CODER"
    body: "Start: Validate character dialog geometry and keyboard navigation on the two editor surfaces."
  -
    author: "CODER"
    body: "Verified: Passed 33 targeted Calc and Writer tests, 5 Chrome scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check."
events:
  -
    type: "status"
    at: "2026-12-29T14:26:06.277Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Validate character dialog geometry and keyboard navigation on the two editor surfaces."
  -
    type: "verify"
    at: "2026-12-29T14:31:29.594Z"
    author: "CODER"
    state: "ok"
    note: "Passed 33 targeted Calc and Writer tests, 5 Chrome scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check."
  -
    type: "status"
    at: "2026-12-29T14:32:40.179Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: Passed 33 targeted Calc and Writer tests, 5 Chrome scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check."
doc_version: 3
doc_updated_at: "2026-12-29T14:32:40.180Z"
doc_updated_by: "CODER"
description: "Review both connected character formatting dialogs for clipped controls, inconsistent action bars and keyboard tab behavior. Verify compact and desktop layouts without expanding the command set."
sections:
  Summary: |-
    Align Calc and Writer character formatting dialog layouts and tab navigation

    Review both connected character formatting dialogs for clipped controls, inconsistent action bars and keyboard tab behavior. Verify compact and desktop layouts without expanding the command set.
  Scope: |-
    - In scope: Review both connected character formatting dialogs for clipped controls, inconsistent action bars and keyboard tab behavior. Verify compact and desktop layouts without expanding the command set.
    - Out of scope: unrelated refactors not required for "Align Calc and Writer character formatting dialog layouts and tab navigation".
  Plan: "Trace the two character notebooks and compare keyboard handling to pinned VCL. Reproduce compact layout issues, align shared panels and keyboard behavior, then verify affected formatting commands."
  Verify Steps: |-
    1. Compare native tab behavior and shared application dialog styles.
    2. Run targeted Calc and Writer character formatting tests and Chrome checks at desktop and compact sizes.
    3. Run ESLint, Prettier and git diff --check on changes.
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-12-29T14:31:29.594Z — VERIFY — ok

    By: CODER

    Note: Passed 33 targeted Calc and Writer tests, 5 Chrome scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-29T14:31:28.947Z, excerpt_hash=sha256:6308744193d2ac64529b25d7bb95b9d38a53b16cf851e1ff425c597fb13fe87a

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612291425-G2SK6W/blueprint/resolved-snapshot.json
    - old_digest: 96b88c0d0fccdeb999249d658a1ca93eb769edb91832b0a6ab0e06f929501aa9
    - current_digest: 96b88c0d0fccdeb999249d658a1ca93eb769edb91832b0a6ab0e06f929501aa9
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202612291425-G2SK6W

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202612291425-G2SK6W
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
    Command: cd apps/office && npm run test:calc -- calc-character-dialog calc-format-cells --maxWorkers=1 --testTimeout=120000 && npm run test:writer -- WriterSearchEmphasis WriterCommentFormatAll --maxWorkers=1 --testTimeout=120000
    Command: node_modules/.bin/playwright test --config apps/office/playwright.G2SK6W.config.ts --workers=1 shared/character-dialog.spec.ts writer-search.spec.ts -g "Character keeps tabs|restores manual position|preserves independent word-only|paragraph hyphenation and preserves"
    Command: git diff --check && node_modules/.bin/eslint apps/office/e2e/shared/character-dialog.spec.ts apps/office/src/sc/browser/presentation/attrdlg/FontTabPage.tsx apps/office/src/sc/browser/presentation/miscdlgs/ScCharDlg.tsx apps/office/src/sw/browser/presentation/WriterCharacterDialog.tsx apps/office/src/vcl/browser/tab-control.ts --max-warnings 0 && node_modules/.bin/prettier --check apps/office/e2e/shared/character-dialog.spec.ts apps/office/src/sc/browser/presentation/attrdlg/FontTabPage.tsx apps/office/src/sc/browser/presentation/miscdlgs/ScCharDlg.tsx apps/office/src/sw/browser/presentation/WriterCharacterDialog.tsx apps/office/src/vcl/browser/tab-control.ts
    Command: node -e 'const ts=require("typescript"), path=require("path"), cf=ts.readConfigFile("apps/office/tsconfig.json",ts.sys.readFile), config=ts.parseJsonConfigFileContent(cf.config,ts.sys,path.resolve("apps/office")), names=process.argv.slice(1).map(f=>path.resolve(f)), prog=ts.createProgram([...names,"apps/office/src/test/setup.ts",...config.fileNames.filter(x=>x.endsWith(".d.ts"))],{...config.options,types:[...config.options.types,"node"],noEmit:true}); for(const n of names){const f=prog.getSourceFile(n);for(const d of [...prog.getSyntacticDiagnostics(f),...prog.getSemanticDiagnostics(f)]){console.log(n,d.code,ts.flattenDiagnosticMessageText(d.messageText," "));process.exitCode=1}}' apps/office/e2e/shared/character-dialog.spec.ts apps/office/src/sc/browser/presentation/attrdlg/FontTabPage.tsx apps/office/src/sc/browser/presentation/miscdlgs/ScCharDlg.tsx apps/office/src/sw/browser/presentation/WriterCharacterDialog.tsx apps/office/src/vcl/browser/tab-control.ts
    Result: pass
    Evidence: Compared pinned TabControl::ImplHandleKeyEvent and ImplActivateTabPage with the VCL keyboard helper. Before fixes Calc failed to switch tabs from an input and Writer OK was outside the viewport. Shared scrolling transferred 348 and 432 pixels between pages. Verified independent scrolling, visible actions and fields at 320x600, 640x360 and 1280x800, nested script focus and Writer formatting persistence. Ctrl+Tab used synthetic key dispatch because browsers can reserve this shortcut. Writer unit tests logged optional canvas warnings. Real rendering checks ran with installed Chrome via a temporary config that was removed.
    Scope: Existing character formatting notebooks and script tabs. No file workflow changes.
id_source: "generated"
---
## Summary

Align Calc and Writer character formatting dialog layouts and tab navigation

Review both connected character formatting dialogs for clipped controls, inconsistent action bars and keyboard tab behavior. Verify compact and desktop layouts without expanding the command set.

## Scope

- In scope: Review both connected character formatting dialogs for clipped controls, inconsistent action bars and keyboard tab behavior. Verify compact and desktop layouts without expanding the command set.
- Out of scope: unrelated refactors not required for "Align Calc and Writer character formatting dialog layouts and tab navigation".

## Plan

Trace the two character notebooks and compare keyboard handling to pinned VCL. Reproduce compact layout issues, align shared panels and keyboard behavior, then verify affected formatting commands.

## Verify Steps

1. Compare native tab behavior and shared application dialog styles.
2. Run targeted Calc and Writer character formatting tests and Chrome checks at desktop and compact sizes.
3. Run ESLint, Prettier and git diff --check on changes.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-12-29T14:31:29.594Z — VERIFY — ok

By: CODER

Note: Passed 33 targeted Calc and Writer tests, 5 Chrome scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-29T14:31:28.947Z, excerpt_hash=sha256:6308744193d2ac64529b25d7bb95b9d38a53b16cf851e1ff425c597fb13fe87a

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612291425-G2SK6W/blueprint/resolved-snapshot.json
- old_digest: 96b88c0d0fccdeb999249d658a1ca93eb769edb91832b0a6ab0e06f929501aa9
- current_digest: 96b88c0d0fccdeb999249d658a1ca93eb769edb91832b0a6ab0e06f929501aa9
- route_changed: no
- safe_command: agentplane blueprint snapshot 202612291425-G2SK6W

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202612291425-G2SK6W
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
Command: cd apps/office && npm run test:calc -- calc-character-dialog calc-format-cells --maxWorkers=1 --testTimeout=120000 && npm run test:writer -- WriterSearchEmphasis WriterCommentFormatAll --maxWorkers=1 --testTimeout=120000
Command: node_modules/.bin/playwright test --config apps/office/playwright.G2SK6W.config.ts --workers=1 shared/character-dialog.spec.ts writer-search.spec.ts -g "Character keeps tabs|restores manual position|preserves independent word-only|paragraph hyphenation and preserves"
Command: git diff --check && node_modules/.bin/eslint apps/office/e2e/shared/character-dialog.spec.ts apps/office/src/sc/browser/presentation/attrdlg/FontTabPage.tsx apps/office/src/sc/browser/presentation/miscdlgs/ScCharDlg.tsx apps/office/src/sw/browser/presentation/WriterCharacterDialog.tsx apps/office/src/vcl/browser/tab-control.ts --max-warnings 0 && node_modules/.bin/prettier --check apps/office/e2e/shared/character-dialog.spec.ts apps/office/src/sc/browser/presentation/attrdlg/FontTabPage.tsx apps/office/src/sc/browser/presentation/miscdlgs/ScCharDlg.tsx apps/office/src/sw/browser/presentation/WriterCharacterDialog.tsx apps/office/src/vcl/browser/tab-control.ts
Command: node -e 'const ts=require("typescript"), path=require("path"), cf=ts.readConfigFile("apps/office/tsconfig.json",ts.sys.readFile), config=ts.parseJsonConfigFileContent(cf.config,ts.sys,path.resolve("apps/office")), names=process.argv.slice(1).map(f=>path.resolve(f)), prog=ts.createProgram([...names,"apps/office/src/test/setup.ts",...config.fileNames.filter(x=>x.endsWith(".d.ts"))],{...config.options,types:[...config.options.types,"node"],noEmit:true}); for(const n of names){const f=prog.getSourceFile(n);for(const d of [...prog.getSyntacticDiagnostics(f),...prog.getSemanticDiagnostics(f)]){console.log(n,d.code,ts.flattenDiagnosticMessageText(d.messageText," "));process.exitCode=1}}' apps/office/e2e/shared/character-dialog.spec.ts apps/office/src/sc/browser/presentation/attrdlg/FontTabPage.tsx apps/office/src/sc/browser/presentation/miscdlgs/ScCharDlg.tsx apps/office/src/sw/browser/presentation/WriterCharacterDialog.tsx apps/office/src/vcl/browser/tab-control.ts
Result: pass
Evidence: Compared pinned TabControl::ImplHandleKeyEvent and ImplActivateTabPage with the VCL keyboard helper. Before fixes Calc failed to switch tabs from an input and Writer OK was outside the viewport. Shared scrolling transferred 348 and 432 pixels between pages. Verified independent scrolling, visible actions and fields at 320x600, 640x360 and 1280x800, nested script focus and Writer formatting persistence. Ctrl+Tab used synthetic key dispatch because browsers can reserve this shortcut. Writer unit tests logged optional canvas warnings. Real rendering checks ran with installed Chrome via a temporary config that was removed.
Scope: Existing character formatting notebooks and script tabs. No file workflow changes.

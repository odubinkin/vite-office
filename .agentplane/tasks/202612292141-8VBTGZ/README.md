---
id: "202612292141-8VBTGZ"
title: "Keep Calc comment captions usable at worksheet boundaries"
result_summary: "Fit Calc comment editors and captions inside the visible worksheet"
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
  updated_at: "2026-12-29T21:42:21.361Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-12-29T21:45:24.858Z"
  updated_by: "CODER"
  note: "Passed 23 targeted Calc tests, 10 Chrome scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-12-29T21:45:25.379Z"
  updated_by: "EVALUATOR"
  note: "Fit Calc comment editors and captions inside the visible worksheet"
  evaluated_sha: "0bbfd83cc34368126bf54f27551c0995aa95507c"
  blueprint_digest: "5b03e3cfa3b726c92329ebe63c6a7c4de35fa6525164d98ec2e8a50609ff5fa2"
  evidence_refs:
    - ".agentplane/tasks/202612292141-8VBTGZ/README.md"
    - ".agentplane/tasks/202612292141-8VBTGZ/quality/20261229-214525379-recovery-context/quality-report.json"
    - ".agentplane/tasks/202612292141-8VBTGZ/quality/20261229-214525379-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202612292141-8VBTGZ/quality/20261229-214525379-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202612292141-8VBTGZ/blueprint/resolved-snapshot.json"
    - "0bbfd83cc34368126bf54f27551c0995aa95507c"
  findings:
    - "Passed 23 targeted Calc tests, 10 Chrome scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check."
commit:
  hash: "0bbfd83cc34368126bf54f27551c0995aa95507c"
  message: "🐛 8VBTGZ code: Fit Calc comment editors and captions inside the visible worksheet"
comments:
  -
    author: "CODER"
    body: "Start: align Calc comment placement at worksheet edges."
  -
    author: "CODER"
    body: "Verified: Passed 23 targeted Calc tests, 10 Chrome scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check."
events:
  -
    type: "status"
    at: "2026-12-29T21:42:21.717Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: align Calc comment placement at worksheet edges."
  -
    type: "verify"
    at: "2026-12-29T21:45:24.858Z"
    author: "CODER"
    state: "ok"
    note: "Passed 23 targeted Calc tests, 10 Chrome scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check."
  -
    type: "status"
    at: "2026-12-29T21:46:30.387Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: Passed 23 targeted Calc tests, 10 Chrome scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check."
doc_version: 3
doc_updated_at: "2026-12-29T21:46:30.388Z"
doc_updated_by: "CODER"
description: "Audit the existing Calc comment caption and editor placement against pinned LibreOffice. Correct verified clipping and focus issues in normal and compact panes and test the connected flows."
sections:
  Summary: |-
    Keep Calc comment captions usable at worksheet boundaries

    Audit the existing Calc comment caption and editor placement against pinned LibreOffice. Correct verified clipping and focus issues in normal and compact panes and test the connected flows.
  Scope: |-
    - In scope: Audit the existing Calc comment caption and editor placement against pinned LibreOffice. Correct verified clipping and focus issues in normal and compact panes and test the connected flows.
    - Out of scope: unrelated refactors not required for "Keep Calc comment captions usable at worksheet boundaries".
  Plan: "Compare pinned Calc caption positioning and EditNote visibility, reproduce edge clipping in Chrome, correct the connected comment captions and editor, verify readable bounds, focus, compact sizing and persistence. No additional commands."
  Verify Steps: "Compare postit.cxx and viewfun6.cxx. Run targeted Calc comment and Navigator unit and Chrome grid scenarios with a Vite build. Check ESLint, Prettier, scoped TypeScript diagnostics and git diff --check."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-12-29T21:45:24.858Z — VERIFY — ok

    By: CODER

    Note: Passed 23 targeted Calc tests, 10 Chrome scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-29T21:45:24.207Z, excerpt_hash=sha256:7d3db2db0e8564effe907b03db6117bbce378107623b625f93158d934e6b87ec

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612292141-8VBTGZ/blueprint/resolved-snapshot.json
    - old_digest: 5b03e3cfa3b726c92329ebe63c6a7c4de35fa6525164d98ec2e8a50609ff5fa2
    - current_digest: 5b03e3cfa3b726c92329ebe63c6a7c4de35fa6525164d98ec2e8a50609ff5fa2
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202612292141-8VBTGZ

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202612292141-8VBTGZ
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
    Command: node_modules/.bin/playwright test --config apps/office/playwright.8VBTGZ.config.ts --workers=1 calc/comment-overlay.spec.ts calc/navigator-tree.spec.ts --timeout=40000 -g "Calc boundary comment"
    Result: fail before implementation. Only 88.5 percent of the comment editor height was visible at the trailing bottom cell on both 1280px and 390px screens.
    Command: cd apps/office && ../../node_modules/.bin/vite build
    Command: cd apps/office && npm run test:calc -- calc-sheet-rename.test.tsx calc-options.test.tsx calc-input-mode.test.tsx --maxWorkers=1 --testTimeout=120000
    Command: node_modules/.bin/playwright test --config apps/office/playwright.8VBTGZ.config.ts --workers=1 calc/comment-overlay.spec.ts calc/navigator-tree.spec.ts --timeout=40000
    Command: git diff --check && node_modules/.bin/eslint apps/office/e2e/calc/comment-overlay.spec.ts apps/office/src/sc/browser/presentation/ScGridWindow.tsx apps/office/src/sc/browser/presentation/ScNoteCaptionEditor.tsx apps/office/src/sc/browser/presentation/ScNoteOverlay.tsx --max-warnings 0 && node_modules/.bin/prettier --check apps/office/e2e/calc/comment-overlay.spec.ts apps/office/src/sc/browser/presentation/ScGridWindow.tsx apps/office/src/sc/browser/presentation/ScNoteCaptionEditor.tsx apps/office/src/sc/browser/presentation/ScNoteOverlay.tsx
    Command: node -e 'const ts=require("typescript"), path=require("path"), cf=ts.readConfigFile("apps/office/tsconfig.json",ts.sys.readFile), config=ts.parseJsonConfigFileContent(cf.config,ts.sys,path.resolve("apps/office")), names=process.argv.slice(1).map(f=>path.resolve(f)), prog=ts.createProgram([...names,"apps/office/src/test/setup.ts",...config.fileNames.filter(x=>x.endsWith(".d.ts"))],{...config.options,types:[...config.options.types,"node"],noEmit:true}); for(const n of names){const f=prog.getSourceFile(n);for(const d of [...prog.getSyntacticDiagnostics(f),...prog.getSemanticDiagnostics(f)]){console.log(n,d.code,ts.flattenDiagnosticMessageText(d.messageText," "));process.exitCode=1}}' apps/office/e2e/calc/comment-overlay.spec.ts apps/office/src/sc/browser/presentation/ScGridWindow.tsx apps/office/src/sc/browser/presentation/ScNoteCaptionEditor.tsx apps/office/src/sc/browser/presentation/ScNoteOverlay.tsx
    Result: pass after separating requested keyboard help from permanent overscan caption filtering. Initial short timer failure resolved.
    Evidence: Compared postit.cxx AutoPlaceCaption and viewfun6.cxx EditNote. Chrome verified the entire editor, transient help and persistent four-line caption at 1280, 390 and 320 pixels with left and above placement assertions.
    Scope: Browser overlays use native placement preferences and move the overlay rather than scrolling the sheet for editing. Captions larger than the pane are size constrained. Temporary Chrome config copied from .agentplane/tmp/playwright.local.config.ts and removed.
id_source: "generated"
---
## Summary

Keep Calc comment captions usable at worksheet boundaries

Audit the existing Calc comment caption and editor placement against pinned LibreOffice. Correct verified clipping and focus issues in normal and compact panes and test the connected flows.

## Scope

- In scope: Audit the existing Calc comment caption and editor placement against pinned LibreOffice. Correct verified clipping and focus issues in normal and compact panes and test the connected flows.
- Out of scope: unrelated refactors not required for "Keep Calc comment captions usable at worksheet boundaries".

## Plan

Compare pinned Calc caption positioning and EditNote visibility, reproduce edge clipping in Chrome, correct the connected comment captions and editor, verify readable bounds, focus, compact sizing and persistence. No additional commands.

## Verify Steps

Compare postit.cxx and viewfun6.cxx. Run targeted Calc comment and Navigator unit and Chrome grid scenarios with a Vite build. Check ESLint, Prettier, scoped TypeScript diagnostics and git diff --check.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-12-29T21:45:24.858Z — VERIFY — ok

By: CODER

Note: Passed 23 targeted Calc tests, 10 Chrome scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-29T21:45:24.207Z, excerpt_hash=sha256:7d3db2db0e8564effe907b03db6117bbce378107623b625f93158d934e6b87ec

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612292141-8VBTGZ/blueprint/resolved-snapshot.json
- old_digest: 5b03e3cfa3b726c92329ebe63c6a7c4de35fa6525164d98ec2e8a50609ff5fa2
- current_digest: 5b03e3cfa3b726c92329ebe63c6a7c4de35fa6525164d98ec2e8a50609ff5fa2
- route_changed: no
- safe_command: agentplane blueprint snapshot 202612292141-8VBTGZ

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202612292141-8VBTGZ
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

Command: node_modules/.bin/playwright test --config apps/office/playwright.8VBTGZ.config.ts --workers=1 calc/comment-overlay.spec.ts calc/navigator-tree.spec.ts --timeout=40000 -g "Calc boundary comment"
Result: fail before implementation. Only 88.5 percent of the comment editor height was visible at the trailing bottom cell on both 1280px and 390px screens.
Command: cd apps/office && ../../node_modules/.bin/vite build
Command: cd apps/office && npm run test:calc -- calc-sheet-rename.test.tsx calc-options.test.tsx calc-input-mode.test.tsx --maxWorkers=1 --testTimeout=120000
Command: node_modules/.bin/playwright test --config apps/office/playwright.8VBTGZ.config.ts --workers=1 calc/comment-overlay.spec.ts calc/navigator-tree.spec.ts --timeout=40000
Command: git diff --check && node_modules/.bin/eslint apps/office/e2e/calc/comment-overlay.spec.ts apps/office/src/sc/browser/presentation/ScGridWindow.tsx apps/office/src/sc/browser/presentation/ScNoteCaptionEditor.tsx apps/office/src/sc/browser/presentation/ScNoteOverlay.tsx --max-warnings 0 && node_modules/.bin/prettier --check apps/office/e2e/calc/comment-overlay.spec.ts apps/office/src/sc/browser/presentation/ScGridWindow.tsx apps/office/src/sc/browser/presentation/ScNoteCaptionEditor.tsx apps/office/src/sc/browser/presentation/ScNoteOverlay.tsx
Command: node -e 'const ts=require("typescript"), path=require("path"), cf=ts.readConfigFile("apps/office/tsconfig.json",ts.sys.readFile), config=ts.parseJsonConfigFileContent(cf.config,ts.sys,path.resolve("apps/office")), names=process.argv.slice(1).map(f=>path.resolve(f)), prog=ts.createProgram([...names,"apps/office/src/test/setup.ts",...config.fileNames.filter(x=>x.endsWith(".d.ts"))],{...config.options,types:[...config.options.types,"node"],noEmit:true}); for(const n of names){const f=prog.getSourceFile(n);for(const d of [...prog.getSyntacticDiagnostics(f),...prog.getSemanticDiagnostics(f)]){console.log(n,d.code,ts.flattenDiagnosticMessageText(d.messageText," "));process.exitCode=1}}' apps/office/e2e/calc/comment-overlay.spec.ts apps/office/src/sc/browser/presentation/ScGridWindow.tsx apps/office/src/sc/browser/presentation/ScNoteCaptionEditor.tsx apps/office/src/sc/browser/presentation/ScNoteOverlay.tsx
Result: pass after separating requested keyboard help from permanent overscan caption filtering. Initial short timer failure resolved.
Evidence: Compared postit.cxx AutoPlaceCaption and viewfun6.cxx EditNote. Chrome verified the entire editor, transient help and persistent four-line caption at 1280, 390 and 320 pixels with left and above placement assertions.
Scope: Browser overlays use native placement preferences and move the overlay rather than scrolling the sheet for editing. Captions larger than the pane are size constrained. Temporary Chrome config copied from .agentplane/tmp/playwright.local.config.ts and removed.

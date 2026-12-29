---
id: "202612292146-H8MWBR"
title: "Audit Writer viewport stability during editing in long documents"
result_summary: "Restore Writer comment edit positions and reveal the active line in long notes"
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
  updated_at: "2026-12-29T21:48:15.399Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-12-29T21:51:13.391Z"
  updated_by: "CODER"
  note: "Passed 35 targeted Writer tests, 10 Chrome scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-12-29T21:51:13.907Z"
  updated_by: "EVALUATOR"
  note: "Restore Writer comment edit positions and reveal the active line in long notes"
  evaluated_sha: "69f10ab24c1cac04c83ca537e5923a6547962813"
  blueprint_digest: "55f159391faefddf0dea2d7078205476ef0e7bcacf9aabb4e7b135602ac06784"
  evidence_refs:
    - ".agentplane/tasks/202612292146-H8MWBR/README.md"
    - ".agentplane/tasks/202612292146-H8MWBR/quality/20261229-215113907-recovery-context/quality-report.json"
    - ".agentplane/tasks/202612292146-H8MWBR/quality/20261229-215113907-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202612292146-H8MWBR/quality/20261229-215113907-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202612292146-H8MWBR/blueprint/resolved-snapshot.json"
    - "69f10ab24c1cac04c83ca537e5923a6547962813"
  findings:
    - "Passed 35 targeted Writer tests, 10 Chrome scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check."
commit:
  hash: "69f10ab24c1cac04c83ca537e5923a6547962813"
  message: "🐛 H8MWBR code: Restore Writer comment edit positions and reveal the active line in long notes"
comments:
  -
    author: "CODER"
    body: "Start: align Writer comment scrolling and history caret restoration."
  -
    author: "CODER"
    body: "Verified: Passed 35 targeted Writer tests, 10 Chrome scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check."
events:
  -
    type: "status"
    at: "2026-12-29T21:48:15.785Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: align Writer comment scrolling and history caret restoration."
  -
    type: "verify"
    at: "2026-12-29T21:51:13.391Z"
    author: "CODER"
    state: "ok"
    note: "Passed 35 targeted Writer tests, 10 Chrome scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check."
  -
    type: "status"
    at: "2026-12-29T21:52:19.145Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: Passed 35 targeted Writer tests, 10 Chrome scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check."
doc_version: 3
doc_updated_at: "2026-12-29T21:52:19.145Z"
doc_updated_by: "CODER"
description: "Compare connected Writer edit and focus paths to pinned LibreOffice and correct confirmed viewport or caret jumps in multipage documents. Verify with focused regressions."
sections:
  Summary: |-
    Audit Writer viewport stability during editing in long documents

    Compare connected Writer edit and focus paths to pinned LibreOffice and correct confirmed viewport or caret jumps in multipage documents. Verify with focused regressions.
  Scope: |-
    - In scope: Compare connected Writer edit and focus paths to pinned LibreOffice and correct confirmed viewport or caret jumps in multipage documents. Verify with focused regressions.
    - Out of scope: unrelated refactors not required for "Audit Writer viewport stability during editing in long documents".
  Plan: "Compare pinned Writer annotation and EditEngine cursor behavior, reproduce comment caret jumps in Chrome, correct the connected Writer comment editing and history, verify caret visibility, focus, and continued typing on later pages. No additional commands."
  Verify Steps: "Compare PostItMgr.cxx, impedit.cxx and editundo.cxx. Run targeted Writer comment unit and Chrome document scenarios with a Vite build. Check ESLint, Prettier, scoped TypeScript diagnostics and git diff --check."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-12-29T21:51:13.391Z — VERIFY — ok

    By: CODER

    Note: Passed 35 targeted Writer tests, 10 Chrome scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-29T21:51:12.755Z, excerpt_hash=sha256:5a5779263837da5f98f8f6cc2f3a65d3fe11325d4212ecd7b3d111f887b49338

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612292146-H8MWBR/blueprint/resolved-snapshot.json
    - old_digest: 55f159391faefddf0dea2d7078205476ef0e7bcacf9aabb4e7b135602ac06784
    - current_digest: 55f159391faefddf0dea2d7078205476ef0e7bcacf9aabb4e7b135602ac06784
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202612292146-H8MWBR

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202612292146-H8MWBR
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
    Command: node_modules/.bin/playwright test --config apps/office/playwright.H8MWBR.config.ts --workers=1 writer-comment-travel.spec.ts writer-viewport.spec.ts --timeout=45000 -g "Writer comment caret"
    Result: fail before implementation. Continued input appeared at the start of the note after undo and redo. In a long note the editing line was clipped.
    Command: cd apps/office && ../../node_modules/.bin/vite build
    Command: cd apps/office && npm run test:writer -- WriterCommentsSidebar.test.tsx WriterCommentReply.test.tsx WriterCommentDeletion.test.tsx WriterCommentFormatAll.test.tsx --maxWorkers=1 --testTimeout=120000
    Command: node_modules/.bin/playwright test --config apps/office/playwright.H8MWBR.config.ts --workers=1 writer-comment-travel.spec.ts writer-viewport.spec.ts --timeout=45000 -g "comment|editing and formatting on a later page|typing and redoing"
    Command: git diff --check && node_modules/.bin/eslint apps/office/e2e/writer-comment-travel.spec.ts apps/office/src/sw/browser/presentation/WriterCommentsSidebar.test.tsx apps/office/src/sw/browser/presentation/WriterCommentsSidebar.tsx apps/office/src/sw/browser/presentation/writer-comment-editor.ts --max-warnings 0 && node_modules/.bin/prettier --check apps/office/e2e/writer-comment-travel.spec.ts apps/office/src/sw/browser/presentation/WriterCommentsSidebar.test.tsx apps/office/src/sw/browser/presentation/WriterCommentsSidebar.tsx apps/office/src/sw/browser/presentation/writer-comment-editor.ts
    Command: node -e 'const ts=require("typescript"), path=require("path"), cf=ts.readConfigFile("apps/office/tsconfig.json",ts.sys.readFile), config=ts.parseJsonConfigFileContent(cf.config,ts.sys,path.resolve("apps/office")), names=process.argv.slice(1).map(f=>path.resolve(f)), prog=ts.createProgram([...names,"apps/office/src/test/setup.ts",...config.fileNames.filter(x=>x.endsWith(".d.ts"))],{...config.options,types:[...config.options.types,"node"],noEmit:true}); for(const n of names){const f=prog.getSourceFile(n);for(const d of [...prog.getSyntacticDiagnostics(f),...prog.getSemanticDiagnostics(f)]){console.log(n,d.code,ts.flattenDiagnosticMessageText(d.messageText," "));process.exitCode=1}}' apps/office/e2e/writer-comment-travel.spec.ts apps/office/src/sw/browser/presentation/WriterCommentsSidebar.test.tsx apps/office/src/sw/browser/presentation/WriterCommentsSidebar.tsx apps/office/src/sw/browser/presentation/writer-comment-editor.ts
    Result: pass
    Evidence: Compared pinned PostItMgr.cxx MakeVisible, impedit.cxx ImpEditView::ShowCursor and editundo.cxx Undo and Redo collapse to the restored edit end. Chrome verified continued typing and caret visibility in the thread and canvas on later pages. Vitest lacks canvas getContext, geometry checked in Chrome.
    Scope: Writer comment text history and scrolling. Temporary Chrome config copied from .agentplane/tmp/playwright.local.config.ts and removed.
id_source: "generated"
---
## Summary

Audit Writer viewport stability during editing in long documents

Compare connected Writer edit and focus paths to pinned LibreOffice and correct confirmed viewport or caret jumps in multipage documents. Verify with focused regressions.

## Scope

- In scope: Compare connected Writer edit and focus paths to pinned LibreOffice and correct confirmed viewport or caret jumps in multipage documents. Verify with focused regressions.
- Out of scope: unrelated refactors not required for "Audit Writer viewport stability during editing in long documents".

## Plan

Compare pinned Writer annotation and EditEngine cursor behavior, reproduce comment caret jumps in Chrome, correct the connected Writer comment editing and history, verify caret visibility, focus, and continued typing on later pages. No additional commands.

## Verify Steps

Compare PostItMgr.cxx, impedit.cxx and editundo.cxx. Run targeted Writer comment unit and Chrome document scenarios with a Vite build. Check ESLint, Prettier, scoped TypeScript diagnostics and git diff --check.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-12-29T21:51:13.391Z — VERIFY — ok

By: CODER

Note: Passed 35 targeted Writer tests, 10 Chrome scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-29T21:51:12.755Z, excerpt_hash=sha256:5a5779263837da5f98f8f6cc2f3a65d3fe11325d4212ecd7b3d111f887b49338

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612292146-H8MWBR/blueprint/resolved-snapshot.json
- old_digest: 55f159391faefddf0dea2d7078205476ef0e7bcacf9aabb4e7b135602ac06784
- current_digest: 55f159391faefddf0dea2d7078205476ef0e7bcacf9aabb4e7b135602ac06784
- route_changed: no
- safe_command: agentplane blueprint snapshot 202612292146-H8MWBR

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202612292146-H8MWBR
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

Command: node_modules/.bin/playwright test --config apps/office/playwright.H8MWBR.config.ts --workers=1 writer-comment-travel.spec.ts writer-viewport.spec.ts --timeout=45000 -g "Writer comment caret"
Result: fail before implementation. Continued input appeared at the start of the note after undo and redo. In a long note the editing line was clipped.
Command: cd apps/office && ../../node_modules/.bin/vite build
Command: cd apps/office && npm run test:writer -- WriterCommentsSidebar.test.tsx WriterCommentReply.test.tsx WriterCommentDeletion.test.tsx WriterCommentFormatAll.test.tsx --maxWorkers=1 --testTimeout=120000
Command: node_modules/.bin/playwright test --config apps/office/playwright.H8MWBR.config.ts --workers=1 writer-comment-travel.spec.ts writer-viewport.spec.ts --timeout=45000 -g "comment|editing and formatting on a later page|typing and redoing"
Command: git diff --check && node_modules/.bin/eslint apps/office/e2e/writer-comment-travel.spec.ts apps/office/src/sw/browser/presentation/WriterCommentsSidebar.test.tsx apps/office/src/sw/browser/presentation/WriterCommentsSidebar.tsx apps/office/src/sw/browser/presentation/writer-comment-editor.ts --max-warnings 0 && node_modules/.bin/prettier --check apps/office/e2e/writer-comment-travel.spec.ts apps/office/src/sw/browser/presentation/WriterCommentsSidebar.test.tsx apps/office/src/sw/browser/presentation/WriterCommentsSidebar.tsx apps/office/src/sw/browser/presentation/writer-comment-editor.ts
Command: node -e 'const ts=require("typescript"), path=require("path"), cf=ts.readConfigFile("apps/office/tsconfig.json",ts.sys.readFile), config=ts.parseJsonConfigFileContent(cf.config,ts.sys,path.resolve("apps/office")), names=process.argv.slice(1).map(f=>path.resolve(f)), prog=ts.createProgram([...names,"apps/office/src/test/setup.ts",...config.fileNames.filter(x=>x.endsWith(".d.ts"))],{...config.options,types:[...config.options.types,"node"],noEmit:true}); for(const n of names){const f=prog.getSourceFile(n);for(const d of [...prog.getSyntacticDiagnostics(f),...prog.getSemanticDiagnostics(f)]){console.log(n,d.code,ts.flattenDiagnosticMessageText(d.messageText," "));process.exitCode=1}}' apps/office/e2e/writer-comment-travel.spec.ts apps/office/src/sw/browser/presentation/WriterCommentsSidebar.test.tsx apps/office/src/sw/browser/presentation/WriterCommentsSidebar.tsx apps/office/src/sw/browser/presentation/writer-comment-editor.ts
Result: pass
Evidence: Compared pinned PostItMgr.cxx MakeVisible, impedit.cxx ImpEditView::ShowCursor and editundo.cxx Undo and Redo collapse to the restored edit end. Chrome verified continued typing and caret visibility in the thread and canvas on later pages. Vitest lacks canvas getContext, geometry checked in Chrome.
Scope: Writer comment text history and scrolling. Temporary Chrome config copied from .agentplane/tmp/playwright.local.config.ts and removed.

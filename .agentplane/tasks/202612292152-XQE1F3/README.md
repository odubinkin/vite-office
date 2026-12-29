---
id: "202612292152-XQE1F3"
title: "Audit Writer comment keyboard navigation and selection"
result_summary: "Preserve Writer comment selection direction and move from the active endpoint"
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
  updated_at: "2026-12-29T21:52:59.896Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-12-29T21:57:06.362Z"
  updated_by: "CODER"
  note: "Passed 35 targeted Writer tests, 14 Chrome scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-12-29T21:57:06.878Z"
  updated_by: "EVALUATOR"
  note: "Preserve Writer comment selection direction and move from the active endpoint"
  evaluated_sha: "25e2bd3e8d20feca3b6da1de1e3e3678c48de07b"
  blueprint_digest: "95bc58ae1bbfa2c55121507e65aabb260e9fabc07c366eae5929de139915b85f"
  evidence_refs:
    - ".agentplane/tasks/202612292152-XQE1F3/README.md"
    - ".agentplane/tasks/202612292152-XQE1F3/quality/20261229-215706878-recovery-context/quality-report.json"
    - ".agentplane/tasks/202612292152-XQE1F3/quality/20261229-215706878-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202612292152-XQE1F3/quality/20261229-215706878-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202612292152-XQE1F3/blueprint/resolved-snapshot.json"
    - "25e2bd3e8d20feca3b6da1de1e3e3678c48de07b"
  findings:
    - "Passed 35 targeted Writer tests, 14 Chrome scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check."
commit:
  hash: "25e2bd3e8d20feca3b6da1de1e3e3678c48de07b"
  message: "🐛 XQE1F3 code: Preserve Writer comment selection direction and move from the active endpoint"
comments:
  -
    author: "CODER"
    body: "Start: Compare keyboard behavior of existing Writer comment editor with pinned EditEngine and test in Chrome."
  -
    author: "CODER"
    body: "Verified: Passed 35 targeted Writer tests, 14 Chrome scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check."
events:
  -
    type: "status"
    at: "2026-12-29T21:53:00.252Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Compare keyboard behavior of existing Writer comment editor with pinned EditEngine and test in Chrome."
  -
    type: "verify"
    at: "2026-12-29T21:57:06.362Z"
    author: "CODER"
    state: "ok"
    note: "Passed 35 targeted Writer tests, 14 Chrome scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check."
  -
    type: "status"
    at: "2026-12-29T21:58:11.562Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: Passed 35 targeted Writer tests, 14 Chrome scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check."
doc_version: 3
doc_updated_at: "2026-12-29T21:58:11.563Z"
doc_updated_by: "CODER"
description: "Compare existing multi-line annotation editing with pinned EditEngine, correct confirmed keyboard navigation or selection discrepancies and cover them in targeted tests."
sections:
  Summary: |-
    Audit Writer comment keyboard navigation and selection

    Compare existing multi-line annotation editing with pinned EditEngine, correct confirmed keyboard navigation or selection discrepancies and cover them in targeted tests.
  Scope: |-
    - In scope: Compare existing multi-line annotation editing with pinned EditEngine, correct confirmed keyboard navigation or selection discrepancies and cover them in targeted tests.
    - Out of scope: unrelated refactors not required for "Audit Writer comment keyboard navigation and selection".
  Plan: "Compare navigation and selection against pinned EditEngine. Reproduce differences in the Writer sidebar. Correct existing editing behavior and add regression coverage."
  Verify Steps: "Inspect pinned source. Run targeted Writer sidebar unit tests and comment Chrome scenarios, scoped ESLint, Prettier and git diff --check."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-12-29T21:57:06.362Z — VERIFY — ok

    By: CODER

    Note: Passed 35 targeted Writer tests, 14 Chrome scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-29T21:57:05.714Z, excerpt_hash=sha256:86155f165eb2e70b3d6acedfe94f5cc55e15781a1894eaa904ccd7bf599cb090

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612292152-XQE1F3/blueprint/resolved-snapshot.json
    - old_digest: 95bc58ae1bbfa2c55121507e65aabb260e9fabc07c366eae5929de139915b85f
    - current_digest: 95bc58ae1bbfa2c55121507e65aabb260e9fabc07c366eae5929de139915b85f
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202612292152-XQE1F3

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202612292152-XQE1F3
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
    Command: node_modules/.bin/playwright test --config apps/office/playwright.XQE1F3.config.ts --workers=1 writer-comment-travel.spec.ts writer-viewport.spec.ts --timeout=45000 -g "Writer comment selection"
    Result: fail before fixes. Both arrows collapsed to range edges, bold reversed selection. Added cross-paragraph case exposed Ctrl+Home staying at end on macOS Chrome.
    Command: cd apps/office && ../../node_modules/.bin/vite build
    Command: cd apps/office && npm run test:writer -- WriterCommentsSidebar.test.tsx WriterCommentReply.test.tsx WriterCommentDeletion.test.tsx WriterCommentFormatAll.test.tsx --maxWorkers=1 --testTimeout=120000
    Command: node_modules/.bin/playwright test --config apps/office/playwright.XQE1F3.config.ts --workers=1 writer-comment-travel.spec.ts writer-viewport.spec.ts --timeout=45000 -g "comment|editing and formatting on a later page|typing and redoing"
    Command: git diff --check && node_modules/.bin/eslint apps/office/e2e/writer-comment-travel.spec.ts apps/office/src/sw/browser/presentation/WriterCommentsSidebar.test.tsx apps/office/src/sw/browser/presentation/writer-comment-editor.ts --max-warnings 0 && node_modules/.bin/prettier --check apps/office/e2e/writer-comment-travel.spec.ts apps/office/src/sw/browser/presentation/WriterCommentsSidebar.test.tsx apps/office/src/sw/browser/presentation/writer-comment-editor.ts
    Command: node -e 'const ts=require("typescript"), path=require("path"), cf=ts.readConfigFile("apps/office/tsconfig.json",ts.sys.readFile), config=ts.parseJsonConfigFileContent(cf.config,ts.sys,path.resolve("apps/office")), names=process.argv.slice(1).map(f=>path.resolve(f)), prog=ts.createProgram([...names,"apps/office/src/test/setup.ts",...config.fileNames.filter(x=>x.endsWith(".d.ts"))],{...config.options,types:[...config.options.types,"node"],noEmit:true}); for(const n of names){const f=prog.getSourceFile(n);for(const d of [...prog.getSyntacticDiagnostics(f),...prog.getSemanticDiagnostics(f)]){console.log(n,d.code,ts.flattenDiagnosticMessageText(d.messageText," "));process.exitCode=1}}' apps/office/e2e/writer-comment-travel.spec.ts apps/office/src/sw/browser/presentation/WriterCommentsSidebar.test.tsx apps/office/src/sw/browser/presentation/WriterCommentsSidebar.tsx apps/office/src/sw/browser/presentation/writer-comment-editor.ts
    Result: pass
    Evidence: Compared pinned editeng/source/editeng/impedit2.cxx MoveCursor using active endpoint and Ctrl+Home/End, and impedit5.cxx SetAttribs ordering a copy. Verified forward and backward ranges, Unicode, formatting and later pages in Chrome. Vitest lacks canvas getContext.
    Scope: Writer annotation keyboard selection. Temporary Chrome config copied from .agentplane/tmp/playwright.local.config.ts and removed.
id_source: "generated"
---
## Summary

Audit Writer comment keyboard navigation and selection

Compare existing multi-line annotation editing with pinned EditEngine, correct confirmed keyboard navigation or selection discrepancies and cover them in targeted tests.

## Scope

- In scope: Compare existing multi-line annotation editing with pinned EditEngine, correct confirmed keyboard navigation or selection discrepancies and cover them in targeted tests.
- Out of scope: unrelated refactors not required for "Audit Writer comment keyboard navigation and selection".

## Plan

Compare navigation and selection against pinned EditEngine. Reproduce differences in the Writer sidebar. Correct existing editing behavior and add regression coverage.

## Verify Steps

Inspect pinned source. Run targeted Writer sidebar unit tests and comment Chrome scenarios, scoped ESLint, Prettier and git diff --check.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-12-29T21:57:06.362Z — VERIFY — ok

By: CODER

Note: Passed 35 targeted Writer tests, 14 Chrome scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-29T21:57:05.714Z, excerpt_hash=sha256:86155f165eb2e70b3d6acedfe94f5cc55e15781a1894eaa904ccd7bf599cb090

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612292152-XQE1F3/blueprint/resolved-snapshot.json
- old_digest: 95bc58ae1bbfa2c55121507e65aabb260e9fabc07c366eae5929de139915b85f
- current_digest: 95bc58ae1bbfa2c55121507e65aabb260e9fabc07c366eae5929de139915b85f
- route_changed: no
- safe_command: agentplane blueprint snapshot 202612292152-XQE1F3

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202612292152-XQE1F3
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

Command: node_modules/.bin/playwright test --config apps/office/playwright.XQE1F3.config.ts --workers=1 writer-comment-travel.spec.ts writer-viewport.spec.ts --timeout=45000 -g "Writer comment selection"
Result: fail before fixes. Both arrows collapsed to range edges, bold reversed selection. Added cross-paragraph case exposed Ctrl+Home staying at end on macOS Chrome.
Command: cd apps/office && ../../node_modules/.bin/vite build
Command: cd apps/office && npm run test:writer -- WriterCommentsSidebar.test.tsx WriterCommentReply.test.tsx WriterCommentDeletion.test.tsx WriterCommentFormatAll.test.tsx --maxWorkers=1 --testTimeout=120000
Command: node_modules/.bin/playwright test --config apps/office/playwright.XQE1F3.config.ts --workers=1 writer-comment-travel.spec.ts writer-viewport.spec.ts --timeout=45000 -g "comment|editing and formatting on a later page|typing and redoing"
Command: git diff --check && node_modules/.bin/eslint apps/office/e2e/writer-comment-travel.spec.ts apps/office/src/sw/browser/presentation/WriterCommentsSidebar.test.tsx apps/office/src/sw/browser/presentation/writer-comment-editor.ts --max-warnings 0 && node_modules/.bin/prettier --check apps/office/e2e/writer-comment-travel.spec.ts apps/office/src/sw/browser/presentation/WriterCommentsSidebar.test.tsx apps/office/src/sw/browser/presentation/writer-comment-editor.ts
Command: node -e 'const ts=require("typescript"), path=require("path"), cf=ts.readConfigFile("apps/office/tsconfig.json",ts.sys.readFile), config=ts.parseJsonConfigFileContent(cf.config,ts.sys,path.resolve("apps/office")), names=process.argv.slice(1).map(f=>path.resolve(f)), prog=ts.createProgram([...names,"apps/office/src/test/setup.ts",...config.fileNames.filter(x=>x.endsWith(".d.ts"))],{...config.options,types:[...config.options.types,"node"],noEmit:true}); for(const n of names){const f=prog.getSourceFile(n);for(const d of [...prog.getSyntacticDiagnostics(f),...prog.getSemanticDiagnostics(f)]){console.log(n,d.code,ts.flattenDiagnosticMessageText(d.messageText," "));process.exitCode=1}}' apps/office/e2e/writer-comment-travel.spec.ts apps/office/src/sw/browser/presentation/WriterCommentsSidebar.test.tsx apps/office/src/sw/browser/presentation/WriterCommentsSidebar.tsx apps/office/src/sw/browser/presentation/writer-comment-editor.ts
Result: pass
Evidence: Compared pinned editeng/source/editeng/impedit2.cxx MoveCursor using active endpoint and Ctrl+Home/End, and impedit5.cxx SetAttribs ordering a copy. Verified forward and backward ranges, Unicode, formatting and later pages in Chrome. Vitest lacks canvas getContext.
Scope: Writer annotation keyboard selection. Temporary Chrome config copied from .agentplane/tmp/playwright.local.config.ts and removed.

---
id: "202612292033-70MX9F"
title: "Align Writer toolbar table picker with native travel and insertion"
result_summary: "Keep Writer table dimensions visible and dismiss picker on focus exit"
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
  updated_at: "2026-12-29T20:33:49.727Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-12-29T20:36:52.730Z"
  updated_by: "CODER"
  note: "Passed 3 targeted Writer tests, 10 Chrome scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-12-29T20:36:53.243Z"
  updated_by: "EVALUATOR"
  note: "Keep Writer table dimensions visible and dismiss picker on focus exit"
  evaluated_sha: "a1616008dcedcd7962413844c3ceb8ed473008f6"
  blueprint_digest: "6122512f4983023e34e647feaa259ab65a3dde533d3164fc3f0613c0e3389f51"
  evidence_refs:
    - ".agentplane/tasks/202612292033-70MX9F/README.md"
    - ".agentplane/tasks/202612292033-70MX9F/quality/20261229-203653243-recovery-context/quality-report.json"
    - ".agentplane/tasks/202612292033-70MX9F/quality/20261229-203653243-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202612292033-70MX9F/quality/20261229-203653243-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202612292033-70MX9F/blueprint/resolved-snapshot.json"
    - "a1616008dcedcd7962413844c3ceb8ed473008f6"
  findings:
    - "Passed 3 targeted Writer tests, 10 Chrome scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check."
commit:
  hash: "a1616008dcedcd7962413844c3ceb8ed473008f6"
  message: "🐛 70MX9F code: Keep Writer table dimensions visible and dismiss picker on focus exit"
comments:
  -
    author: "CODER"
    body: "Start: Reproduce missing size preview or editor input on picker navigation. Correct placement and focus for existing quick insertion controls. Cover keyboard and pointer behavior without adding commands."
  -
    author: "CODER"
    body: "Verified: Passed 3 targeted Writer tests, 10 Chrome scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check."
events:
  -
    type: "status"
    at: "2026-12-29T20:33:50.087Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Reproduce missing size preview or editor input on picker navigation. Correct placement and focus for existing quick insertion controls. Cover keyboard and pointer behavior without adding commands."
  -
    type: "verify"
    at: "2026-12-29T20:36:52.730Z"
    author: "CODER"
    state: "ok"
    note: "Passed 3 targeted Writer tests, 10 Chrome scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check."
  -
    type: "status"
    at: "2026-12-29T20:37:58.116Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: Passed 3 targeted Writer tests, 10 Chrome scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check."
doc_version: 3
doc_updated_at: "2026-12-29T20:37:58.117Z"
doc_updated_by: "CODER"
description: "Compare existing Writer table picker with pinned LibreOffice. Correct keyboard and pointer selection, focus and placement gaps with targeted regression coverage."
sections:
  Summary: |-
    Align Writer toolbar table picker with native travel and insertion

    Compare existing Writer table picker with pinned LibreOffice. Correct keyboard and pointer selection, focus and placement gaps with targeted regression coverage.
  Scope: |-
    - In scope: Compare existing Writer table picker with pinned LibreOffice. Correct keyboard and pointer selection, focus and placement gaps with targeted regression coverage.
    - Out of scope: unrelated refactors not required for "Align Writer toolbar table picker with native travel and insertion".
  Plan: "Reproduce missing size preview or editor input on picker navigation. Correct placement and focus for existing quick insertion controls. Cover keyboard and pointer behavior without adding commands."
  Verify Steps: "Compare pinned layctrl.cxx. Run targeted Writer quick controls and Chrome table picker checks with short viewport and keyboard or mouse insertion, build, scoped TS diagnostics, ESLint, Prettier and git diff --check."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-12-29T20:36:52.730Z — VERIFY — ok

    By: CODER

    Note: Passed 3 targeted Writer tests, 10 Chrome scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-29T20:36:52.086Z, excerpt_hash=sha256:6a6d2126c9555b18f262345ad33329b4354d31700259e27dfd34a946a3e82f1d

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612292033-70MX9F/blueprint/resolved-snapshot.json
    - old_digest: 6122512f4983023e34e647feaa259ab65a3dde533d3164fc3f0613c0e3389f51
    - current_digest: 6122512f4983023e34e647feaa259ab65a3dde533d3164fc3f0613c0e3389f51
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202612292033-70MX9F

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202612292033-70MX9F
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
    Command: node_modules/.bin/playwright test --config apps/office/playwright.70MX9F.config.ts --workers=1 writer-table-navigation.spec.ts writer-responsive-sidebar.spec.ts writer-insert-table-dialog.spec.ts --timeout=45000 -g "table picker returns|table picker preview"
    Result: fail before implementation. Last-row dimension tip had zero visible area at 800x300. Keyboard and mouse immediate typing already worked.
    Command: node_modules/.bin/playwright test --config apps/office/playwright.70MX9F.config.ts --workers=1 writer-table-navigation.spec.ts writer-responsive-sidebar.spec.ts writer-insert-table-dialog.spec.ts --timeout=45000 -g "table picker dismisses"
    Result: fail before focus dismissal. Ctrl+F6 focused the document but left the grid open.
    Command: cd apps/office && ../../node_modules/.bin/vite build
    Command: cd apps/office && npm run test:writer -- WriterUpstreamQuickControls.test.tsx WriterUpstreamEntryPoints.test.tsx --maxWorkers=1 --testTimeout=120000
    Command: node_modules/.bin/playwright test --config apps/office/playwright.70MX9F.config.ts --workers=1 writer-table-navigation.spec.ts writer-responsive-sidebar.spec.ts writer-insert-table-dialog.spec.ts --timeout=45000 -g "table picker|table grid|drag directly from Insert Table|compact Insert Table"
    Command: git diff --check && node_modules/.bin/eslint apps/office/e2e/writer-table-navigation.spec.ts apps/office/src/sw/browser/presentation/WriterTableInsertControl.tsx --max-warnings 0 && node_modules/.bin/prettier --check apps/office/e2e/writer-table-navigation.spec.ts apps/office/src/sw/browser/presentation/WriterTableInsertControl.tsx
    Command: node -e 'const ts=require("typescript"), path=require("path"), cf=ts.readConfigFile("apps/office/tsconfig.json",ts.sys.readFile), config=ts.parseJsonConfigFileContent(cf.config,ts.sys,path.resolve("apps/office")), names=process.argv.slice(1).map(f=>path.resolve(f)), prog=ts.createProgram([...names,"apps/office/src/test/setup.ts",...config.fileNames.filter(x=>x.endsWith(".d.ts"))],{...config.options,types:[...config.options.types,"node"],noEmit:true}); for(const n of names){const f=prog.getSourceFile(n);for(const d of [...prog.getSyntacticDiagnostics(f),...prog.getSemanticDiagnostics(f)]){console.log(n,d.code,ts.flattenDiagnosticMessageText(d.messageText," "));process.exitCode=1}}' apps/office/e2e/writer-table-navigation.spec.ts apps/office/src/sw/browser/presentation/WriterTableInsertControl.tsx
    Result: pass
    Evidence: Compared pinned svx/source/tbxctrls/layctrl.cxx TableWidget Paint, KeyInput and pointer release and VCL floatwin.cxx. Verified preview placement near opposing corners, pointer pass-through, mobile dismissal, internal tab travel, Ctrl+F6, Escape, direct drag and immediate typing after keyboard and mouse insertion. Replaced non-null assertions flagged by lint with explicit missing geometry errors.
    Scope: Existing Writer toolbar table size grid. Temporary Chrome config copied from .agentplane/tmp/playwright.local.config.ts and removed.
id_source: "generated"
---
## Summary

Align Writer toolbar table picker with native travel and insertion

Compare existing Writer table picker with pinned LibreOffice. Correct keyboard and pointer selection, focus and placement gaps with targeted regression coverage.

## Scope

- In scope: Compare existing Writer table picker with pinned LibreOffice. Correct keyboard and pointer selection, focus and placement gaps with targeted regression coverage.
- Out of scope: unrelated refactors not required for "Align Writer toolbar table picker with native travel and insertion".

## Plan

Reproduce missing size preview or editor input on picker navigation. Correct placement and focus for existing quick insertion controls. Cover keyboard and pointer behavior without adding commands.

## Verify Steps

Compare pinned layctrl.cxx. Run targeted Writer quick controls and Chrome table picker checks with short viewport and keyboard or mouse insertion, build, scoped TS diagnostics, ESLint, Prettier and git diff --check.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-12-29T20:36:52.730Z — VERIFY — ok

By: CODER

Note: Passed 3 targeted Writer tests, 10 Chrome scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-29T20:36:52.086Z, excerpt_hash=sha256:6a6d2126c9555b18f262345ad33329b4354d31700259e27dfd34a946a3e82f1d

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612292033-70MX9F/blueprint/resolved-snapshot.json
- old_digest: 6122512f4983023e34e647feaa259ab65a3dde533d3164fc3f0613c0e3389f51
- current_digest: 6122512f4983023e34e647feaa259ab65a3dde533d3164fc3f0613c0e3389f51
- route_changed: no
- safe_command: agentplane blueprint snapshot 202612292033-70MX9F

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202612292033-70MX9F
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

Command: node_modules/.bin/playwright test --config apps/office/playwright.70MX9F.config.ts --workers=1 writer-table-navigation.spec.ts writer-responsive-sidebar.spec.ts writer-insert-table-dialog.spec.ts --timeout=45000 -g "table picker returns|table picker preview"
Result: fail before implementation. Last-row dimension tip had zero visible area at 800x300. Keyboard and mouse immediate typing already worked.
Command: node_modules/.bin/playwright test --config apps/office/playwright.70MX9F.config.ts --workers=1 writer-table-navigation.spec.ts writer-responsive-sidebar.spec.ts writer-insert-table-dialog.spec.ts --timeout=45000 -g "table picker dismisses"
Result: fail before focus dismissal. Ctrl+F6 focused the document but left the grid open.
Command: cd apps/office && ../../node_modules/.bin/vite build
Command: cd apps/office && npm run test:writer -- WriterUpstreamQuickControls.test.tsx WriterUpstreamEntryPoints.test.tsx --maxWorkers=1 --testTimeout=120000
Command: node_modules/.bin/playwright test --config apps/office/playwright.70MX9F.config.ts --workers=1 writer-table-navigation.spec.ts writer-responsive-sidebar.spec.ts writer-insert-table-dialog.spec.ts --timeout=45000 -g "table picker|table grid|drag directly from Insert Table|compact Insert Table"
Command: git diff --check && node_modules/.bin/eslint apps/office/e2e/writer-table-navigation.spec.ts apps/office/src/sw/browser/presentation/WriterTableInsertControl.tsx --max-warnings 0 && node_modules/.bin/prettier --check apps/office/e2e/writer-table-navigation.spec.ts apps/office/src/sw/browser/presentation/WriterTableInsertControl.tsx
Command: node -e 'const ts=require("typescript"), path=require("path"), cf=ts.readConfigFile("apps/office/tsconfig.json",ts.sys.readFile), config=ts.parseJsonConfigFileContent(cf.config,ts.sys,path.resolve("apps/office")), names=process.argv.slice(1).map(f=>path.resolve(f)), prog=ts.createProgram([...names,"apps/office/src/test/setup.ts",...config.fileNames.filter(x=>x.endsWith(".d.ts"))],{...config.options,types:[...config.options.types,"node"],noEmit:true}); for(const n of names){const f=prog.getSourceFile(n);for(const d of [...prog.getSyntacticDiagnostics(f),...prog.getSemanticDiagnostics(f)]){console.log(n,d.code,ts.flattenDiagnosticMessageText(d.messageText," "));process.exitCode=1}}' apps/office/e2e/writer-table-navigation.spec.ts apps/office/src/sw/browser/presentation/WriterTableInsertControl.tsx
Result: pass
Evidence: Compared pinned svx/source/tbxctrls/layctrl.cxx TableWidget Paint, KeyInput and pointer release and VCL floatwin.cxx. Verified preview placement near opposing corners, pointer pass-through, mobile dismissal, internal tab travel, Ctrl+F6, Escape, direct drag and immediate typing after keyboard and mouse insertion. Replaced non-null assertions flagged by lint with explicit missing geometry errors.
Scope: Existing Writer toolbar table size grid. Temporary Chrome config copied from .agentplane/tmp/playwright.local.config.ts and removed.

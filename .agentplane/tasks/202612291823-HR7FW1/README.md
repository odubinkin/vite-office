---
id: "202612291823-HR7FW1"
title: "Check Writer Navigator jumps to table cells"
result_summary: "Return to the original table heading on Writer Navigator jumps"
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
  updated_at: "2026-12-29T18:23:44.537Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-12-29T18:27:08.558Z"
  updated_by: "CODER"
  note: "Passed 53 targeted Writer tests, 10 Chrome scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-12-29T18:27:09.069Z"
  updated_by: "EVALUATOR"
  note: "Return to the original table heading on Writer Navigator jumps"
  evaluated_sha: "e9e38162fb5816824ba88a5e6fd9ca7ea733fa45"
  blueprint_digest: "47c8992e2ce05c66416b973f2fda35aa0b0f0103afeb48cb060a6a51a9f88035"
  evidence_refs:
    - ".agentplane/tasks/202612291823-HR7FW1/README.md"
    - ".agentplane/tasks/202612291823-HR7FW1/quality/20261229-182709069-recovery-context/quality-report.json"
    - ".agentplane/tasks/202612291823-HR7FW1/quality/20261229-182709069-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202612291823-HR7FW1/quality/20261229-182709069-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202612291823-HR7FW1/blueprint/resolved-snapshot.json"
    - "e9e38162fb5816824ba88a5e6fd9ca7ea733fa45"
  findings:
    - "Passed 53 targeted Writer tests, 10 Chrome scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check."
commit:
  hash: "e9e38162fb5816824ba88a5e6fd9ca7ea733fa45"
  message: "🐛 HR7FW1 code: Return to the original table heading on Writer Navigator jumps"
comments:
  -
    author: "CODER"
    body: "Start: Trace and test direct Navigator table jumps from repeated table rows against pinned Writer."
  -
    author: "CODER"
    body: "Verified: Passed 53 targeted Writer tests, 10 Chrome scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check."
events:
  -
    type: "status"
    at: "2026-12-29T18:23:44.894Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Trace and test direct Navigator table jumps from repeated table rows against pinned Writer."
  -
    type: "verify"
    at: "2026-12-29T18:27:08.558Z"
    author: "CODER"
    state: "ok"
    note: "Passed 53 targeted Writer tests, 10 Chrome scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check."
  -
    type: "status"
    at: "2026-12-29T18:28:00.625Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: Passed 53 targeted Writer tests, 10 Chrome scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check."
doc_version: 3
doc_updated_at: "2026-12-29T18:28:00.625Z"
doc_updated_by: "CODER"
description: "Compare table activation, selection and viewport handling with pinned Writer. Correct mismatches in existing navigation and cover with targeted tests."
sections:
  Summary: |-
    Check Writer Navigator jumps to table cells

    Compare table activation, selection and viewport handling with pinned Writer. Correct mismatches in existing navigation and cover with targeted tests.
  Scope: |-
    - In scope: Compare table activation, selection and viewport handling with pinned Writer. Correct mismatches in existing navigation and cover with targeted tests.
    - Out of scope: unrelated refactors not required for "Check Writer Navigator jumps to table cells".
  Plan: "Compare native table start and cursor geometry with browser selection restoration. Reproduce table activation from a follow page, correct confirmed differences and verify with targeted checks."
  Verify Steps: "Trace pinned GotoTable and GotoContent. Exercise direct navigation from a repeated heading in Chrome, verify focus, caret and scroll. Run targeted Writer tests, ESLint, Prettier and git diff --check."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-12-29T18:27:08.558Z — VERIFY — ok

    By: CODER

    Note: Passed 53 targeted Writer tests, 10 Chrome scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-29T18:27:07.921Z, excerpt_hash=sha256:8980f78b90b6e4e0aeb6c25d8a42e8364e0b954223a92a7e8bcd277b136b4aec

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612291823-HR7FW1/blueprint/resolved-snapshot.json
    - old_digest: 47c8992e2ce05c66416b973f2fda35aa0b0f0103afeb48cb060a6a51a9f88035
    - current_digest: 47c8992e2ce05c66416b973f2fda35aa0b0f0103afeb48cb060a6a51a9f88035
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202612291823-HR7FW1

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202612291823-HR7FW1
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
    Command: cd apps/office && npm run test:writer -- native-headline-selection.test.tsx native-table-headlines.test.tsx WriterNavigator.test.tsx writer-geometry.test.ts native-table-headline-command.test.tsx writer-selection.test.ts --maxWorkers=1 --testTimeout=120000
    Command: node_modules/.bin/playwright test --config apps/office/playwright.HR7FW1.config.ts --workers=1 --project=writer writer-table-headlines.spec.ts writer-navigator.spec.ts --timeout=45000 -g "repeated table headlines edit|selects, edits, renames and deletes a table"
    Command: node_modules/.bin/playwright test --config apps/office/playwright.HR7FW1.config.ts --workers=1 --project=writer writer-table-travel.spec.ts --timeout=45000 -g "repeated heading|repeated header|covered fragments of a merged"
    Command: git diff --check && node_modules/.bin/eslint apps/office/e2e/writer-table-headlines.spec.ts apps/office/src/sw/browser/editor/WriterPlainTextEditor.tsx apps/office/src/sw/browser/editor/writer-selection.test.ts apps/office/src/sw/browser/editor/writer-selection.ts --max-warnings 0 && node_modules/.bin/prettier --check apps/office/e2e/writer-table-headlines.spec.ts apps/office/src/sw/browser/editor/WriterPlainTextEditor.tsx apps/office/src/sw/browser/editor/writer-selection.test.ts apps/office/src/sw/browser/editor/writer-selection.ts
    Command: node -e 'const ts=require("typescript"), path=require("path"), cf=ts.readConfigFile("apps/office/tsconfig.json",ts.sys.readFile), config=ts.parseJsonConfigFileContent(cf.config,ts.sys,path.resolve("apps/office")), names=process.argv.slice(1).map(f=>path.resolve(f)), prog=ts.createProgram([...names,"apps/office/src/test/setup.ts",...config.fileNames.filter(x=>x.endsWith(".d.ts"))],{...config.options,types:[...config.options.types,"node"],noEmit:true}); for(const n of names){const f=prog.getSourceFile(n);for(const d of [...prog.getSyntacticDiagnostics(f),...prog.getSemanticDiagnostics(f)]){console.log(n,d.code,ts.flattenDiagnosticMessageText(d.messageText," "));process.exitCode=1}}' apps/office/e2e/writer-table-headlines.spec.ts apps/office/src/sw/browser/editor/WriterPlainTextEditor.tsx apps/office/src/sw/browser/editor/writer-selection.test.ts apps/office/src/sw/browser/editor/writer-selection.ts
    Result: pass
    Evidence: Pinned SwContentTree::GotoContent calls GotoTable. SwCursor::GotoTable enters the first content and SwCursorShell::GotoTable resets the physical point. Chrome initially kept the caret on page 3 instead of 1 even after filtering focused fragments because equal source coordinates bypassed restoration. Verified Enter to original occurrence, editor focus, repeat activation with stable viewport, editing and undo at widths 1280 and 390. Also checked merged and repeated row movement and row drag. Temporary Chrome config copied from .agentplane/tmp/playwright.local.config.ts and removed.
    Scope: Writer repeated table header selection restoration and regression tests.
id_source: "generated"
---
## Summary

Check Writer Navigator jumps to table cells

Compare table activation, selection and viewport handling with pinned Writer. Correct mismatches in existing navigation and cover with targeted tests.

## Scope

- In scope: Compare table activation, selection and viewport handling with pinned Writer. Correct mismatches in existing navigation and cover with targeted tests.
- Out of scope: unrelated refactors not required for "Check Writer Navigator jumps to table cells".

## Plan

Compare native table start and cursor geometry with browser selection restoration. Reproduce table activation from a follow page, correct confirmed differences and verify with targeted checks.

## Verify Steps

Trace pinned GotoTable and GotoContent. Exercise direct navigation from a repeated heading in Chrome, verify focus, caret and scroll. Run targeted Writer tests, ESLint, Prettier and git diff --check.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-12-29T18:27:08.558Z — VERIFY — ok

By: CODER

Note: Passed 53 targeted Writer tests, 10 Chrome scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-29T18:27:07.921Z, excerpt_hash=sha256:8980f78b90b6e4e0aeb6c25d8a42e8364e0b954223a92a7e8bcd277b136b4aec

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612291823-HR7FW1/blueprint/resolved-snapshot.json
- old_digest: 47c8992e2ce05c66416b973f2fda35aa0b0f0103afeb48cb060a6a51a9f88035
- current_digest: 47c8992e2ce05c66416b973f2fda35aa0b0f0103afeb48cb060a6a51a9f88035
- route_changed: no
- safe_command: agentplane blueprint snapshot 202612291823-HR7FW1

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202612291823-HR7FW1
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
Command: cd apps/office && npm run test:writer -- native-headline-selection.test.tsx native-table-headlines.test.tsx WriterNavigator.test.tsx writer-geometry.test.ts native-table-headline-command.test.tsx writer-selection.test.ts --maxWorkers=1 --testTimeout=120000
Command: node_modules/.bin/playwright test --config apps/office/playwright.HR7FW1.config.ts --workers=1 --project=writer writer-table-headlines.spec.ts writer-navigator.spec.ts --timeout=45000 -g "repeated table headlines edit|selects, edits, renames and deletes a table"
Command: node_modules/.bin/playwright test --config apps/office/playwright.HR7FW1.config.ts --workers=1 --project=writer writer-table-travel.spec.ts --timeout=45000 -g "repeated heading|repeated header|covered fragments of a merged"
Command: git diff --check && node_modules/.bin/eslint apps/office/e2e/writer-table-headlines.spec.ts apps/office/src/sw/browser/editor/WriterPlainTextEditor.tsx apps/office/src/sw/browser/editor/writer-selection.test.ts apps/office/src/sw/browser/editor/writer-selection.ts --max-warnings 0 && node_modules/.bin/prettier --check apps/office/e2e/writer-table-headlines.spec.ts apps/office/src/sw/browser/editor/WriterPlainTextEditor.tsx apps/office/src/sw/browser/editor/writer-selection.test.ts apps/office/src/sw/browser/editor/writer-selection.ts
Command: node -e 'const ts=require("typescript"), path=require("path"), cf=ts.readConfigFile("apps/office/tsconfig.json",ts.sys.readFile), config=ts.parseJsonConfigFileContent(cf.config,ts.sys,path.resolve("apps/office")), names=process.argv.slice(1).map(f=>path.resolve(f)), prog=ts.createProgram([...names,"apps/office/src/test/setup.ts",...config.fileNames.filter(x=>x.endsWith(".d.ts"))],{...config.options,types:[...config.options.types,"node"],noEmit:true}); for(const n of names){const f=prog.getSourceFile(n);for(const d of [...prog.getSyntacticDiagnostics(f),...prog.getSemanticDiagnostics(f)]){console.log(n,d.code,ts.flattenDiagnosticMessageText(d.messageText," "));process.exitCode=1}}' apps/office/e2e/writer-table-headlines.spec.ts apps/office/src/sw/browser/editor/WriterPlainTextEditor.tsx apps/office/src/sw/browser/editor/writer-selection.test.ts apps/office/src/sw/browser/editor/writer-selection.ts
Result: pass
Evidence: Pinned SwContentTree::GotoContent calls GotoTable. SwCursor::GotoTable enters the first content and SwCursorShell::GotoTable resets the physical point. Chrome initially kept the caret on page 3 instead of 1 even after filtering focused fragments because equal source coordinates bypassed restoration. Verified Enter to original occurrence, editor focus, repeat activation with stable viewport, editing and undo at widths 1280 and 390. Also checked merged and repeated row movement and row drag. Temporary Chrome config copied from .agentplane/tmp/playwright.local.config.ts and removed.
Scope: Writer repeated table header selection restoration and regression tests.

---
id: "202701011114-7K9XM4"
title: "Verify Writer table replacement at both ends of a keyboard selection"
result_summary: "Ignore denied Writer composition updates and verify table replacement direction"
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
  updated_at: "2027-01-01T11:14:44.798Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2027-01-01T11:18:13.459Z"
  updated_by: "CODER"
  note: "Passed 106 targeted Writer tests and 8 Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2027-01-01T11:18:13.993Z"
  updated_by: "EVALUATOR"
  note: "Ignore denied Writer composition updates and verify table replacement direction"
  evaluated_sha: "d4f3ee5d7cd0883c83500a13ac0fd27b844ea3eb"
  blueprint_digest: "bd4b53cae24d17ce718dbe8c2ab55776988a73b359fd286b0ed099d3075af7fe"
  evidence_refs:
    - ".agentplane/tasks/202701011114-7K9XM4/README.md"
    - ".agentplane/tasks/202701011114-7K9XM4/quality/20270101-111813993-recovery-context/quality-report.json"
    - ".agentplane/tasks/202701011114-7K9XM4/quality/20270101-111813993-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202701011114-7K9XM4/quality/20270101-111813993-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202701011114-7K9XM4/blueprint/resolved-snapshot.json"
    - "d4f3ee5d7cd0883c83500a13ac0fd27b844ea3eb"
  findings:
    - "Passed 106 targeted Writer tests and 8 Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
commit:
  hash: "d4f3ee5d7cd0883c83500a13ac0fd27b844ea3eb"
  message: "🐛 7K9XM4 code: Ignore denied Writer composition updates and verify table replacement direction"
comments:
  -
    author: "CODER"
    body: "Start: Check Writer replacement direction, multi-paragraph cell survival, viewport and history through keyboard selections, repair observed discrepancies and preserve regression coverage."
  -
    author: "CODER"
    body: "Verified: Passed 106 targeted Writer tests and 8 Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
events:
  -
    type: "status"
    at: "2027-01-01T11:14:45.161Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Check Writer replacement direction, multi-paragraph cell survival, viewport and history through keyboard selections, repair observed discrepancies and preserve regression coverage."
  -
    type: "verify"
    at: "2027-01-01T11:18:13.459Z"
    author: "CODER"
    state: "ok"
    note: "Passed 106 targeted Writer tests and 8 Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
  -
    type: "status"
    at: "2027-01-01T11:19:21.285Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: Passed 106 targeted Writer tests and 8 Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
doc_version: 3
doc_updated_at: "2027-01-01T11:19:21.286Z"
doc_updated_by: "CODER"
description: "Exercise typing over selected table cells in both directions on later pages, verify the surviving cell, undo, redo, selection and reveal behavior against Writer and repair observed differences."
sections:
  Summary: |-
    Verify Writer table replacement at both ends of a keyboard selection

    Exercise typing over selected table cells in both directions on later pages, verify the surviving cell, undo, redo, selection and reveal behavior against Writer and repair observed differences.
  Scope: |-
    - In scope: Exercise typing over selected table cells in both directions on later pages, verify the surviving cell, undo, redo, selection and reveal behavior against Writer and repair observed differences.
    - Out of scope: unrelated refactors not required for "Verify Writer table replacement at both ends of a keyboard selection".
  Plan: "Check Writer replacement direction, multi-paragraph cell survival, viewport and history through keyboard selections, repair observed discrepancies and preserve regression coverage."
  Verify Steps: "Run targeted Writer Chrome keyboard table replacement, selection and deletion scenarios, native Writer editing and cursor tests, Vite build, scoped TypeScript, lint, formatting and diff checks."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2027-01-01T11:18:13.459Z — VERIFY — ok

    By: CODER

    Note: Passed 106 targeted Writer tests and 8 Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2027-01-01T11:18:12.783Z, excerpt_hash=sha256:643d91aed464eabad9a053a28ae2b0abcb229cb0f9b7c6369f896b6dcd8a74b5

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202701011114-7K9XM4/blueprint/resolved-snapshot.json
    - old_digest: bd4b53cae24d17ce718dbe8c2ab55776988a73b359fd286b0ed099d3075af7fe
    - current_digest: bd4b53cae24d17ce718dbe8c2ab55776988a73b359fd286b0ed099d3075af7fe
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202701011114-7K9XM4

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202701011114-7K9XM4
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
    Compared pinned sw/source/uibase/wrtsh/wrtsh1.cxx Insert, sw/source/core/crsr/crsrsh.cxx ClearMark and sw/source/uibase/docvw/edtwin.cxx extended text input with the existing Writer protected range guard without desktop execution.
    Command: cp .agentplane/tmp/playwright.local.config.ts apps/office/playwright.7K9XM4.config.ts
    Command: node_modules/.bin/playwright test --config apps/office/playwright.7K9XM4.config.ts --project writer --workers=1 --timeout=45000 writer-viewport.spec.ts -g "keyboard cell replacement"
    Result: both keyboard directions already passed including undo, redo and typing.
    Command: node_modules/.bin/playwright test --config apps/office/playwright.7K9XM4.config.ts --project writer --workers=1 --timeout=45000 writer-viewport.spec.ts -g "protected cell composition"
    Result: fail before fix. Evidence: two exceptions setting text on missing composition state when row selection includes a protected cell.
    Command: cd apps/office && ../../node_modules/.bin/vite build
    Command: cd apps/office && npm run test:writer -- native-table-cursor-rings.test.ts native-table-editing.test.ts WriterPlainTextEditor.test.tsx wrtsh1.test.ts writer-cursor-reveal.test.ts --maxWorkers=1 --testTimeout=120000
    Command: node_modules/.bin/playwright test --config apps/office/playwright.7K9XM4.config.ts --project writer --workers=1 --timeout=45000 writer-viewport.spec.ts writer-native-table-delete.spec.ts writer-table-travel.spec.ts -g "protected cell composition|keyboard cell replacement|empty active cell|Shift arrows extend|selected row"
    Command: git diff --check && node_modules/.bin/eslint apps/office/src/sw/source/uibase/wrtsh/wrtsh1.ts apps/office/src/sw/browser/editor/browser-writer-edit-window.ts apps/office/src/sw/source/uibase/wrtsh/native-table-editing.test.ts apps/office/e2e/writer-viewport.spec.ts && node_modules/.bin/prettier --check apps/office/src/sw/source/uibase/wrtsh/wrtsh1.ts apps/office/src/sw/browser/editor/browser-writer-edit-window.ts apps/office/src/sw/source/uibase/wrtsh/native-table-editing.test.ts apps/office/e2e/writer-viewport.spec.ts
    Command: node -e 'const ts=require("typescript"), path=require("path"), cf=ts.readConfigFile("apps/office/tsconfig.json",ts.sys.readFile), config=ts.parseJsonConfigFileContent(cf.config,ts.sys,path.resolve("apps/office")), names=process.argv.slice(1).map(f=>path.resolve(f)), prog=ts.createProgram([...names,"apps/office/src/test/setup.ts",...config.fileNames.filter(x=>x.endsWith(".d.ts"))],{...config.options,types:[...config.options.types,"node"],noEmit:true}); for(const n of names){const f=prog.getSourceFile(n);for(const d of [...prog.getSyntacticDiagnostics(f),...prog.getSemanticDiagnostics(f)]){console.log(n,d.code,ts.flattenDiagnosticMessageText(d.messageText," "));process.exitCode=1}}' apps/office/src/sw/source/uibase/wrtsh/wrtsh1.ts apps/office/src/sw/browser/editor/browser-writer-edit-window.ts apps/office/src/sw/source/uibase/wrtsh/native-table-editing.test.ts apps/office/e2e/writer-viewport.spec.ts
    Result: pass. Evidence: 106 targeted tests and 8 Chrome cases. Re-enter protected cell after cursor parking in unit setup. Chrome uses synthetic composition and cancelable beforeinput events, not an OS IME. Selection, content, undo and next editable input verified. Temporary Chrome config removed.
id_source: "generated"
---
## Summary

Verify Writer table replacement at both ends of a keyboard selection

Exercise typing over selected table cells in both directions on later pages, verify the surviving cell, undo, redo, selection and reveal behavior against Writer and repair observed differences.

## Scope

- In scope: Exercise typing over selected table cells in both directions on later pages, verify the surviving cell, undo, redo, selection and reveal behavior against Writer and repair observed differences.
- Out of scope: unrelated refactors not required for "Verify Writer table replacement at both ends of a keyboard selection".

## Plan

Check Writer replacement direction, multi-paragraph cell survival, viewport and history through keyboard selections, repair observed discrepancies and preserve regression coverage.

## Verify Steps

Run targeted Writer Chrome keyboard table replacement, selection and deletion scenarios, native Writer editing and cursor tests, Vite build, scoped TypeScript, lint, formatting and diff checks.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2027-01-01T11:18:13.459Z — VERIFY — ok

By: CODER

Note: Passed 106 targeted Writer tests and 8 Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2027-01-01T11:18:12.783Z, excerpt_hash=sha256:643d91aed464eabad9a053a28ae2b0abcb229cb0f9b7c6369f896b6dcd8a74b5

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202701011114-7K9XM4/blueprint/resolved-snapshot.json
- old_digest: bd4b53cae24d17ce718dbe8c2ab55776988a73b359fd286b0ed099d3075af7fe
- current_digest: bd4b53cae24d17ce718dbe8c2ab55776988a73b359fd286b0ed099d3075af7fe
- route_changed: no
- safe_command: agentplane blueprint snapshot 202701011114-7K9XM4

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202701011114-7K9XM4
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

Compared pinned sw/source/uibase/wrtsh/wrtsh1.cxx Insert, sw/source/core/crsr/crsrsh.cxx ClearMark and sw/source/uibase/docvw/edtwin.cxx extended text input with the existing Writer protected range guard without desktop execution.
Command: cp .agentplane/tmp/playwright.local.config.ts apps/office/playwright.7K9XM4.config.ts
Command: node_modules/.bin/playwright test --config apps/office/playwright.7K9XM4.config.ts --project writer --workers=1 --timeout=45000 writer-viewport.spec.ts -g "keyboard cell replacement"
Result: both keyboard directions already passed including undo, redo and typing.
Command: node_modules/.bin/playwright test --config apps/office/playwright.7K9XM4.config.ts --project writer --workers=1 --timeout=45000 writer-viewport.spec.ts -g "protected cell composition"
Result: fail before fix. Evidence: two exceptions setting text on missing composition state when row selection includes a protected cell.
Command: cd apps/office && ../../node_modules/.bin/vite build
Command: cd apps/office && npm run test:writer -- native-table-cursor-rings.test.ts native-table-editing.test.ts WriterPlainTextEditor.test.tsx wrtsh1.test.ts writer-cursor-reveal.test.ts --maxWorkers=1 --testTimeout=120000
Command: node_modules/.bin/playwright test --config apps/office/playwright.7K9XM4.config.ts --project writer --workers=1 --timeout=45000 writer-viewport.spec.ts writer-native-table-delete.spec.ts writer-table-travel.spec.ts -g "protected cell composition|keyboard cell replacement|empty active cell|Shift arrows extend|selected row"
Command: git diff --check && node_modules/.bin/eslint apps/office/src/sw/source/uibase/wrtsh/wrtsh1.ts apps/office/src/sw/browser/editor/browser-writer-edit-window.ts apps/office/src/sw/source/uibase/wrtsh/native-table-editing.test.ts apps/office/e2e/writer-viewport.spec.ts && node_modules/.bin/prettier --check apps/office/src/sw/source/uibase/wrtsh/wrtsh1.ts apps/office/src/sw/browser/editor/browser-writer-edit-window.ts apps/office/src/sw/source/uibase/wrtsh/native-table-editing.test.ts apps/office/e2e/writer-viewport.spec.ts
Command: node -e 'const ts=require("typescript"), path=require("path"), cf=ts.readConfigFile("apps/office/tsconfig.json",ts.sys.readFile), config=ts.parseJsonConfigFileContent(cf.config,ts.sys,path.resolve("apps/office")), names=process.argv.slice(1).map(f=>path.resolve(f)), prog=ts.createProgram([...names,"apps/office/src/test/setup.ts",...config.fileNames.filter(x=>x.endsWith(".d.ts"))],{...config.options,types:[...config.options.types,"node"],noEmit:true}); for(const n of names){const f=prog.getSourceFile(n);for(const d of [...prog.getSyntacticDiagnostics(f),...prog.getSemanticDiagnostics(f)]){console.log(n,d.code,ts.flattenDiagnosticMessageText(d.messageText," "));process.exitCode=1}}' apps/office/src/sw/source/uibase/wrtsh/wrtsh1.ts apps/office/src/sw/browser/editor/browser-writer-edit-window.ts apps/office/src/sw/source/uibase/wrtsh/native-table-editing.test.ts apps/office/e2e/writer-viewport.spec.ts
Result: pass. Evidence: 106 targeted tests and 8 Chrome cases. Re-enter protected cell after cursor parking in unit setup. Chrome uses synthetic composition and cancelable beforeinput events, not an OS IME. Selection, content, undo and next editable input verified. Temporary Chrome config removed.

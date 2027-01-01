---
id: "202701011108-M2E1WB"
title: "Retain Writer viewport on deletion of selected table cells"
result_summary: "Reveal the active Writer cell after deleting selected table contents and replay"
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
  updated_at: "2027-01-01T11:09:06.729Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2027-01-01T11:11:53.057Z"
  updated_by: "CODER"
  note: "Passed 69 targeted Writer tests and 11 Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2027-01-01T11:11:53.591Z"
  updated_by: "EVALUATOR"
  note: "Reveal the active Writer cell after deleting selected table contents and replay"
  evaluated_sha: "14b201c0fca04090484dd6469180bce4f5b542f7"
  blueprint_digest: "ec6b6a92d1f2c87325e3ca238c4f8600160a34e31956b47796d4722c4c3bc819"
  evidence_refs:
    - ".agentplane/tasks/202701011108-M2E1WB/README.md"
    - ".agentplane/tasks/202701011108-M2E1WB/quality/20270101-111153591-recovery-context/quality-report.json"
    - ".agentplane/tasks/202701011108-M2E1WB/quality/20270101-111153591-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202701011108-M2E1WB/quality/20270101-111153591-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202701011108-M2E1WB/blueprint/resolved-snapshot.json"
    - "14b201c0fca04090484dd6469180bce4f5b542f7"
  findings:
    - "Passed 69 targeted Writer tests and 11 Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
commit:
  hash: "14b201c0fca04090484dd6469180bce4f5b542f7"
  message: "🐛 M2E1WB code: Reveal the active Writer cell after deleting selected table contents and replay"
comments:
  -
    author: "CODER"
    body: "Start: Reproduce empty active cell deletion and selection reset after manual scrolling, compare native SwWrtShell actions, fix cursor visibility for initial edits and replay, verify and commit."
  -
    author: "CODER"
    body: "Verified: Passed 69 targeted Writer tests and 11 Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
events:
  -
    type: "status"
    at: "2027-01-01T11:09:07.091Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Reproduce empty active cell deletion and selection reset after manual scrolling, compare native SwWrtShell actions, fix cursor visibility for initial edits and replay, verify and commit."
  -
    type: "verify"
    at: "2027-01-01T11:11:53.057Z"
    author: "CODER"
    state: "ok"
    note: "Passed 69 targeted Writer tests and 11 Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
  -
    type: "status"
    at: "2027-01-01T11:13:01.281Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: Passed 69 targeted Writer tests and 11 Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
doc_version: 3
doc_updated_at: "2027-01-01T11:13:01.281Z"
doc_updated_by: "CODER"
description: "Match native cursor visibility on Delete and Backspace when a selected row starts with an empty cell, including reset of empty selections and history replay."
sections:
  Summary: |-
    Retain Writer viewport on deletion of selected table cells

    Match native cursor visibility on Delete and Backspace when a selected row starts with an empty cell, including reset of empty selections and history replay.
  Scope: |-
    - In scope: Match native cursor visibility on Delete and Backspace when a selected row starts with an empty cell, including reset of empty selections and history replay.
    - Out of scope: unrelated refactors not required for "Retain Writer viewport on deletion of selected table cells".
  Plan: "Reproduce empty active cell deletion and selection reset after manual scrolling, compare native SwWrtShell actions, fix cursor visibility for initial edits and replay, verify and commit."
  Verify Steps: "Run targeted Writer Chrome table selection and viewport deletion tests, Writer cursor ring and native editing tests, Vite build, scoped TypeScript, lint, formatting and diff checks."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2027-01-01T11:11:53.057Z — VERIFY — ok

    By: CODER

    Note: Passed 69 targeted Writer tests and 11 Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2027-01-01T11:11:52.381Z, excerpt_hash=sha256:481cb2f589887d5251a1213ab06761defc2ccdaf176c51f1649a353404bbe997

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202701011108-M2E1WB/blueprint/resolved-snapshot.json
    - old_digest: ec6b6a92d1f2c87325e3ca238c4f8600160a34e31956b47796d4722c4c3bc819
    - current_digest: ec6b6a92d1f2c87325e3ca238c4f8600160a34e31956b47796d4722c4c3bc819
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202701011108-M2E1WB

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202701011108-M2E1WB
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
    Compared pinned sw/source/uibase/wrtsh/delete.cxx DelLeft and DelRight, wrtundo.cxx SwWrtShell::Do and sw/source/core/crsr/crsrsh.cxx EndAction without desktop execution.
    Command: cp .agentplane/tmp/playwright.local.config.ts apps/office/playwright.M2E1WB.config.ts
    Command: node_modules/.bin/playwright test --config apps/office/playwright.M2E1WB.config.ts --project writer --workers=1 --timeout=45000 writer-viewport.spec.ts -g "empty active cell"
    Result: fail before fix. Evidence: fully empty selection and empty active cell with populated neighbor both stayed outside the viewport after clearing the row.
    Command: cd apps/office && ../../node_modules/.bin/vite build
    Command: cd apps/office && npm run test:writer -- native-table-cursor-rings.test.ts native-table-editing.test.ts writer-cursor-reveal.test.ts --maxWorkers=1 --testTimeout=120000
    Command: node_modules/.bin/playwright test --config apps/office/playwright.M2E1WB.config.ts --project writer --workers=1 --timeout=45000 writer-viewport.spec.ts writer-native-table-delete.spec.ts -g "empty active cell|deletion|selected row|empty paragraph before"
    Command: git diff --check && node_modules/.bin/eslint apps/office/src/sw/source/uibase/wrtsh/wrtsh1.ts apps/office/src/sw/source/core/undo/undobj.ts apps/office/src/sw/source/uibase/wrtsh/native-table-cursor-rings.test.ts apps/office/e2e/writer-viewport.spec.ts && node_modules/.bin/prettier --check apps/office/src/sw/source/uibase/wrtsh/wrtsh1.ts apps/office/src/sw/source/core/undo/undobj.ts apps/office/src/sw/source/uibase/wrtsh/native-table-cursor-rings.test.ts apps/office/e2e/writer-viewport.spec.ts
    Command: node -e 'const ts=require("typescript"), path=require("path"), cf=ts.readConfigFile("apps/office/tsconfig.json",ts.sys.readFile), config=ts.parseJsonConfigFileContent(cf.config,ts.sys,path.resolve("apps/office")), names=process.argv.slice(1).map(f=>path.resolve(f)), prog=ts.createProgram([...names,"apps/office/src/test/setup.ts",...config.fileNames.filter(x=>x.endsWith(".d.ts"))],{...config.options,types:[...config.options.types,"node"],noEmit:true}); for(const n of names){const f=prog.getSourceFile(n);for(const d of [...prog.getSyntacticDiagnostics(f),...prog.getSemanticDiagnostics(f)]){console.log(n,d.code,ts.flattenDiagnosticMessageText(d.messageText," "));process.exitCode=1}}' apps/office/src/sw/source/uibase/wrtsh/wrtsh1.ts apps/office/src/sw/source/core/undo/undobj.ts apps/office/src/sw/source/uibase/wrtsh/native-table-cursor-rings.test.ts apps/office/e2e/writer-viewport.spec.ts
    Result: pass. Evidence: 69 targeted Writer tests and 11 Chrome scenarios. Tracked deletion and replay request a reveal in both selection directions. Empty selection creates no undo action. Chrome confirms cursor visibility, selected cells and text through deletion, undo, redo and subsequent typing. Temporary Chrome config removed.
id_source: "generated"
---
## Summary

Retain Writer viewport on deletion of selected table cells

Match native cursor visibility on Delete and Backspace when a selected row starts with an empty cell, including reset of empty selections and history replay.

## Scope

- In scope: Match native cursor visibility on Delete and Backspace when a selected row starts with an empty cell, including reset of empty selections and history replay.
- Out of scope: unrelated refactors not required for "Retain Writer viewport on deletion of selected table cells".

## Plan

Reproduce empty active cell deletion and selection reset after manual scrolling, compare native SwWrtShell actions, fix cursor visibility for initial edits and replay, verify and commit.

## Verify Steps

Run targeted Writer Chrome table selection and viewport deletion tests, Writer cursor ring and native editing tests, Vite build, scoped TypeScript, lint, formatting and diff checks.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2027-01-01T11:11:53.057Z — VERIFY — ok

By: CODER

Note: Passed 69 targeted Writer tests and 11 Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2027-01-01T11:11:52.381Z, excerpt_hash=sha256:481cb2f589887d5251a1213ab06761defc2ccdaf176c51f1649a353404bbe997

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202701011108-M2E1WB/blueprint/resolved-snapshot.json
- old_digest: ec6b6a92d1f2c87325e3ca238c4f8600160a34e31956b47796d4722c4c3bc819
- current_digest: ec6b6a92d1f2c87325e3ca238c4f8600160a34e31956b47796d4722c4c3bc819
- route_changed: no
- safe_command: agentplane blueprint snapshot 202701011108-M2E1WB

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202701011108-M2E1WB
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

Compared pinned sw/source/uibase/wrtsh/delete.cxx DelLeft and DelRight, wrtundo.cxx SwWrtShell::Do and sw/source/core/crsr/crsrsh.cxx EndAction without desktop execution.
Command: cp .agentplane/tmp/playwright.local.config.ts apps/office/playwright.M2E1WB.config.ts
Command: node_modules/.bin/playwright test --config apps/office/playwright.M2E1WB.config.ts --project writer --workers=1 --timeout=45000 writer-viewport.spec.ts -g "empty active cell"
Result: fail before fix. Evidence: fully empty selection and empty active cell with populated neighbor both stayed outside the viewport after clearing the row.
Command: cd apps/office && ../../node_modules/.bin/vite build
Command: cd apps/office && npm run test:writer -- native-table-cursor-rings.test.ts native-table-editing.test.ts writer-cursor-reveal.test.ts --maxWorkers=1 --testTimeout=120000
Command: node_modules/.bin/playwright test --config apps/office/playwright.M2E1WB.config.ts --project writer --workers=1 --timeout=45000 writer-viewport.spec.ts writer-native-table-delete.spec.ts -g "empty active cell|deletion|selected row|empty paragraph before"
Command: git diff --check && node_modules/.bin/eslint apps/office/src/sw/source/uibase/wrtsh/wrtsh1.ts apps/office/src/sw/source/core/undo/undobj.ts apps/office/src/sw/source/uibase/wrtsh/native-table-cursor-rings.test.ts apps/office/e2e/writer-viewport.spec.ts && node_modules/.bin/prettier --check apps/office/src/sw/source/uibase/wrtsh/wrtsh1.ts apps/office/src/sw/source/core/undo/undobj.ts apps/office/src/sw/source/uibase/wrtsh/native-table-cursor-rings.test.ts apps/office/e2e/writer-viewport.spec.ts
Command: node -e 'const ts=require("typescript"), path=require("path"), cf=ts.readConfigFile("apps/office/tsconfig.json",ts.sys.readFile), config=ts.parseJsonConfigFileContent(cf.config,ts.sys,path.resolve("apps/office")), names=process.argv.slice(1).map(f=>path.resolve(f)), prog=ts.createProgram([...names,"apps/office/src/test/setup.ts",...config.fileNames.filter(x=>x.endsWith(".d.ts"))],{...config.options,types:[...config.options.types,"node"],noEmit:true}); for(const n of names){const f=prog.getSourceFile(n);for(const d of [...prog.getSyntacticDiagnostics(f),...prog.getSemanticDiagnostics(f)]){console.log(n,d.code,ts.flattenDiagnosticMessageText(d.messageText," "));process.exitCode=1}}' apps/office/src/sw/source/uibase/wrtsh/wrtsh1.ts apps/office/src/sw/source/core/undo/undobj.ts apps/office/src/sw/source/uibase/wrtsh/native-table-cursor-rings.test.ts apps/office/e2e/writer-viewport.spec.ts
Result: pass. Evidence: 69 targeted Writer tests and 11 Chrome scenarios. Tracked deletion and replay request a reveal in both selection directions. Empty selection creates no undo action. Chrome confirms cursor visibility, selected cells and text through deletion, undo, redo and subsequent typing. Temporary Chrome config removed.

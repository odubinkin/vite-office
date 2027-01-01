---
id: "202701011059-D40ZNC"
title: "Reveal Writer caret after word deletion stops at table boundaries"
result_summary: "Reveal the Writer caret when word deletion stops between table cells"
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
  updated_at: "2027-01-01T10:59:31.277Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2027-01-01T11:01:18.046Z"
  updated_by: "CODER"
  note: "Passed 37 targeted Writer tests and 10 Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2027-01-01T11:01:18.582Z"
  updated_by: "EVALUATOR"
  note: "Reveal the Writer caret when word deletion stops between table cells"
  evaluated_sha: "05f5f11a9e75c2de631c2e489eab37fe2d23cea3"
  blueprint_digest: "d54bcc559e5f456f7e332266ad7b7031f1084fbb88e15ed86ab273cc379f4c7e"
  evidence_refs:
    - ".agentplane/tasks/202701011059-D40ZNC/README.md"
    - ".agentplane/tasks/202701011059-D40ZNC/quality/20270101-110118582-recovery-context/quality-report.json"
    - ".agentplane/tasks/202701011059-D40ZNC/quality/20270101-110118582-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202701011059-D40ZNC/quality/20270101-110118582-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202701011059-D40ZNC/blueprint/resolved-snapshot.json"
    - "05f5f11a9e75c2de631c2e489eab37fe2d23cea3"
  findings:
    - "Passed 37 targeted Writer tests and 10 Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
commit:
  hash: "05f5f11a9e75c2de631c2e489eab37fe2d23cea3"
  message: "🐛 D40ZNC code: Reveal the Writer caret when word deletion stops between table cells"
comments:
  -
    author: "CODER"
    body: "Start: Reproduce blocked word deletion after passive scrolling, match SwActContext and EndAction cursor behavior, preserve boundary early returns and undo state, verify and commit."
  -
    author: "CODER"
    body: "Verified: Passed 37 targeted Writer tests and 10 Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
events:
  -
    type: "status"
    at: "2027-01-01T10:59:31.639Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Reproduce blocked word deletion after passive scrolling, match SwActContext and EndAction cursor behavior, preserve boundary early returns and undo state, verify and commit."
  -
    type: "verify"
    at: "2027-01-01T11:01:18.046Z"
    author: "CODER"
    state: "ok"
    note: "Passed 37 targeted Writer tests and 10 Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
  -
    type: "status"
    at: "2027-01-01T11:02:10.613Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: Passed 37 targeted Writer tests and 10 Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
doc_version: 3
doc_updated_at: "2027-01-01T11:02:10.614Z"
doc_updated_by: "CODER"
description: "Match the non-idle Writer cursor update for word deletion blocked between cells while preserving text, history and true document-boundary early returns."
sections:
  Summary: |-
    Reveal Writer caret after word deletion stops at table boundaries

    Match the non-idle Writer cursor update for word deletion blocked between cells while preserving text, history and true document-boundary early returns.
  Scope: |-
    - In scope: Match the non-idle Writer cursor update for word deletion blocked between cells while preserving text, history and true document-boundary early returns.
    - Out of scope: unrelated refactors not required for "Reveal Writer caret after word deletion stops at table boundaries".
  Plan: "Reproduce blocked word deletion after passive scrolling, match SwActContext and EndAction cursor behavior, preserve boundary early returns and undo state, verify and commit."
  Verify Steps: "Run targeted Chrome Writer word deletion and viewport tests, Writer table editing and cursor unit tests, Vite build, scoped TypeScript, ESLint, Prettier and diff checks."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2027-01-01T11:01:18.046Z — VERIFY — ok

    By: CODER

    Note: Passed 37 targeted Writer tests and 10 Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2027-01-01T11:01:17.368Z, excerpt_hash=sha256:0f72b7676e8865ea8a372965e5d23b34e2a4320879783ab30787966e78cfd74a

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202701011059-D40ZNC/blueprint/resolved-snapshot.json
    - old_digest: d54bcc559e5f456f7e332266ad7b7031f1084fbb88e15ed86ab273cc379f4c7e
    - current_digest: d54bcc559e5f456f7e332266ad7b7031f1084fbb88e15ed86ab273cc379f4c7e
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202701011059-D40ZNC

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202701011059-D40ZNC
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
    Compared pinned sw/source/uibase/wrtsh/delete.cxx DelNxtWord and DelPrvWord with sw/source/core/crsr/crsrsh.cxx EndAction, IsStartOfDoc and IsEndOfDoc without desktop execution.
    Command: cp .agentplane/tmp/playwright.local.config.ts apps/office/playwright.D40ZNC.config.ts
    Command: node_modules/.bin/playwright test --config apps/office/playwright.D40ZNC.config.ts --project writer --workers=1 --timeout=45000 writer-viewport.spec.ts -g "blocked word deletion"
    Result: fail before fix. Evidence: both forward and backward blocked deletion left the active cell outside the canvas after scrolling to the top.
    Command: cd apps/office && ../../node_modules/.bin/vite build
    Command: cd apps/office && npm run test:writer -- native-table-editing.test.ts writer-cursor-reveal.test.ts --maxWorkers=1 --testTimeout=120000
    Command: node_modules/.bin/playwright test --config apps/office/playwright.D40ZNC.config.ts --project writer --workers=1 --timeout=45000 writer-viewport.spec.ts writer-table-navigation.spec.ts -g "word deletion|modified arrows|word travel"
    Command: git diff --check && node_modules/.bin/eslint apps/office/src/sw/source/uibase/wrtsh/wrtsh-word.ts apps/office/src/sw/source/uibase/wrtsh/wrtsh1.ts apps/office/src/sw/source/uibase/wrtsh/native-table-editing.test.ts apps/office/e2e/writer-viewport.spec.ts && node_modules/.bin/prettier --check apps/office/src/sw/source/uibase/wrtsh/wrtsh-word.ts apps/office/src/sw/source/uibase/wrtsh/wrtsh1.ts apps/office/src/sw/source/uibase/wrtsh/native-table-editing.test.ts apps/office/e2e/writer-viewport.spec.ts
    Command: node -e 'const ts=require("typescript"), path=require("path"), cf=ts.readConfigFile("apps/office/tsconfig.json",ts.sys.readFile), config=ts.parseJsonConfigFileContent(cf.config,ts.sys,path.resolve("apps/office")), names=process.argv.slice(1).map(f=>path.resolve(f)), prog=ts.createProgram([...names,"apps/office/src/test/setup.ts",...config.fileNames.filter(x=>x.endsWith(".d.ts"))],{...config.options,types:[...config.options.types,"node"],noEmit:true}); for(const n of names){const f=prog.getSourceFile(n);for(const d of [...prog.getSyntacticDiagnostics(f),...prog.getSemanticDiagnostics(f)]){console.log(n,d.code,ts.flattenDiagnosticMessageText(d.messageText," "));process.exitCode=1}}' apps/office/src/sw/source/uibase/wrtsh/wrtsh-word.ts apps/office/src/sw/source/uibase/wrtsh/wrtsh1.ts apps/office/src/sw/source/uibase/wrtsh/native-table-editing.test.ts apps/office/e2e/writer-viewport.spec.ts
    Result: pass. Evidence: 37 targeted tests and 10 Chrome scenarios, including both directions, subsequent typing, document edge early returns, mark clearance and unchanged undo count. Scope: existing Writer word deletion only. Temporary Chrome config removed.
id_source: "generated"
---
## Summary

Reveal Writer caret after word deletion stops at table boundaries

Match the non-idle Writer cursor update for word deletion blocked between cells while preserving text, history and true document-boundary early returns.

## Scope

- In scope: Match the non-idle Writer cursor update for word deletion blocked between cells while preserving text, history and true document-boundary early returns.
- Out of scope: unrelated refactors not required for "Reveal Writer caret after word deletion stops at table boundaries".

## Plan

Reproduce blocked word deletion after passive scrolling, match SwActContext and EndAction cursor behavior, preserve boundary early returns and undo state, verify and commit.

## Verify Steps

Run targeted Chrome Writer word deletion and viewport tests, Writer table editing and cursor unit tests, Vite build, scoped TypeScript, ESLint, Prettier and diff checks.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2027-01-01T11:01:18.046Z — VERIFY — ok

By: CODER

Note: Passed 37 targeted Writer tests and 10 Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2027-01-01T11:01:17.368Z, excerpt_hash=sha256:0f72b7676e8865ea8a372965e5d23b34e2a4320879783ab30787966e78cfd74a

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202701011059-D40ZNC/blueprint/resolved-snapshot.json
- old_digest: d54bcc559e5f456f7e332266ad7b7031f1084fbb88e15ed86ab273cc379f4c7e
- current_digest: d54bcc559e5f456f7e332266ad7b7031f1084fbb88e15ed86ab273cc379f4c7e
- route_changed: no
- safe_command: agentplane blueprint snapshot 202701011059-D40ZNC

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202701011059-D40ZNC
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

Compared pinned sw/source/uibase/wrtsh/delete.cxx DelNxtWord and DelPrvWord with sw/source/core/crsr/crsrsh.cxx EndAction, IsStartOfDoc and IsEndOfDoc without desktop execution.
Command: cp .agentplane/tmp/playwright.local.config.ts apps/office/playwright.D40ZNC.config.ts
Command: node_modules/.bin/playwright test --config apps/office/playwright.D40ZNC.config.ts --project writer --workers=1 --timeout=45000 writer-viewport.spec.ts -g "blocked word deletion"
Result: fail before fix. Evidence: both forward and backward blocked deletion left the active cell outside the canvas after scrolling to the top.
Command: cd apps/office && ../../node_modules/.bin/vite build
Command: cd apps/office && npm run test:writer -- native-table-editing.test.ts writer-cursor-reveal.test.ts --maxWorkers=1 --testTimeout=120000
Command: node_modules/.bin/playwright test --config apps/office/playwright.D40ZNC.config.ts --project writer --workers=1 --timeout=45000 writer-viewport.spec.ts writer-table-navigation.spec.ts -g "word deletion|modified arrows|word travel"
Command: git diff --check && node_modules/.bin/eslint apps/office/src/sw/source/uibase/wrtsh/wrtsh-word.ts apps/office/src/sw/source/uibase/wrtsh/wrtsh1.ts apps/office/src/sw/source/uibase/wrtsh/native-table-editing.test.ts apps/office/e2e/writer-viewport.spec.ts && node_modules/.bin/prettier --check apps/office/src/sw/source/uibase/wrtsh/wrtsh-word.ts apps/office/src/sw/source/uibase/wrtsh/wrtsh1.ts apps/office/src/sw/source/uibase/wrtsh/native-table-editing.test.ts apps/office/e2e/writer-viewport.spec.ts
Command: node -e 'const ts=require("typescript"), path=require("path"), cf=ts.readConfigFile("apps/office/tsconfig.json",ts.sys.readFile), config=ts.parseJsonConfigFileContent(cf.config,ts.sys,path.resolve("apps/office")), names=process.argv.slice(1).map(f=>path.resolve(f)), prog=ts.createProgram([...names,"apps/office/src/test/setup.ts",...config.fileNames.filter(x=>x.endsWith(".d.ts"))],{...config.options,types:[...config.options.types,"node"],noEmit:true}); for(const n of names){const f=prog.getSourceFile(n);for(const d of [...prog.getSyntacticDiagnostics(f),...prog.getSemanticDiagnostics(f)]){console.log(n,d.code,ts.flattenDiagnosticMessageText(d.messageText," "));process.exitCode=1}}' apps/office/src/sw/source/uibase/wrtsh/wrtsh-word.ts apps/office/src/sw/source/uibase/wrtsh/wrtsh1.ts apps/office/src/sw/source/uibase/wrtsh/native-table-editing.test.ts apps/office/e2e/writer-viewport.spec.ts
Result: pass. Evidence: 37 targeted tests and 10 Chrome scenarios, including both directions, subsequent typing, document edge early returns, mark clearance and unchanged undo count. Scope: existing Writer word deletion only. Temporary Chrome config removed.

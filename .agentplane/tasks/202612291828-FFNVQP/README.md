---
id: "202612291828-FFNVQP"
title: "Align Writer Navigator selection at table boundaries"
result_summary: "Keep Navigator body anchors out of leading table edits"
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
  updated_at: "2026-12-29T18:30:04.177Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-12-29T18:32:54.027Z"
  updated_by: "CODER"
  note: "Passed 37 targeted Writer tests, 3 Chrome scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-12-29T18:32:54.542Z"
  updated_by: "EVALUATOR"
  note: "Keep Navigator body anchors out of leading table edits"
  evaluated_sha: "b7acd68ee520da7752c4656be87383a5713978f8"
  blueprint_digest: "67d8ef78ec1b2802b74d80e7ef21080a4f3e8f3e004552dd53d987afa04098a8"
  evidence_refs:
    - ".agentplane/tasks/202612291828-FFNVQP/README.md"
    - ".agentplane/tasks/202612291828-FFNVQP/quality/20261229-183254542-recovery-context/quality-report.json"
    - ".agentplane/tasks/202612291828-FFNVQP/quality/20261229-183254542-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202612291828-FFNVQP/quality/20261229-183254542-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202612291828-FFNVQP/blueprint/resolved-snapshot.json"
    - "b7acd68ee520da7752c4656be87383a5713978f8"
  findings:
    - "Passed 37 targeted Writer tests, 3 Chrome scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check."
commit:
  hash: "b7acd68ee520da7752c4656be87383a5713978f8"
  message: "🐛 FFNVQP code: Keep Navigator body anchors out of leading table edits"
comments:
  -
    author: "CODER"
    body: "Start: Verify behavior at a leading table and normal paragraph boundaries. Match Writer cursor ownership and prevent invalid browser text selection on existing Navigator commands."
  -
    author: "CODER"
    body: "Verified: Passed 37 targeted Writer tests, 3 Chrome scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check."
events:
  -
    type: "status"
    at: "2026-12-29T18:30:04.535Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Verify behavior at a leading table and normal paragraph boundaries. Match Writer cursor ownership and prevent invalid browser text selection on existing Navigator commands."
  -
    type: "verify"
    at: "2026-12-29T18:32:54.027Z"
    author: "CODER"
    state: "ok"
    note: "Passed 37 targeted Writer tests, 3 Chrome scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check."
  -
    type: "status"
    at: "2026-12-29T18:34:01.502Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: Passed 37 targeted Writer tests, 3 Chrome scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check."
doc_version: 3
doc_updated_at: "2026-12-29T18:34:01.503Z"
doc_updated_by: "CODER"
description: "Compare existing Shift activation of table entries with pinned Writer, verify document and table boundaries and correct confirmed selection mismatches."
sections:
  Summary: |-
    Align Writer Navigator selection at table boundaries

    Compare existing Shift activation of table entries with pinned Writer, verify document and table boundaries and correct confirmed selection mismatches.
  Scope: |-
    - In scope: Compare existing Shift activation of table entries with pinned Writer, verify document and table boundaries and correct confirmed selection mismatches.
    - Out of scope: unrelated refactors not required for "Align Writer Navigator selection at table boundaries".
  Plan: "Verify behavior at a leading table and normal paragraph boundaries. Match Writer cursor ownership and prevent invalid browser text selection on existing Navigator commands."
  Verify Steps: "Compare pinned GotoContent, UpdateCursor and table selection logic. Run targeted Writer model and browser tests including Shift activation, ESLint, Prettier and git diff --check."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-12-29T18:32:54.027Z — VERIFY — ok

    By: CODER

    Note: Passed 37 targeted Writer tests, 3 Chrome scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-29T18:32:53.375Z, excerpt_hash=sha256:f6cd74994162b50530f1e6ec56f54ea5099f9a5878f7965b8d4b455d90ff0436

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612291828-FFNVQP/blueprint/resolved-snapshot.json
    - old_digest: 67d8ef78ec1b2802b74d80e7ef21080a4f3e8f3e004552dd53d987afa04098a8
    - current_digest: 67d8ef78ec1b2802b74d80e7ef21080a4f3e8f3e004552dd53d987afa04098a8
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202612291828-FFNVQP

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202612291828-FFNVQP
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
    Command: cd apps/office && npm run test:writer -- WriterNavigator.test.tsx native-table-selection.test.tsx native-independent-table-selection.test.tsx native-table-selection-commands.test.tsx native-review-table-redlines.test.tsx --maxWorkers=1 --testTimeout=120000
    Command: node_modules/.bin/playwright test --config apps/office/playwright.FFNVQP.config.ts --workers=1 --project=writer writer-table-travel.spec.ts writer-navigator.spec.ts --timeout=45000 -g "Navigator Shift activation|tracks one heading|selects, edits, renames and deletes a table"
    Command: git diff --check && node_modules/.bin/eslint apps/office/e2e/writer-table-travel.spec.ts apps/office/src/sw/browser/presentation/WriterNavigator.test.tsx apps/office/src/sw/browser/presentation/writer-redline-projection.ts apps/office/src/sw/source/uibase/utlui/content.ts apps/office/src/sw/source/uibase/wrtsh/wrtsh1.ts --max-warnings 0 && node_modules/.bin/prettier --check apps/office/e2e/writer-table-travel.spec.ts apps/office/src/sw/browser/presentation/WriterNavigator.test.tsx apps/office/src/sw/browser/presentation/writer-redline-projection.ts apps/office/src/sw/source/uibase/utlui/content.ts apps/office/src/sw/source/uibase/wrtsh/wrtsh1.ts
    Command: node -e 'const ts=require("typescript"), path=require("path"), cf=ts.readConfigFile("apps/office/tsconfig.json",ts.sys.readFile), config=ts.parseJsonConfigFileContent(cf.config,ts.sys,path.resolve("apps/office")), names=process.argv.slice(1).map(f=>path.resolve(f)), prog=ts.createProgram([...names,"apps/office/src/test/setup.ts",...config.fileNames.filter(x=>x.endsWith(".d.ts"))],{...config.options,types:[...config.options.types,"node"],noEmit:true}); for(const n of names){const f=prog.getSourceFile(n);for(const d of [...prog.getSyntacticDiagnostics(f),...prog.getSemanticDiagnostics(f)]){console.log(n,d.code,ts.flattenDiagnosticMessageText(d.messageText," "));process.exitCode=1}}' apps/office/e2e/writer-table-travel.spec.ts apps/office/src/sw/browser/presentation/WriterNavigator.test.tsx apps/office/src/sw/browser/presentation/writer-redline-projection.ts apps/office/src/sw/source/uibase/utlui/content.ts apps/office/src/sw/source/uibase/wrtsh/wrtsh1.ts
    Result: pass
    Evidence: Pinned content.cxx GotoContent stops at the first cell if Left cannot leave a document-leading table. crsrsh.cxx UpdateCursor creates a separate table cursor and deletes the editing mark. trvlfrm.cxx MakeTableCursors and tblsel.cxx MakeSelUnions provide no boxes for a body endpoint. Before correction Chrome exposed a cross-boundary text selection. Verified separate anchor, collapsed editing selection, typing immediately after Shift+Enter preserving both cell and body text, ordinary selection before tables, and Navigator heading and table commands. Temporary Chrome config copied from .agentplane/tmp/playwright.local.config.ts and removed.
    Scope: Existing Navigator Shift activation at document-leading tables and projection of the outside anchor.
id_source: "generated"
---
## Summary

Align Writer Navigator selection at table boundaries

Compare existing Shift activation of table entries with pinned Writer, verify document and table boundaries and correct confirmed selection mismatches.

## Scope

- In scope: Compare existing Shift activation of table entries with pinned Writer, verify document and table boundaries and correct confirmed selection mismatches.
- Out of scope: unrelated refactors not required for "Align Writer Navigator selection at table boundaries".

## Plan

Verify behavior at a leading table and normal paragraph boundaries. Match Writer cursor ownership and prevent invalid browser text selection on existing Navigator commands.

## Verify Steps

Compare pinned GotoContent, UpdateCursor and table selection logic. Run targeted Writer model and browser tests including Shift activation, ESLint, Prettier and git diff --check.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-12-29T18:32:54.027Z — VERIFY — ok

By: CODER

Note: Passed 37 targeted Writer tests, 3 Chrome scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-29T18:32:53.375Z, excerpt_hash=sha256:f6cd74994162b50530f1e6ec56f54ea5099f9a5878f7965b8d4b455d90ff0436

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612291828-FFNVQP/blueprint/resolved-snapshot.json
- old_digest: 67d8ef78ec1b2802b74d80e7ef21080a4f3e8f3e004552dd53d987afa04098a8
- current_digest: 67d8ef78ec1b2802b74d80e7ef21080a4f3e8f3e004552dd53d987afa04098a8
- route_changed: no
- safe_command: agentplane blueprint snapshot 202612291828-FFNVQP

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202612291828-FFNVQP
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
Command: cd apps/office && npm run test:writer -- WriterNavigator.test.tsx native-table-selection.test.tsx native-independent-table-selection.test.tsx native-table-selection-commands.test.tsx native-review-table-redlines.test.tsx --maxWorkers=1 --testTimeout=120000
Command: node_modules/.bin/playwright test --config apps/office/playwright.FFNVQP.config.ts --workers=1 --project=writer writer-table-travel.spec.ts writer-navigator.spec.ts --timeout=45000 -g "Navigator Shift activation|tracks one heading|selects, edits, renames and deletes a table"
Command: git diff --check && node_modules/.bin/eslint apps/office/e2e/writer-table-travel.spec.ts apps/office/src/sw/browser/presentation/WriterNavigator.test.tsx apps/office/src/sw/browser/presentation/writer-redline-projection.ts apps/office/src/sw/source/uibase/utlui/content.ts apps/office/src/sw/source/uibase/wrtsh/wrtsh1.ts --max-warnings 0 && node_modules/.bin/prettier --check apps/office/e2e/writer-table-travel.spec.ts apps/office/src/sw/browser/presentation/WriterNavigator.test.tsx apps/office/src/sw/browser/presentation/writer-redline-projection.ts apps/office/src/sw/source/uibase/utlui/content.ts apps/office/src/sw/source/uibase/wrtsh/wrtsh1.ts
Command: node -e 'const ts=require("typescript"), path=require("path"), cf=ts.readConfigFile("apps/office/tsconfig.json",ts.sys.readFile), config=ts.parseJsonConfigFileContent(cf.config,ts.sys,path.resolve("apps/office")), names=process.argv.slice(1).map(f=>path.resolve(f)), prog=ts.createProgram([...names,"apps/office/src/test/setup.ts",...config.fileNames.filter(x=>x.endsWith(".d.ts"))],{...config.options,types:[...config.options.types,"node"],noEmit:true}); for(const n of names){const f=prog.getSourceFile(n);for(const d of [...prog.getSyntacticDiagnostics(f),...prog.getSemanticDiagnostics(f)]){console.log(n,d.code,ts.flattenDiagnosticMessageText(d.messageText," "));process.exitCode=1}}' apps/office/e2e/writer-table-travel.spec.ts apps/office/src/sw/browser/presentation/WriterNavigator.test.tsx apps/office/src/sw/browser/presentation/writer-redline-projection.ts apps/office/src/sw/source/uibase/utlui/content.ts apps/office/src/sw/source/uibase/wrtsh/wrtsh1.ts
Result: pass
Evidence: Pinned content.cxx GotoContent stops at the first cell if Left cannot leave a document-leading table. crsrsh.cxx UpdateCursor creates a separate table cursor and deletes the editing mark. trvlfrm.cxx MakeTableCursors and tblsel.cxx MakeSelUnions provide no boxes for a body endpoint. Before correction Chrome exposed a cross-boundary text selection. Verified separate anchor, collapsed editing selection, typing immediately after Shift+Enter preserving both cell and body text, ordinary selection before tables, and Navigator heading and table commands. Temporary Chrome config copied from .agentplane/tmp/playwright.local.config.ts and removed.
Scope: Existing Navigator Shift activation at document-leading tables and projection of the outside anchor.

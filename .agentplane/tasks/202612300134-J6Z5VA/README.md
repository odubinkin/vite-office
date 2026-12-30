---
id: "202612300134-J6Z5VA"
title: "Audit compact toolbar and panel button images in Calc and Writer"
result_summary: "Restore native Writer table column paging arrows and descriptions"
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
  updated_at: "2026-12-30T01:34:25.161Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-12-30T01:36:47.185Z"
  updated_by: "CODER"
  note: "Passed 75 targeted Writer unit tests, six Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-12-30T01:36:47.710Z"
  updated_by: "EVALUATOR"
  note: "Restore native Writer table column paging arrows and descriptions"
  evaluated_sha: "c846bbea34fc7d1a2fb1a2290b55a4037cacef89"
  blueprint_digest: "286fecdc81c1d77c8b32b91f69dfc814abcfe42c4a3e59afa00f580a19d4ddeb"
  evidence_refs:
    - ".agentplane/tasks/202612300134-J6Z5VA/README.md"
    - ".agentplane/tasks/202612300134-J6Z5VA/quality/20261230-013647710-recovery-context/quality-report.json"
    - ".agentplane/tasks/202612300134-J6Z5VA/quality/20261230-013647710-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202612300134-J6Z5VA/quality/20261230-013647710-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202612300134-J6Z5VA/blueprint/resolved-snapshot.json"
    - "c846bbea34fc7d1a2fb1a2290b55a4037cacef89"
  findings:
    - "Passed 75 targeted Writer unit tests, six Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
commit:
  hash: "c846bbea34fc7d1a2fb1a2290b55a4037cacef89"
  message: "🐛 J6Z5VA code: Restore native Writer table column paging arrows and descriptions"
comments:
  -
    author: "CODER"
    body: "Start: Compare existing compact toolbar button artwork with upstream and verify rendering."
  -
    author: "CODER"
    body: "Verified: Passed 75 targeted Writer unit tests, six Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
events:
  -
    type: "status"
    at: "2026-12-30T01:34:25.520Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Compare existing compact toolbar button artwork with upstream and verify rendering."
  -
    type: "verify"
    at: "2026-12-30T01:36:47.185Z"
    author: "CODER"
    state: "ok"
    note: "Passed 75 targeted Writer unit tests, six Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
  -
    type: "status"
    at: "2026-12-30T01:37:54.001Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: Passed 75 targeted Writer unit tests, six Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
doc_version: 3
doc_updated_at: "2026-12-30T01:37:54.002Z"
doc_updated_by: "CODER"
description: "Check connected compact controls against pinned UI definitions, restore missing images and accessible names where needed, and test actual rendering."
sections:
  Summary: |-
    Audit compact toolbar and panel button images in Calc and Writer

    Check connected compact controls against pinned UI definitions, restore missing images and accessible names where needed, and test actual rendering.
  Scope: |-
    - In scope: Check connected compact controls against pinned UI definitions, restore missing images and accessible names where needed, and test actual rendering.
    - Out of scope: unrelated refactors not required for "Audit compact toolbar and panel button images in Calc and Writer".
  Plan: "Inspect compact buttons in document panels and dialogs, trace mismatches to pinned toolbar and UI resources, correct existing image rendering while preserving command activation, and cover the changed surfaces."
  Verify Steps: "Compare with pinned UI and icons. Run relevant targeted unit and Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-12-30T01:36:47.185Z — VERIFY — ok

    By: CODER

    Note: Passed 75 targeted Writer unit tests, six Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-30T01:36:46.532Z, excerpt_hash=sha256:3a30f115714706305dcaa13773684cb75d1f10be3bbd496d4ffa02af1660f36f

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612300134-J6Z5VA/blueprint/resolved-snapshot.json
    - old_digest: 286fecdc81c1d77c8b32b91f69dfc814abcfe42c4a3e59afa00f580a19d4ddeb
    - current_digest: 286fecdc81c1d77c8b32b91f69dfc814abcfe42c4a3e59afa00f580a19d4ddeb
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202612300134-J6Z5VA

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202612300134-J6Z5VA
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
    Command: cd apps/office && npm run test:writer -- native-table-column-page.test.tsx --maxWorkers=1 --testTimeout=120000
    Result: fail before fix. Previous columns contained a font glyph. The task start and verify output pipes closed early with head. Verified successful start via next-action and reread verify-show and incidents advise with sed.
    Command: cd apps/office && ../../node_modules/.bin/vite build
    Command: node_modules/.bin/playwright test --config apps/office/playwright.J6Z5VA.config.ts --project writer --workers=1 --timeout=60000 writer-native-table-column-page.spec.ts
    Command: cd apps/office && npm run test:writer -- native-table-column-page native-hidden-table-column-page native-table-format-page --maxWorkers=1 --testTimeout=120000
    Command: git diff --check && node_modules/.bin/eslint apps/office/src/sw/browser/presentation/WriterTableDialog.tsx apps/office/src/sw/browser/presentation/native-table-column-page.test.tsx apps/office/e2e/writer-native-table-column-page.spec.ts --max-warnings 0 && node_modules/.bin/prettier --check apps/office/src/sw/browser/presentation/WriterTableDialog.tsx apps/office/src/sw/browser/presentation/native-table-column-page.test.tsx apps/office/e2e/writer-native-table-column-page.spec.ts
    Command: node -e 'const ts=require("typescript"), path=require("path"), cf=ts.readConfigFile("apps/office/tsconfig.json",ts.sys.readFile), config=ts.parseJsonConfigFileContent(cf.config,ts.sys,path.resolve("apps/office")), names=process.argv.slice(1).map(f=>path.resolve(f)), prog=ts.createProgram([...names,"apps/office/src/test/setup.ts",...config.fileNames.filter(x=>x.endsWith(".d.ts"))],{...config.options,types:[...config.options.types,"node"],noEmit:true}); for(const n of names){const f=prog.getSourceFile(n);for(const d of [...prog.getSyntacticDiagnostics(f),...prog.getSemanticDiagnostics(f)]){console.log(n,d.code,ts.flattenDiagnosticMessageText(d.messageText," "));process.exitCode=1}}' apps/office/src/sw/browser/presentation/WriterTableDialog.tsx apps/office/src/sw/browser/presentation/native-table-column-page.test.tsx apps/office/e2e/writer-native-table-column-page.spec.ts
    Result: pass
    Evidence: tablecolumnpage.ui requests go-previous and go-next, mapped by vcl/source/window/builder.cxx to ARROW_LEFT and ARROW_RIGHT. Used the seven vertices from decoview.cxx at size 16. Verified visible arrows, labels, accessibility descriptions, enabled states and paging at 390 and 1280 CSS pixels.
    Scope: Writer table column paging buttons only. No change to field count or table data. Calc validation and tree dropdown symbols require separate comparison. Temporary Chrome config copied from .agentplane/tmp/playwright.local.config.ts and removed.
id_source: "generated"
---
## Summary

Audit compact toolbar and panel button images in Calc and Writer

Check connected compact controls against pinned UI definitions, restore missing images and accessible names where needed, and test actual rendering.

## Scope

- In scope: Check connected compact controls against pinned UI definitions, restore missing images and accessible names where needed, and test actual rendering.
- Out of scope: unrelated refactors not required for "Audit compact toolbar and panel button images in Calc and Writer".

## Plan

Inspect compact buttons in document panels and dialogs, trace mismatches to pinned toolbar and UI resources, correct existing image rendering while preserving command activation, and cover the changed surfaces.

## Verify Steps

Compare with pinned UI and icons. Run relevant targeted unit and Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-12-30T01:36:47.185Z — VERIFY — ok

By: CODER

Note: Passed 75 targeted Writer unit tests, six Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-30T01:36:46.532Z, excerpt_hash=sha256:3a30f115714706305dcaa13773684cb75d1f10be3bbd496d4ffa02af1660f36f

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612300134-J6Z5VA/blueprint/resolved-snapshot.json
- old_digest: 286fecdc81c1d77c8b32b91f69dfc814abcfe42c4a3e59afa00f580a19d4ddeb
- current_digest: 286fecdc81c1d77c8b32b91f69dfc814abcfe42c4a3e59afa00f580a19d4ddeb
- route_changed: no
- safe_command: agentplane blueprint snapshot 202612300134-J6Z5VA

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202612300134-J6Z5VA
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

Command: cd apps/office && npm run test:writer -- native-table-column-page.test.tsx --maxWorkers=1 --testTimeout=120000
Result: fail before fix. Previous columns contained a font glyph. The task start and verify output pipes closed early with head. Verified successful start via next-action and reread verify-show and incidents advise with sed.
Command: cd apps/office && ../../node_modules/.bin/vite build
Command: node_modules/.bin/playwright test --config apps/office/playwright.J6Z5VA.config.ts --project writer --workers=1 --timeout=60000 writer-native-table-column-page.spec.ts
Command: cd apps/office && npm run test:writer -- native-table-column-page native-hidden-table-column-page native-table-format-page --maxWorkers=1 --testTimeout=120000
Command: git diff --check && node_modules/.bin/eslint apps/office/src/sw/browser/presentation/WriterTableDialog.tsx apps/office/src/sw/browser/presentation/native-table-column-page.test.tsx apps/office/e2e/writer-native-table-column-page.spec.ts --max-warnings 0 && node_modules/.bin/prettier --check apps/office/src/sw/browser/presentation/WriterTableDialog.tsx apps/office/src/sw/browser/presentation/native-table-column-page.test.tsx apps/office/e2e/writer-native-table-column-page.spec.ts
Command: node -e 'const ts=require("typescript"), path=require("path"), cf=ts.readConfigFile("apps/office/tsconfig.json",ts.sys.readFile), config=ts.parseJsonConfigFileContent(cf.config,ts.sys,path.resolve("apps/office")), names=process.argv.slice(1).map(f=>path.resolve(f)), prog=ts.createProgram([...names,"apps/office/src/test/setup.ts",...config.fileNames.filter(x=>x.endsWith(".d.ts"))],{...config.options,types:[...config.options.types,"node"],noEmit:true}); for(const n of names){const f=prog.getSourceFile(n);for(const d of [...prog.getSyntacticDiagnostics(f),...prog.getSemanticDiagnostics(f)]){console.log(n,d.code,ts.flattenDiagnosticMessageText(d.messageText," "));process.exitCode=1}}' apps/office/src/sw/browser/presentation/WriterTableDialog.tsx apps/office/src/sw/browser/presentation/native-table-column-page.test.tsx apps/office/e2e/writer-native-table-column-page.spec.ts
Result: pass
Evidence: tablecolumnpage.ui requests go-previous and go-next, mapped by vcl/source/window/builder.cxx to ARROW_LEFT and ARROW_RIGHT. Used the seven vertices from decoview.cxx at size 16. Verified visible arrows, labels, accessibility descriptions, enabled states and paging at 390 and 1280 CSS pixels.
Scope: Writer table column paging buttons only. No change to field count or table data. Calc validation and tree dropdown symbols require separate comparison. Temporary Chrome config copied from .agentplane/tmp/playwright.local.config.ts and removed.

---
id: "202612292256-DFK9M5"
title: "Audit Writer sentence selection across paragraph and cell edges"
result_summary: "Respect tracked deletions and nonbreaking spaces in Writer sentence selection"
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
  updated_at: "2026-12-29T22:57:40.491Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-12-29T23:00:47.808Z"
  updated_by: "CODER"
  note: "Passed 24 targeted Writer unit tests, 20 Chrome scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-12-29T23:00:48.330Z"
  updated_by: "EVALUATOR"
  note: "Respect tracked deletions and nonbreaking spaces in Writer sentence selection"
  evaluated_sha: "275964b077ca331720eabde3bf8668ea02c89708"
  blueprint_digest: "8a49395ec7dc711c41acf697301e117e8af95a23157043cc63932dfb2950c304"
  evidence_refs:
    - ".agentplane/tasks/202612292256-DFK9M5/README.md"
    - ".agentplane/tasks/202612292256-DFK9M5/quality/20261229-230048330-recovery-context/quality-report.json"
    - ".agentplane/tasks/202612292256-DFK9M5/quality/20261229-230048330-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202612292256-DFK9M5/quality/20261229-230048330-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202612292256-DFK9M5/blueprint/resolved-snapshot.json"
    - "275964b077ca331720eabde3bf8668ea02c89708"
  findings:
    - "Passed 24 targeted Writer unit tests, 20 Chrome scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check."
commit:
  hash: "275964b077ca331720eabde3bf8668ea02c89708"
  message: "🐛 DFK9M5 code: Respect tracked deletions and nonbreaking spaces in Writer sentence selection"
comments:
  -
    author: "CODER"
    body: "Start: Check triple clicks, word and sentence drag boundaries and visible deletions."
  -
    author: "CODER"
    body: "Verified: Passed 24 targeted Writer unit tests, 20 Chrome scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check."
events:
  -
    type: "status"
    at: "2026-12-29T22:57:40.852Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Check triple clicks, word and sentence drag boundaries and visible deletions."
  -
    type: "verify"
    at: "2026-12-29T23:00:47.808Z"
    author: "CODER"
    state: "ok"
    note: "Passed 24 targeted Writer unit tests, 20 Chrome scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check."
  -
    type: "status"
    at: "2026-12-29T23:01:52.293Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: Passed 24 targeted Writer unit tests, 20 Chrome scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check."
doc_version: 3
doc_updated_at: "2026-12-29T23:01:52.294Z"
doc_updated_by: "CODER"
description: "Compare connected triple click and sentence drag behavior against pinned Writer. Correct verified differences in existing mouse selection and test body and table cases."
sections:
  Summary: |-
    Audit Writer sentence selection across paragraph and cell edges

    Compare connected triple click and sentence drag behavior against pinned Writer. Correct verified differences in existing mouse selection and test body and table cases.
  Scope: |-
    - In scope: Compare connected triple click and sentence drag behavior against pinned Writer. Correct verified differences in existing mouse selection and test body and table cases.
    - Out of scope: unrelated refactors not required for "Audit Writer sentence selection across paragraph and cell edges".
  Plan: "Compare SelSentence and ExtSelLn with Writer geometry. Align triple-click selection and drag with existing sentence iterator, paragraph language and tracked deletion masking. Cover body and cell selection."
  Verify Steps: "Inspect pinned Writer selection, sentence and redline logic. Run targeted Writer geometry and language units, Chrome repeated-click scenarios, scoped ESLint, Prettier and git diff --check."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-12-29T23:00:47.808Z — VERIFY — ok

    By: CODER

    Note: Passed 24 targeted Writer unit tests, 20 Chrome scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-29T23:00:47.089Z, excerpt_hash=sha256:05ab0bda613150f9ee9ac647577eb802c83690392bd91e4f38e7de85be4c40f3

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612292256-DFK9M5/blueprint/resolved-snapshot.json
    - old_digest: 8a49395ec7dc711c41acf697301e117e8af95a23157043cc63932dfb2950c304
    - current_digest: 8a49395ec7dc711c41acf697301e117e8af95a23157043cc63932dfb2950c304
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202612292256-DFK9M5

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202612292256-DFK9M5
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
    Command: node_modules/.bin/playwright test --config apps/office/playwright.DFK9M5.config.ts --workers=1 --timeout=45000 writer-repeated-click.spec.ts -g "Writer triple click"
    Result: fail before implementation. Triple clicks on Bravo selected only Bravo! with the preceding full stop marked deleted in both body and cell text.
    Command: cd apps/office && ../../node_modules/.bin/vite build
    Command: cd apps/office && npm run test:writer -- writer-geometry.test.ts writer-table-geometry.test.ts native-text-language.test.ts --maxWorkers=1 --testTimeout=120000
    Command: node_modules/.bin/playwright test --config apps/office/playwright.DFK9M5.config.ts --workers=1 --timeout=45000 writer-repeated-click.spec.ts writer-table-navigation.spec.ts -g "Writer selects |Writer extends a |Writer scrolls a stationary|Writer restores the initial word|Writer triple click|Writer word |Writer modified arrows"
    Command: git diff --check && node_modules/.bin/eslint apps/office/src/sw/source/uibase/wrtsh/wrtsh-word.ts apps/office/src/sw/source/core/txtnode/txtedt.ts apps/office/src/sw/browser/editor/writer-geometry.ts apps/office/src/sw/browser/editor/writer-geometry.test.ts apps/office/e2e/writer-repeated-click.spec.ts --max-warnings 0 && node_modules/.bin/prettier --check apps/office/src/sw/source/uibase/wrtsh/wrtsh-word.ts apps/office/src/sw/source/core/txtnode/txtedt.ts apps/office/src/sw/browser/editor/writer-geometry.ts apps/office/src/sw/browser/editor/writer-geometry.test.ts apps/office/e2e/writer-repeated-click.spec.ts
    Command: node -e 'const ts=require("typescript"), path=require("path"), cf=ts.readConfigFile("apps/office/tsconfig.json",ts.sys.readFile), config=ts.parseJsonConfigFileContent(cf.config,ts.sys,path.resolve("apps/office")), names=process.argv.slice(1).map(f=>path.resolve(f)), prog=ts.createProgram([...names,"apps/office/src/test/setup.ts",...config.fileNames.filter(x=>x.endsWith(".d.ts"))],{...config.options,types:[...config.options.types,"node"],noEmit:true}); for(const n of names){const f=prog.getSourceFile(n);for(const d of [...prog.getSyntacticDiagnostics(f),...prog.getSemanticDiagnostics(f)]){console.log(n,d.code,ts.flattenDiagnosticMessageText(d.messageText," "));process.exitCode=1}}' apps/office/src/sw/source/uibase/wrtsh/wrtsh-word.ts apps/office/src/sw/source/core/txtnode/txtedt.ts apps/office/src/sw/browser/editor/writer-geometry.ts apps/office/src/sw/browser/editor/writer-geometry.test.ts apps/office/e2e/writer-repeated-click.spec.ts
    Result: pass
    Evidence: Pinned select.cxx SelSentence uses GoStartSentence then GoEndSentence. swcrsr.cxx GoSentence masks shown deletions with CH_TXTATR_INWORD. Pinned breakiterator_unicode.cxx uses u_isWhitespace and scans in opposite directions on an all-space paragraph. Checked undo, hidden merged offsets, nonbreaking spaces, drag reversal, automatic scrolling and word movement.
    Scope: Writer sentence selection in table cells and body paragraphs. Temporary Chrome config copied from .agentplane/tmp/playwright.local.config.ts and removed.
id_source: "generated"
---
## Summary

Audit Writer sentence selection across paragraph and cell edges

Compare connected triple click and sentence drag behavior against pinned Writer. Correct verified differences in existing mouse selection and test body and table cases.

## Scope

- In scope: Compare connected triple click and sentence drag behavior against pinned Writer. Correct verified differences in existing mouse selection and test body and table cases.
- Out of scope: unrelated refactors not required for "Audit Writer sentence selection across paragraph and cell edges".

## Plan

Compare SelSentence and ExtSelLn with Writer geometry. Align triple-click selection and drag with existing sentence iterator, paragraph language and tracked deletion masking. Cover body and cell selection.

## Verify Steps

Inspect pinned Writer selection, sentence and redline logic. Run targeted Writer geometry and language units, Chrome repeated-click scenarios, scoped ESLint, Prettier and git diff --check.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-12-29T23:00:47.808Z — VERIFY — ok

By: CODER

Note: Passed 24 targeted Writer unit tests, 20 Chrome scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-29T23:00:47.089Z, excerpt_hash=sha256:05ab0bda613150f9ee9ac647577eb802c83690392bd91e4f38e7de85be4c40f3

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612292256-DFK9M5/blueprint/resolved-snapshot.json
- old_digest: 8a49395ec7dc711c41acf697301e117e8af95a23157043cc63932dfb2950c304
- current_digest: 8a49395ec7dc711c41acf697301e117e8af95a23157043cc63932dfb2950c304
- route_changed: no
- safe_command: agentplane blueprint snapshot 202612292256-DFK9M5

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202612292256-DFK9M5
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

Command: node_modules/.bin/playwright test --config apps/office/playwright.DFK9M5.config.ts --workers=1 --timeout=45000 writer-repeated-click.spec.ts -g "Writer triple click"
Result: fail before implementation. Triple clicks on Bravo selected only Bravo! with the preceding full stop marked deleted in both body and cell text.
Command: cd apps/office && ../../node_modules/.bin/vite build
Command: cd apps/office && npm run test:writer -- writer-geometry.test.ts writer-table-geometry.test.ts native-text-language.test.ts --maxWorkers=1 --testTimeout=120000
Command: node_modules/.bin/playwright test --config apps/office/playwright.DFK9M5.config.ts --workers=1 --timeout=45000 writer-repeated-click.spec.ts writer-table-navigation.spec.ts -g "Writer selects |Writer extends a |Writer scrolls a stationary|Writer restores the initial word|Writer triple click|Writer word |Writer modified arrows"
Command: git diff --check && node_modules/.bin/eslint apps/office/src/sw/source/uibase/wrtsh/wrtsh-word.ts apps/office/src/sw/source/core/txtnode/txtedt.ts apps/office/src/sw/browser/editor/writer-geometry.ts apps/office/src/sw/browser/editor/writer-geometry.test.ts apps/office/e2e/writer-repeated-click.spec.ts --max-warnings 0 && node_modules/.bin/prettier --check apps/office/src/sw/source/uibase/wrtsh/wrtsh-word.ts apps/office/src/sw/source/core/txtnode/txtedt.ts apps/office/src/sw/browser/editor/writer-geometry.ts apps/office/src/sw/browser/editor/writer-geometry.test.ts apps/office/e2e/writer-repeated-click.spec.ts
Command: node -e 'const ts=require("typescript"), path=require("path"), cf=ts.readConfigFile("apps/office/tsconfig.json",ts.sys.readFile), config=ts.parseJsonConfigFileContent(cf.config,ts.sys,path.resolve("apps/office")), names=process.argv.slice(1).map(f=>path.resolve(f)), prog=ts.createProgram([...names,"apps/office/src/test/setup.ts",...config.fileNames.filter(x=>x.endsWith(".d.ts"))],{...config.options,types:[...config.options.types,"node"],noEmit:true}); for(const n of names){const f=prog.getSourceFile(n);for(const d of [...prog.getSyntacticDiagnostics(f),...prog.getSemanticDiagnostics(f)]){console.log(n,d.code,ts.flattenDiagnosticMessageText(d.messageText," "));process.exitCode=1}}' apps/office/src/sw/source/uibase/wrtsh/wrtsh-word.ts apps/office/src/sw/source/core/txtnode/txtedt.ts apps/office/src/sw/browser/editor/writer-geometry.ts apps/office/src/sw/browser/editor/writer-geometry.test.ts apps/office/e2e/writer-repeated-click.spec.ts
Result: pass
Evidence: Pinned select.cxx SelSentence uses GoStartSentence then GoEndSentence. swcrsr.cxx GoSentence masks shown deletions with CH_TXTATR_INWORD. Pinned breakiterator_unicode.cxx uses u_isWhitespace and scans in opposite directions on an all-space paragraph. Checked undo, hidden merged offsets, nonbreaking spaces, drag reversal, automatic scrolling and word movement.
Scope: Writer sentence selection in table cells and body paragraphs. Temporary Chrome config copied from .agentplane/tmp/playwright.local.config.ts and removed.

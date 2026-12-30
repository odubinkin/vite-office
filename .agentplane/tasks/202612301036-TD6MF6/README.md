---
id: "202612301036-TD6MF6"
title: "Keep Writer cursor and search matches clear of the Find and Replace dialog"
result_summary: "Scroll Writer matches clear of the Find and Replace dialog"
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
  updated_at: "2026-12-30T10:36:39.748Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-12-30T10:39:45.317Z"
  updated_by: "CODER"
  note: "Passed 30 targeted Writer tests and 15 Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-12-30T10:39:45.858Z"
  updated_by: "EVALUATOR"
  note: "Scroll Writer matches clear of the Find and Replace dialog"
  evaluated_sha: "be4ef1e01c878a0f1e8fe9a1c2f7f0bb4932e6aa"
  blueprint_digest: "36e5a60b2c957aa427e7b042c358e67c4bf8c6f1b20fdcf93c33761a5a67a26e"
  evidence_refs:
    - ".agentplane/tasks/202612301036-TD6MF6/README.md"
    - ".agentplane/tasks/202612301036-TD6MF6/quality/20261230-103945858-recovery-context/quality-report.json"
    - ".agentplane/tasks/202612301036-TD6MF6/quality/20261230-103945858-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202612301036-TD6MF6/quality/20261230-103945858-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202612301036-TD6MF6/blueprint/resolved-snapshot.json"
    - "be4ef1e01c878a0f1e8fe9a1c2f7f0bb4932e6aa"
  findings:
    - "Passed 30 targeted Writer tests and 15 Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
commit:
  hash: "be4ef1e01c878a0f1e8fe9a1c2f7f0bb4932e6aa"
  message: "🐛 TD6MF6 code: Scroll Writer matches clear of the Find and Replace dialog"
comments:
  -
    author: "CODER"
    body: "Start: Compare pinned Writer CareChildWin and Scroll logic, reproduce obscured results, apply measured search panel bounds when revealing cursor points, test placement, focus and unchanged visible results, verify and commit."
  -
    author: "CODER"
    body: "Verified: Passed 30 targeted Writer tests and 15 Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
events:
  -
    type: "status"
    at: "2026-12-30T10:36:40.112Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Compare pinned Writer CareChildWin and Scroll logic, reproduce obscured results, apply measured search panel bounds when revealing cursor points, test placement, focus and unchanged visible results, verify and commit."
  -
    type: "verify"
    at: "2026-12-30T10:39:45.317Z"
    author: "CODER"
    state: "ok"
    note: "Passed 30 targeted Writer tests and 15 Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
  -
    type: "status"
    at: "2026-12-30T10:41:00.786Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: Passed 30 targeted Writer tests and 15 Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
doc_version: 3
doc_updated_at: "2026-12-30T10:41:00.786Z"
doc_updated_by: "CODER"
description: "Implement existing SwView::Scroll care dialog geometry on the paged Writer surface for Find and Replace; avoid unnecessary scrolling and preserve focus and search semantics."
sections:
  Summary: |-
    Keep Writer cursor and search matches clear of the Find and Replace dialog

    Implement existing SwView::Scroll care dialog geometry on the paged Writer surface for Find and Replace; avoid unnecessary scrolling and preserve focus and search semantics.
  Scope: |-
    - In scope: Implement existing SwView::Scroll care dialog geometry on the paged Writer surface for Find and Replace; avoid unnecessary scrolling and preserve focus and search semantics.
    - Out of scope: unrelated refactors not required for "Keep Writer cursor and search matches clear of the Find and Replace dialog".
  Plan: "Compare pinned Writer CareChildWin and Scroll logic, reproduce obscured results, apply measured search panel bounds when revealing cursor points, test placement, focus and unchanged visible results, verify and commit."
  Verify Steps: "Run focused Writer cursor geometry and search tests, Chrome search and viewport checks, build, scoped types, lint, formatting and diff checks. Confirm unobstructed results stay still and covered text scrolls clear."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-12-30T10:39:45.317Z — VERIFY — ok

    By: CODER

    Note: Passed 30 targeted Writer tests and 15 Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-30T10:39:44.637Z, excerpt_hash=sha256:8df5eae5aefcd4c4845ac03f632fbfec36b712e2c454921184e82c39de14ad16

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612301036-TD6MF6/blueprint/resolved-snapshot.json
    - old_digest: 36e5a60b2c957aa427e7b042c358e67c4bf8c6f1b20fdcf93c33761a5a67a26e
    - current_digest: 36e5a60b2c957aa427e7b042c358e67c4bf8c6f1b20fdcf93c33761a5a67a26e
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202612301036-TD6MF6

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202612301036-TD6MF6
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
    Compared pinned sw/source/core/view/viewsh.cxx (MakeVisible, GetCareDialog, CareChildWin) and sw/source/uibase/uiview/viewport.cxx (SwView::Scroll, CalcPt). Source comparison without desktop execution. Scoped visible dialog measurement to its own Writer view.
    Command: cp .agentplane/tmp/playwright.local.config.ts apps/office/playwright.TD6MF6.config.ts
    Command: node_modules/.bin/playwright test --config apps/office/playwright.TD6MF6.config.ts --project writer --workers=1 --timeout=90000 writer-search-toolbar.spec.ts -g "dialog coverage"
    Result: before the fix the covered result ended at 843.42px behind the panel starting at 585px. The adjacent result correctly stayed still.
    Command: cd apps/office && ../../node_modules/.bin/vite build
    Command: node_modules/.bin/playwright test --config apps/office/playwright.TD6MF6.config.ts --project writer --workers=1 --timeout=90000 writer-search-toolbar.spec.ts -g "dialog coverage"
    Command: cd apps/office && npm run test:writer -- writer-cursor-reveal.test.ts WriterSearch.test.tsx WriterSearchRegister.test.tsx --maxWorkers=1 --testTimeout=120000
    Command: node_modules/.bin/playwright test --config apps/office/playwright.TD6MF6.config.ts --project writer --workers=1 --timeout=90000 writer-search-toolbar.spec.ts writer-viewport.spec.ts -g "backward replacement|distant matches|Find|search|Replace|dialog coverage|editing and formatting on a later page|editing a clipped caret|typing and redoing"
    Command: git diff --check && node_modules/.bin/eslint apps/office/src/sw/browser/presentation/writer-cursor-reveal.ts apps/office/src/sw/browser/presentation/writer-cursor-reveal.test.ts apps/office/src/sw/browser/presentation/WriterSearch.tsx apps/office/src/sw/browser/presentation/writer-view.tsx apps/office/e2e/writer-search-toolbar.spec.ts && node_modules/.bin/prettier --check apps/office/src/sw/browser/presentation/writer-cursor-reveal.ts apps/office/src/sw/browser/presentation/writer-cursor-reveal.test.ts apps/office/src/sw/browser/presentation/WriterSearch.tsx apps/office/src/sw/browser/presentation/writer-view.tsx apps/office/e2e/writer-search-toolbar.spec.ts
    Command: node -e 'const ts=require("typescript"), path=require("path"), cf=ts.readConfigFile("apps/office/tsconfig.json",ts.sys.readFile), config=ts.parseJsonConfigFileContent(cf.config,ts.sys,path.resolve("apps/office")), names=process.argv.slice(1).map(f=>path.resolve(f)), prog=ts.createProgram([...names,"apps/office/src/test/setup.ts",...config.fileNames.filter(x=>x.endsWith(".d.ts"))],{...config.options,types:[...config.options.types,"node"],noEmit:true}); for(const n of names){const f=prog.getSourceFile(n);for(const d of [...prog.getSyntacticDiagnostics(f),...prog.getSemanticDiagnostics(f)]){console.log(n,d.code,ts.flattenDiagnosticMessageText(d.messageText," "));process.exitCode=1}}' apps/office/src/sw/browser/presentation/writer-cursor-reveal.ts apps/office/src/sw/browser/presentation/writer-cursor-reveal.test.ts apps/office/src/sw/browser/presentation/WriterSearch.tsx apps/office/src/sw/browser/presentation/writer-view.tsx apps/office/e2e/writer-search-toolbar.spec.ts
    Result: passed. Checked covered and adjacent results, larger available region, tie preference, no free space, focus restoration, backward search, Replace All and later-page editing. Removed temporary Chrome config.
id_source: "generated"
---
## Summary

Keep Writer cursor and search matches clear of the Find and Replace dialog

Implement existing SwView::Scroll care dialog geometry on the paged Writer surface for Find and Replace; avoid unnecessary scrolling and preserve focus and search semantics.

## Scope

- In scope: Implement existing SwView::Scroll care dialog geometry on the paged Writer surface for Find and Replace; avoid unnecessary scrolling and preserve focus and search semantics.
- Out of scope: unrelated refactors not required for "Keep Writer cursor and search matches clear of the Find and Replace dialog".

## Plan

Compare pinned Writer CareChildWin and Scroll logic, reproduce obscured results, apply measured search panel bounds when revealing cursor points, test placement, focus and unchanged visible results, verify and commit.

## Verify Steps

Run focused Writer cursor geometry and search tests, Chrome search and viewport checks, build, scoped types, lint, formatting and diff checks. Confirm unobstructed results stay still and covered text scrolls clear.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-12-30T10:39:45.317Z — VERIFY — ok

By: CODER

Note: Passed 30 targeted Writer tests and 15 Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-30T10:39:44.637Z, excerpt_hash=sha256:8df5eae5aefcd4c4845ac03f632fbfec36b712e2c454921184e82c39de14ad16

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612301036-TD6MF6/blueprint/resolved-snapshot.json
- old_digest: 36e5a60b2c957aa427e7b042c358e67c4bf8c6f1b20fdcf93c33761a5a67a26e
- current_digest: 36e5a60b2c957aa427e7b042c358e67c4bf8c6f1b20fdcf93c33761a5a67a26e
- route_changed: no
- safe_command: agentplane blueprint snapshot 202612301036-TD6MF6

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202612301036-TD6MF6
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

Compared pinned sw/source/core/view/viewsh.cxx (MakeVisible, GetCareDialog, CareChildWin) and sw/source/uibase/uiview/viewport.cxx (SwView::Scroll, CalcPt). Source comparison without desktop execution. Scoped visible dialog measurement to its own Writer view.
Command: cp .agentplane/tmp/playwright.local.config.ts apps/office/playwright.TD6MF6.config.ts
Command: node_modules/.bin/playwright test --config apps/office/playwright.TD6MF6.config.ts --project writer --workers=1 --timeout=90000 writer-search-toolbar.spec.ts -g "dialog coverage"
Result: before the fix the covered result ended at 843.42px behind the panel starting at 585px. The adjacent result correctly stayed still.
Command: cd apps/office && ../../node_modules/.bin/vite build
Command: node_modules/.bin/playwright test --config apps/office/playwright.TD6MF6.config.ts --project writer --workers=1 --timeout=90000 writer-search-toolbar.spec.ts -g "dialog coverage"
Command: cd apps/office && npm run test:writer -- writer-cursor-reveal.test.ts WriterSearch.test.tsx WriterSearchRegister.test.tsx --maxWorkers=1 --testTimeout=120000
Command: node_modules/.bin/playwright test --config apps/office/playwright.TD6MF6.config.ts --project writer --workers=1 --timeout=90000 writer-search-toolbar.spec.ts writer-viewport.spec.ts -g "backward replacement|distant matches|Find|search|Replace|dialog coverage|editing and formatting on a later page|editing a clipped caret|typing and redoing"
Command: git diff --check && node_modules/.bin/eslint apps/office/src/sw/browser/presentation/writer-cursor-reveal.ts apps/office/src/sw/browser/presentation/writer-cursor-reveal.test.ts apps/office/src/sw/browser/presentation/WriterSearch.tsx apps/office/src/sw/browser/presentation/writer-view.tsx apps/office/e2e/writer-search-toolbar.spec.ts && node_modules/.bin/prettier --check apps/office/src/sw/browser/presentation/writer-cursor-reveal.ts apps/office/src/sw/browser/presentation/writer-cursor-reveal.test.ts apps/office/src/sw/browser/presentation/WriterSearch.tsx apps/office/src/sw/browser/presentation/writer-view.tsx apps/office/e2e/writer-search-toolbar.spec.ts
Command: node -e 'const ts=require("typescript"), path=require("path"), cf=ts.readConfigFile("apps/office/tsconfig.json",ts.sys.readFile), config=ts.parseJsonConfigFileContent(cf.config,ts.sys,path.resolve("apps/office")), names=process.argv.slice(1).map(f=>path.resolve(f)), prog=ts.createProgram([...names,"apps/office/src/test/setup.ts",...config.fileNames.filter(x=>x.endsWith(".d.ts"))],{...config.options,types:[...config.options.types,"node"],noEmit:true}); for(const n of names){const f=prog.getSourceFile(n);for(const d of [...prog.getSyntacticDiagnostics(f),...prog.getSemanticDiagnostics(f)]){console.log(n,d.code,ts.flattenDiagnosticMessageText(d.messageText," "));process.exitCode=1}}' apps/office/src/sw/browser/presentation/writer-cursor-reveal.ts apps/office/src/sw/browser/presentation/writer-cursor-reveal.test.ts apps/office/src/sw/browser/presentation/WriterSearch.tsx apps/office/src/sw/browser/presentation/writer-view.tsx apps/office/e2e/writer-search-toolbar.spec.ts
Result: passed. Checked covered and adjacent results, larger available region, tie preference, no free space, focus restoration, backward search, Replace All and later-page editing. Removed temporary Chrome config.

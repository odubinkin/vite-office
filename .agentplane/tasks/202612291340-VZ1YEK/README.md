---
id: "202612291340-VZ1YEK"
title: "Keep Writer search and field dialogs accessible over the document"
result_summary: "Keep Writer search and field dialog actions visible while scrolling"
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
  updated_at: "2026-12-29T13:40:42.466Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-12-29T13:46:09.365Z"
  updated_by: "CODER"
  note: "Passed 43 targeted Writer tests, 11 Chrome scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-12-29T13:46:10.085Z"
  updated_by: "EVALUATOR"
  note: "Keep Writer search and field dialog actions visible while scrolling"
  evaluated_sha: "42b5423a49e80296f029d7b2fc6c46c8441c8ca1"
  blueprint_digest: "15deb7caa58c017333f69ab08edcd2873e76383238e036a369eb074a0ae0d0c5"
  evidence_refs:
    - ".agentplane/tasks/202612291340-VZ1YEK/README.md"
    - ".agentplane/tasks/202612291340-VZ1YEK/quality/20261229-134610085-recovery-context/quality-report.json"
    - ".agentplane/tasks/202612291340-VZ1YEK/quality/20261229-134610085-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202612291340-VZ1YEK/quality/20261229-134610085-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202612291340-VZ1YEK/blueprint/resolved-snapshot.json"
    - "42b5423a49e80296f029d7b2fc6c46c8441c8ca1"
  findings:
    - "Passed 43 targeted Writer tests, 11 Chrome scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check."
commit:
  hash: "42b5423a49e80296f029d7b2fc6c46c8441c8ca1"
  message: "🐛 VZ1YEK code: Keep Writer search and field dialog actions visible while scrolling"
comments:
  -
    author: "CODER"
    body: "Start: Reproduce and correct Writer search and field panel clipping or stacking."
  -
    author: "CODER"
    body: "Verified: Passed 43 targeted Writer tests, 11 Chrome scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check."
events:
  -
    type: "status"
    at: "2026-12-29T13:40:42.846Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Reproduce and correct Writer search and field panel clipping or stacking."
  -
    type: "verify"
    at: "2026-12-29T13:46:09.365Z"
    author: "CODER"
    state: "ok"
    note: "Passed 43 targeted Writer tests, 11 Chrome scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check."
  -
    type: "status"
    at: "2026-12-29T13:47:26.664Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: Passed 43 targeted Writer tests, 11 Chrome scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check."
doc_version: 3
doc_updated_at: "2026-12-29T13:47:26.664Z"
doc_updated_by: "CODER"
description: "Audit existing Writer Find and Replace and Fields panels, correct clipping and stacking, verify commands and focus with targeted tests."
sections:
  Summary: |-
    Keep Writer search and field dialogs accessible over the document

    Audit existing Writer Find and Replace and Fields panels, correct clipping and stacking, verify commands and focus with targeted tests.
  Scope: |-
    - In scope: Audit existing Writer Find and Replace and Fields panels, correct clipping and stacking, verify commands and focus with targeted tests.
    - Out of scope: unrelated refactors not required for "Keep Writer search and field dialogs accessible over the document".
  Plan: "Compare Writer search and fields to shared dialog behavior, reproduce discrepancies in targeted tests, fix existing dialog control access and focus, run targeted checks and close."
  Verify Steps: |-
    1. Compare search and fields layout with shared Writer dialogs.
    2. Run targeted Writer component and browser tests for modeless dialog control access and focus.
    3. Check changed code with ESLint, Prettier and git diff --check.
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-12-29T13:46:09.365Z — VERIFY — ok

    By: CODER

    Note: Passed 43 targeted Writer tests, 11 Chrome scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-29T13:46:08.621Z, excerpt_hash=sha256:d33259b26138d31c0b9c69bd397bec520fe1d4924fff93fa2cfd16360458017b

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612291340-VZ1YEK/blueprint/resolved-snapshot.json
    - old_digest: 15deb7caa58c017333f69ab08edcd2873e76383238e036a369eb074a0ae0d0c5
    - current_digest: 15deb7caa58c017333f69ab08edcd2873e76383238e036a369eb074a0ae0d0c5
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202612291340-VZ1YEK

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202612291340-VZ1YEK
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
    Command: cd apps/office && npm run test:writer -- WriterSearch.test WriterSearchModal WriterSearchFormatting WriterFieldDialog WriterDocInfoPage WriterCrossReferencesPage --maxWorkers=1 --testTimeout=120000
    Command: node_modules/.bin/playwright test --config apps/office/playwright.VZ1YEK.config.ts --workers=1 --project=writer writer-modeless-layout.spec.ts writer-search-toolbar.spec.ts writer-search.spec.ts -g "compact screens|compact search|compact field|Find toolbar|distant|Find and Replace restores|paragraph hyphenation|keeps emphasis" --timeout=120000
    Command: git diff --check && node_modules/.bin/eslint apps/office/e2e/writer-modeless-layout.spec.ts apps/office/src/sw/browser/presentation/WriterCrossReferencesPage.tsx apps/office/src/sw/browser/presentation/WriterDocInfoPage.tsx apps/office/src/sw/browser/presentation/WriterFieldsDialog.tsx apps/office/src/sw/browser/presentation/WriterJapaneseSearchDialog.tsx apps/office/src/sw/browser/presentation/WriterSearch.tsx apps/office/src/sw/browser/presentation/WriterSearchAttributesDialog.tsx apps/office/src/sw/browser/presentation/WriterSearchFormatDialog.tsx apps/office/src/sw/browser/presentation/WriterSearchModal.tsx apps/office/src/sw/browser/presentation/WriterSimilaritySearchDialog.tsx --max-warnings 0 && node_modules/.bin/prettier --check apps/office/e2e/writer-modeless-layout.spec.ts apps/office/src/sw/browser/presentation/WriterCrossReferencesPage.tsx apps/office/src/sw/browser/presentation/WriterDocInfoPage.tsx apps/office/src/sw/browser/presentation/WriterFieldsDialog.tsx apps/office/src/sw/browser/presentation/WriterJapaneseSearchDialog.tsx apps/office/src/sw/browser/presentation/WriterSearch.tsx apps/office/src/sw/browser/presentation/WriterSearchAttributesDialog.tsx apps/office/src/sw/browser/presentation/WriterSearchFormatDialog.tsx apps/office/src/sw/browser/presentation/WriterSearchModal.tsx apps/office/src/sw/browser/presentation/WriterSimilaritySearchDialog.tsx
    Command: node -e 'const ts=require("typescript"), path=require("path"), cf=ts.readConfigFile("apps/office/tsconfig.json",ts.sys.readFile), config=ts.parseJsonConfigFileContent(cf.config,ts.sys,path.resolve("apps/office")), names=process.argv.slice(1).map(f=>path.resolve(f)), prog=ts.createProgram([...names,"apps/office/src/test/setup.ts",...config.fileNames.filter(x=>x.endsWith(".d.ts"))],{...config.options,types:[...config.options.types,"node"],noEmit:true}); for(const n of names){const f=prog.getSourceFile(n);for(const d of [...prog.getSyntacticDiagnostics(f),...prog.getSemanticDiagnostics(f)]){console.log(n,d.code,ts.flattenDiagnosticMessageText(d.messageText," "));process.exitCode=1}}' apps/office/e2e/writer-modeless-layout.spec.ts apps/office/src/sw/browser/presentation/WriterCrossReferencesPage.tsx apps/office/src/sw/browser/presentation/WriterDocInfoPage.tsx apps/office/src/sw/browser/presentation/WriterFieldsDialog.tsx apps/office/src/sw/browser/presentation/WriterJapaneseSearchDialog.tsx apps/office/src/sw/browser/presentation/WriterSearch.tsx apps/office/src/sw/browser/presentation/WriterSearchAttributesDialog.tsx apps/office/src/sw/browser/presentation/WriterSearchFormatDialog.tsx apps/office/src/sw/browser/presentation/WriterSearchModal.tsx apps/office/src/sw/browser/presentation/WriterSimilaritySearchDialog.tsx
    Result: pass
    Evidence: Before the changes the Find and Replace Close, Fields Insert and nested Attributes OK buttons each had zero viewport intersection at 640 by 360. Shared opaque panels and separate scrolling regions preserve actions at 640 by 360, 320 by 600 and 1280 by 800. Tested four field tabs, preserved list entries, field insertion, nested attributes and formatting, focus restoration, replacement, undo and distant matches in Chrome. Similarity and Japanese settings use the same modal footer and were covered by component tests. The temporary Playwright configuration copied from .agentplane/tmp/playwright.local.config.ts used installed Chrome and was removed.
    Scope: Existing Writer search dialogs, field pages and regression tests. No new commands.
id_source: "generated"
---
## Summary

Keep Writer search and field dialogs accessible over the document

Audit existing Writer Find and Replace and Fields panels, correct clipping and stacking, verify commands and focus with targeted tests.

## Scope

- In scope: Audit existing Writer Find and Replace and Fields panels, correct clipping and stacking, verify commands and focus with targeted tests.
- Out of scope: unrelated refactors not required for "Keep Writer search and field dialogs accessible over the document".

## Plan

Compare Writer search and fields to shared dialog behavior, reproduce discrepancies in targeted tests, fix existing dialog control access and focus, run targeted checks and close.

## Verify Steps

1. Compare search and fields layout with shared Writer dialogs.
2. Run targeted Writer component and browser tests for modeless dialog control access and focus.
3. Check changed code with ESLint, Prettier and git diff --check.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-12-29T13:46:09.365Z — VERIFY — ok

By: CODER

Note: Passed 43 targeted Writer tests, 11 Chrome scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-29T13:46:08.621Z, excerpt_hash=sha256:d33259b26138d31c0b9c69bd397bec520fe1d4924fff93fa2cfd16360458017b

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612291340-VZ1YEK/blueprint/resolved-snapshot.json
- old_digest: 15deb7caa58c017333f69ab08edcd2873e76383238e036a369eb074a0ae0d0c5
- current_digest: 15deb7caa58c017333f69ab08edcd2873e76383238e036a369eb074a0ae0d0c5
- route_changed: no
- safe_command: agentplane blueprint snapshot 202612291340-VZ1YEK

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202612291340-VZ1YEK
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
Command: cd apps/office && npm run test:writer -- WriterSearch.test WriterSearchModal WriterSearchFormatting WriterFieldDialog WriterDocInfoPage WriterCrossReferencesPage --maxWorkers=1 --testTimeout=120000
Command: node_modules/.bin/playwright test --config apps/office/playwright.VZ1YEK.config.ts --workers=1 --project=writer writer-modeless-layout.spec.ts writer-search-toolbar.spec.ts writer-search.spec.ts -g "compact screens|compact search|compact field|Find toolbar|distant|Find and Replace restores|paragraph hyphenation|keeps emphasis" --timeout=120000
Command: git diff --check && node_modules/.bin/eslint apps/office/e2e/writer-modeless-layout.spec.ts apps/office/src/sw/browser/presentation/WriterCrossReferencesPage.tsx apps/office/src/sw/browser/presentation/WriterDocInfoPage.tsx apps/office/src/sw/browser/presentation/WriterFieldsDialog.tsx apps/office/src/sw/browser/presentation/WriterJapaneseSearchDialog.tsx apps/office/src/sw/browser/presentation/WriterSearch.tsx apps/office/src/sw/browser/presentation/WriterSearchAttributesDialog.tsx apps/office/src/sw/browser/presentation/WriterSearchFormatDialog.tsx apps/office/src/sw/browser/presentation/WriterSearchModal.tsx apps/office/src/sw/browser/presentation/WriterSimilaritySearchDialog.tsx --max-warnings 0 && node_modules/.bin/prettier --check apps/office/e2e/writer-modeless-layout.spec.ts apps/office/src/sw/browser/presentation/WriterCrossReferencesPage.tsx apps/office/src/sw/browser/presentation/WriterDocInfoPage.tsx apps/office/src/sw/browser/presentation/WriterFieldsDialog.tsx apps/office/src/sw/browser/presentation/WriterJapaneseSearchDialog.tsx apps/office/src/sw/browser/presentation/WriterSearch.tsx apps/office/src/sw/browser/presentation/WriterSearchAttributesDialog.tsx apps/office/src/sw/browser/presentation/WriterSearchFormatDialog.tsx apps/office/src/sw/browser/presentation/WriterSearchModal.tsx apps/office/src/sw/browser/presentation/WriterSimilaritySearchDialog.tsx
Command: node -e 'const ts=require("typescript"), path=require("path"), cf=ts.readConfigFile("apps/office/tsconfig.json",ts.sys.readFile), config=ts.parseJsonConfigFileContent(cf.config,ts.sys,path.resolve("apps/office")), names=process.argv.slice(1).map(f=>path.resolve(f)), prog=ts.createProgram([...names,"apps/office/src/test/setup.ts",...config.fileNames.filter(x=>x.endsWith(".d.ts"))],{...config.options,types:[...config.options.types,"node"],noEmit:true}); for(const n of names){const f=prog.getSourceFile(n);for(const d of [...prog.getSyntacticDiagnostics(f),...prog.getSemanticDiagnostics(f)]){console.log(n,d.code,ts.flattenDiagnosticMessageText(d.messageText," "));process.exitCode=1}}' apps/office/e2e/writer-modeless-layout.spec.ts apps/office/src/sw/browser/presentation/WriterCrossReferencesPage.tsx apps/office/src/sw/browser/presentation/WriterDocInfoPage.tsx apps/office/src/sw/browser/presentation/WriterFieldsDialog.tsx apps/office/src/sw/browser/presentation/WriterJapaneseSearchDialog.tsx apps/office/src/sw/browser/presentation/WriterSearch.tsx apps/office/src/sw/browser/presentation/WriterSearchAttributesDialog.tsx apps/office/src/sw/browser/presentation/WriterSearchFormatDialog.tsx apps/office/src/sw/browser/presentation/WriterSearchModal.tsx apps/office/src/sw/browser/presentation/WriterSimilaritySearchDialog.tsx
Result: pass
Evidence: Before the changes the Find and Replace Close, Fields Insert and nested Attributes OK buttons each had zero viewport intersection at 640 by 360. Shared opaque panels and separate scrolling regions preserve actions at 640 by 360, 320 by 600 and 1280 by 800. Tested four field tabs, preserved list entries, field insertion, nested attributes and formatting, focus restoration, replacement, undo and distant matches in Chrome. Similarity and Japanese settings use the same modal footer and were covered by component tests. The temporary Playwright configuration copied from .agentplane/tmp/playwright.local.config.ts used installed Chrome and was removed.
Scope: Existing Writer search dialogs, field pages and regression tests. No new commands.

---
id: "202612291856-VN0ABW"
title: "Align shared Numbers format code action buttons with CUI"
result_summary: "Use pinned Colibre icons for number format actions and restore comment focus"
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
  updated_at: "2026-12-29T18:57:01.915Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-12-29T18:59:16.424Z"
  updated_by: "CODER"
  note: "Passed 22 targeted tests, 5 Chrome scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-12-29T18:59:16.939Z"
  updated_by: "EVALUATOR"
  note: "Use pinned Colibre icons for number format actions and restore comment focus"
  evaluated_sha: "d6b9185af15632b53076817fa8be2330eeaf93de"
  blueprint_digest: "909fdcb1ad78248b437ba7d01f9fe06d811799294ca3b4a0aac0c8ae6b9202a8"
  evidence_refs:
    - ".agentplane/tasks/202612291856-VN0ABW/README.md"
    - ".agentplane/tasks/202612291856-VN0ABW/quality/20261229-185916939-recovery-context/quality-report.json"
    - ".agentplane/tasks/202612291856-VN0ABW/quality/20261229-185916939-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202612291856-VN0ABW/quality/20261229-185916939-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202612291856-VN0ABW/blueprint/resolved-snapshot.json"
    - "d6b9185af15632b53076817fa8be2330eeaf93de"
  findings:
    - "Passed 22 targeted tests, 5 Chrome scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check."
commit:
  hash: "d6b9185af15632b53076817fa8be2330eeaf93de"
  message: "🐛 VN0ABW code: Use pinned Colibre icons for number format actions and restore comment focus"
comments:
  -
    author: "CODER"
    body: "Start: Use existing pinned glyphs for the shared format code buttons, restore comment toggle focus and check disabled states, compact layout and format edits in both hosts."
  -
    author: "CODER"
    body: "Verified: Passed 22 targeted tests, 5 Chrome scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check."
events:
  -
    type: "status"
    at: "2026-12-29T18:57:02.270Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Use existing pinned glyphs for the shared format code buttons, restore comment toggle focus and check disabled states, compact layout and format edits in both hosts."
  -
    type: "verify"
    at: "2026-12-29T18:59:16.424Z"
    author: "CODER"
    state: "ok"
    note: "Passed 22 targeted tests, 5 Chrome scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check."
  -
    type: "status"
    at: "2026-12-29T19:00:22.655Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: Passed 22 targeted tests, 5 Chrome scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check."
doc_version: 3
doc_updated_at: "2026-12-29T19:00:22.655Z"
doc_updated_by: "CODER"
description: "Compare Add, Edit Comment and Remove in Writer and Calc with pinned CUI resources. Correct icon presentation and interaction mismatches in the connected actions and verify compact use."
sections:
  Summary: |-
    Align shared Numbers format code action buttons with CUI

    Compare Add, Edit Comment and Remove in Writer and Calc with pinned CUI resources. Correct icon presentation and interaction mismatches in the connected actions and verify compact use.
  Scope: |-
    - In scope: Compare Add, Edit Comment and Remove in Writer and Calc with pinned CUI resources. Correct icon presentation and interaction mismatches in the connected actions and verify compact use.
    - Out of scope: unrelated refactors not required for "Align shared Numbers format code action buttons with CUI".
  Plan: "Use existing pinned glyphs for the shared format code buttons, restore comment toggle focus and check disabled states, compact layout and format edits in both hosts."
  Verify Steps: "Compare pinned numberingformatpage.ui and Colibre links with existing image files. Verify Add, Edit Comment and Remove behavior, accessible labels and decoded image geometry in targeted Calc and Writer tests and Chrome. Run scoped TypeScript, ESLint, Prettier and git diff --check."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-12-29T18:59:16.424Z — VERIFY — ok

    By: CODER

    Note: Passed 22 targeted tests, 5 Chrome scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-29T18:59:15.786Z, excerpt_hash=sha256:e03352be7fd93aef1bccec449971c0b809c3193e50976e422c42d9b9e16c70d7

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612291856-VN0ABW/blueprint/resolved-snapshot.json
    - old_digest: 909fdcb1ad78248b437ba7d01f9fe06d811799294ca3b4a0aac0c8ae6b9202a8
    - current_digest: 909fdcb1ad78248b437ba7d01f9fe06d811799294ca3b4a0aac0c8ae6b9202a8
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202612291856-VN0ABW

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202612291856-VN0ABW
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
    Command: cd apps/office && npm run test:shared -- numfmtsh.test.ts --maxWorkers=1 && npm run test:calc -- calc-format-cells.test.tsx -t "Numbers|spell-out|scientific|native Add|number format syntax|mixed untouched|rolls back a newly added format" --maxWorkers=1 --testTimeout=120000 && npm run test:writer -- WriterTableNumberFormatDialog.test.tsx WriterDocInfoPage.test.tsx --maxWorkers=1 --testTimeout=120000
    Command: node_modules/.bin/playwright test --config apps/office/playwright.VN0ABW.config.ts --workers=1 writer-native-table-tab.spec.ts calc/cell-text-fit.spec.ts --timeout=35000 -g "number format gallery|number format syntax|number format actions|red negative number"
    Command: git diff --check && node_modules/.bin/eslint apps/office/e2e/shared/number-format.ts apps/office/e2e/writer-native-table-tab.spec.ts apps/office/src/cui/browser/tabpages/NumberFormatTabPage.tsx --max-warnings 0 && node_modules/.bin/prettier --check apps/office/e2e/shared/number-format.ts apps/office/e2e/writer-native-table-tab.spec.ts apps/office/src/cui/browser/tabpages/NumberFormatTabPage.tsx
    Command: node -e 'const ts=require("typescript"), path=require("path"), cf=ts.readConfigFile("apps/office/tsconfig.json",ts.sys.readFile), config=ts.parseJsonConfigFileContent(cf.config,ts.sys,path.resolve("apps/office")), names=process.argv.slice(1).map(f=>path.resolve(f)), prog=ts.createProgram([...names,"apps/office/src/test/setup.ts",...config.fileNames.filter(x=>x.endsWith(".d.ts"))],{...config.options,types:[...config.options.types,"node"],noEmit:true}); for(const n of names){const f=prog.getSourceFile(n);for(const d of [...prog.getSyntacticDiagnostics(f),...prog.getSemanticDiagnostics(f)]){console.log(n,d.code,ts.flattenDiagnosticMessageText(d.messageText," "));process.exitCode=1}}' apps/office/e2e/shared/number-format.ts apps/office/e2e/writer-native-table-tab.spec.ts apps/office/src/cui/browser/tabpages/NumberFormatTabPage.tsx
    Result: pass
    Evidence: Compared pinned numberingformatpage.ui image slots, colibre/links.txt mappings and numfmt.cxx Click_Impl and LostFocusHdl_Impl. Chrome verified decoded 16px images, a single action row, titles and accessible names with enlarged text in Writer and Calc and comment toggle focus and entry lifecycle in Writer.
    Scope: Existing number format controls only. Temporary Chrome config copied from .agentplane/tmp/playwright.local.config.ts and removed.
id_source: "generated"
---
## Summary

Align shared Numbers format code action buttons with CUI

Compare Add, Edit Comment and Remove in Writer and Calc with pinned CUI resources. Correct icon presentation and interaction mismatches in the connected actions and verify compact use.

## Scope

- In scope: Compare Add, Edit Comment and Remove in Writer and Calc with pinned CUI resources. Correct icon presentation and interaction mismatches in the connected actions and verify compact use.
- Out of scope: unrelated refactors not required for "Align shared Numbers format code action buttons with CUI".

## Plan

Use existing pinned glyphs for the shared format code buttons, restore comment toggle focus and check disabled states, compact layout and format edits in both hosts.

## Verify Steps

Compare pinned numberingformatpage.ui and Colibre links with existing image files. Verify Add, Edit Comment and Remove behavior, accessible labels and decoded image geometry in targeted Calc and Writer tests and Chrome. Run scoped TypeScript, ESLint, Prettier and git diff --check.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-12-29T18:59:16.424Z — VERIFY — ok

By: CODER

Note: Passed 22 targeted tests, 5 Chrome scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-29T18:59:15.786Z, excerpt_hash=sha256:e03352be7fd93aef1bccec449971c0b809c3193e50976e422c42d9b9e16c70d7

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612291856-VN0ABW/blueprint/resolved-snapshot.json
- old_digest: 909fdcb1ad78248b437ba7d01f9fe06d811799294ca3b4a0aac0c8ae6b9202a8
- current_digest: 909fdcb1ad78248b437ba7d01f9fe06d811799294ca3b4a0aac0c8ae6b9202a8
- route_changed: no
- safe_command: agentplane blueprint snapshot 202612291856-VN0ABW

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202612291856-VN0ABW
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
Command: cd apps/office && npm run test:shared -- numfmtsh.test.ts --maxWorkers=1 && npm run test:calc -- calc-format-cells.test.tsx -t "Numbers|spell-out|scientific|native Add|number format syntax|mixed untouched|rolls back a newly added format" --maxWorkers=1 --testTimeout=120000 && npm run test:writer -- WriterTableNumberFormatDialog.test.tsx WriterDocInfoPage.test.tsx --maxWorkers=1 --testTimeout=120000
Command: node_modules/.bin/playwright test --config apps/office/playwright.VN0ABW.config.ts --workers=1 writer-native-table-tab.spec.ts calc/cell-text-fit.spec.ts --timeout=35000 -g "number format gallery|number format syntax|number format actions|red negative number"
Command: git diff --check && node_modules/.bin/eslint apps/office/e2e/shared/number-format.ts apps/office/e2e/writer-native-table-tab.spec.ts apps/office/src/cui/browser/tabpages/NumberFormatTabPage.tsx --max-warnings 0 && node_modules/.bin/prettier --check apps/office/e2e/shared/number-format.ts apps/office/e2e/writer-native-table-tab.spec.ts apps/office/src/cui/browser/tabpages/NumberFormatTabPage.tsx
Command: node -e 'const ts=require("typescript"), path=require("path"), cf=ts.readConfigFile("apps/office/tsconfig.json",ts.sys.readFile), config=ts.parseJsonConfigFileContent(cf.config,ts.sys,path.resolve("apps/office")), names=process.argv.slice(1).map(f=>path.resolve(f)), prog=ts.createProgram([...names,"apps/office/src/test/setup.ts",...config.fileNames.filter(x=>x.endsWith(".d.ts"))],{...config.options,types:[...config.options.types,"node"],noEmit:true}); for(const n of names){const f=prog.getSourceFile(n);for(const d of [...prog.getSyntacticDiagnostics(f),...prog.getSemanticDiagnostics(f)]){console.log(n,d.code,ts.flattenDiagnosticMessageText(d.messageText," "));process.exitCode=1}}' apps/office/e2e/shared/number-format.ts apps/office/e2e/writer-native-table-tab.spec.ts apps/office/src/cui/browser/tabpages/NumberFormatTabPage.tsx
Result: pass
Evidence: Compared pinned numberingformatpage.ui image slots, colibre/links.txt mappings and numfmt.cxx Click_Impl and LostFocusHdl_Impl. Chrome verified decoded 16px images, a single action row, titles and accessible names with enlarged text in Writer and Calc and comment toggle focus and entry lifecycle in Writer.
Scope: Existing number format controls only. Temporary Chrome config copied from .agentplane/tmp/playwright.local.config.ts and removed.

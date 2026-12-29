---
id: "202612291721-QHDQE1"
title: "Audit connected office toolbar icons and labels"
result_summary: "Use native images for Calc reference controls and office filter buttons"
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
  updated_at: "2026-12-29T17:21:54.858Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-12-29T17:25:51.181Z"
  updated_by: "CODER"
  note: "Passed 11 Calc and 9 Writer unit tests, 13 Chrome scenarios, four SVG comparisons, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-12-29T17:25:51.702Z"
  updated_by: "EVALUATOR"
  note: "Use native images for Calc reference controls and office filter buttons"
  evaluated_sha: "c20b32229186c465d9b5aad36f513c7f98a0852f"
  blueprint_digest: "608be0b1102fb411bb81bddb566d268c9612da85780646e705769fbff88d0ee6"
  evidence_refs:
    - ".agentplane/tasks/202612291721-QHDQE1/README.md"
    - ".agentplane/tasks/202612291721-QHDQE1/quality/20261229-172551702-recovery-context/quality-report.json"
    - ".agentplane/tasks/202612291721-QHDQE1/quality/20261229-172551702-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202612291721-QHDQE1/quality/20261229-172551702-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202612291721-QHDQE1/blueprint/resolved-snapshot.json"
    - "c20b32229186c465d9b5aad36f513c7f98a0852f"
  findings:
    - "Passed 11 Calc and 9 Writer unit tests, 13 Chrome scenarios, four SVG comparisons, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check."
commit:
  hash: "c20b32229186c465d9b5aad36f513c7f98a0852f"
  message: "🐛 QHDQE1 code: Use native images for Calc reference controls and office filter buttons"
comments:
  -
    author: "CODER"
    body: "Start: Reproduce and correct office toolbar icon mismatches."
  -
    author: "CODER"
    body: "Verified: Passed 11 Calc and 9 Writer unit tests, 13 Chrome scenarios, four SVG comparisons, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check."
events:
  -
    type: "status"
    at: "2026-12-29T17:21:55.222Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Reproduce and correct office toolbar icon mismatches."
  -
    type: "verify"
    at: "2026-12-29T17:25:51.181Z"
    author: "CODER"
    state: "ok"
    note: "Passed 11 Calc and 9 Writer unit tests, 13 Chrome scenarios, four SVG comparisons, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check."
  -
    type: "status"
    at: "2026-12-29T17:26:58.184Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: Passed 11 Calc and 9 Writer unit tests, 13 Chrome scenarios, four SVG comparisons, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check."
doc_version: 3
doc_updated_at: "2026-12-29T17:26:58.185Z"
doc_updated_by: "CODER"
description: "Inspect Calc and Writer toolbars for text substitutions or mismatched icons, align with upstream resources while preserving accessible labels and verify rendered controls."
sections:
  Summary: |-
    Audit connected office toolbar icons and labels

    Inspect Calc and Writer toolbars for text substitutions or mismatched icons, align with upstream resources while preserving accessible labels and verify rendered controls.
  Scope: |-
    - In scope: Inspect Calc and Writer toolbars for text substitutions or mismatched icons, align with upstream resources while preserving accessible labels and verify rendered controls.
    - Out of scope: unrelated refactors not required for "Audit connected office toolbar icons and labels".
  Plan: "Inspect Calc and Writer toolbar icons and accessible names, correct demonstrated mismatches with existing resources and verify in focused tests."
  Verify Steps: |-
    1. Compare connected toolbar buttons with pinned upstream icons.
    2. Run targeted toolbar checks and browser tests for affected controls.
    3. Check changed code with ESLint, Prettier and git diff --check.
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-12-29T17:25:51.181Z — VERIFY — ok

    By: CODER

    Note: Passed 11 Calc and 9 Writer unit tests, 13 Chrome scenarios, four SVG comparisons, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-29T17:25:50.492Z, excerpt_hash=sha256:2804d42e632b99508207228d7b86b17bc2ff23e33c409155d92491eb83ae9a89

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612291721-QHDQE1/blueprint/resolved-snapshot.json
    - old_digest: 608be0b1102fb411bb81bddb566d268c9612da85780646e705769fbff88d0ee6
    - current_digest: 608be0b1102fb411bb81bddb566d268c9612da85780646e705769fbff88d0ee6
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202612291721-QHDQE1

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202612291721-QHDQE1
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
    Command: cd apps/office && npm run test:calc -- calc-query-copy calc-advanced-filter calc-standard-toolbar calc-formatting-toolbar --maxWorkers=1 --testTimeout=120000
    Command: cd apps/office && npm run test:writer -- WriterCommandToolbar.test WriterFormulaToolbar.test writer-paragraph-toolbar writer-redline-filter --maxWorkers=1 --testTimeout=120000
    Command: node_modules/.bin/playwright test --config apps/office/playwright.QHDQE1.config.ts --workers=1 --project=calc dialog-surfaces.spec.ts --timeout=60000 -g "range picker keeps the worksheet|keeps Standard Filter|keeps Advanced Filter|function wizard replaces|print range picker|Goal Seek distinguishes"
    Command: node_modules/.bin/playwright test --config apps/office/playwright.QHDQE1.config.ts --workers=1 --project=writer writer-modeless-layout.spec.ts -g "Manage Changes"
    Command: node_modules/.bin/playwright test --config apps/office/playwright.QHDQE1.config.ts --workers=1 --project=shared toolbar-navigation.spec.ts -g "clipped commands|combo command images"
    Command: node_modules/.bin/playwright test --config apps/office/playwright.QHDQE1.config.ts --workers=1 --project=shared toolbar-navigation.spec.ts -g "toolbar cycles"
    Command: for icon in cmd/sc_delete.svg cmd/sc_timefield.svg formula/res/refinp1.svg formula/res/refinp2.svg; do cmp apps/office/src/icon-themes/colibre_svg/$icon vendor/libreoffice-reference/icon-themes/colibre_svg/$icon; done
    Command: git diff --check && node_modules/.bin/eslint apps/office/e2e/calc/dialog-surfaces.spec.ts apps/office/e2e/writer-modeless-layout.spec.ts apps/office/src/sc/browser/presentation/ScReferenceRow.tsx apps/office/src/sc/browser/presentation/dbgui/ScFilterDestination.tsx apps/office/src/sc/browser/presentation/dbgui/ScFilterDlg.tsx apps/office/src/sc/browser/presentation/dbgui/ScSpecialFilterDlg.tsx apps/office/src/sc/browser/presentation/formdlg/ScFormulaDialog.tsx apps/office/src/sw/browser/presentation/WriterRedlineFilter.tsx --max-warnings 0 && node_modules/.bin/prettier --check apps/office/e2e/calc/dialog-surfaces.spec.ts apps/office/e2e/writer-modeless-layout.spec.ts apps/office/src/sc/browser/presentation/ScReferenceRow.tsx apps/office/src/sc/browser/presentation/dbgui/ScFilterDestination.tsx apps/office/src/sc/browser/presentation/dbgui/ScFilterDlg.tsx apps/office/src/sc/browser/presentation/dbgui/ScSpecialFilterDlg.tsx apps/office/src/sc/browser/presentation/formdlg/ScFormulaDialog.tsx apps/office/src/sw/browser/presentation/WriterRedlineFilter.tsx
    Command: node -e 'const ts=require("typescript"), path=require("path"), cf=ts.readConfigFile("apps/office/tsconfig.json",ts.sys.readFile), config=ts.parseJsonConfigFileContent(cf.config,ts.sys,path.resolve("apps/office")), names=process.argv.slice(1).map(f=>path.resolve(f)), prog=ts.createProgram([...names,"apps/office/src/test/setup.ts",...config.fileNames.filter(x=>x.endsWith(".d.ts"))],{...config.options,types:[...config.options.types,"node"],noEmit:true}); for(const n of names){const f=prog.getSourceFile(n);for(const d of [...prog.getSyntacticDiagnostics(f),...prog.getSemanticDiagnostics(f)]){console.log(n,d.code,ts.flattenDiagnosticMessageText(d.messageText," "));process.exitCode=1}}' apps/office/e2e/calc/dialog-surfaces.spec.ts apps/office/e2e/writer-modeless-layout.spec.ts apps/office/src/sc/browser/presentation/ScReferenceRow.tsx apps/office/src/sc/browser/presentation/dbgui/ScFilterDestination.tsx apps/office/src/sc/browser/presentation/dbgui/ScFilterDlg.tsx apps/office/src/sc/browser/presentation/dbgui/ScSpecialFilterDlg.tsx apps/office/src/sc/browser/presentation/formdlg/ScFormulaDialog.tsx apps/office/src/sw/browser/presentation/WriterRedlineFilter.tsx
    Result: pass
    Evidence: Pinned standardfilterdialog.ui, redlinefilterpage.ui and formula RefButton::SetStartImage and SetEndImage map to the four verified Colibre images. Checked decoded button images and labels, picker transitions, compact controls and the main and overflow toolbars in both suites. Temporary Chrome config copied from .agentplane/tmp/playwright.local.config.ts and removed.
    Scope: Existing Calc range picker and filter buttons, Writer filter time controls and browser coverage. No new commands.
id_source: "generated"
---
## Summary

Audit connected office toolbar icons and labels

Inspect Calc and Writer toolbars for text substitutions or mismatched icons, align with upstream resources while preserving accessible labels and verify rendered controls.

## Scope

- In scope: Inspect Calc and Writer toolbars for text substitutions or mismatched icons, align with upstream resources while preserving accessible labels and verify rendered controls.
- Out of scope: unrelated refactors not required for "Audit connected office toolbar icons and labels".

## Plan

Inspect Calc and Writer toolbar icons and accessible names, correct demonstrated mismatches with existing resources and verify in focused tests.

## Verify Steps

1. Compare connected toolbar buttons with pinned upstream icons.
2. Run targeted toolbar checks and browser tests for affected controls.
3. Check changed code with ESLint, Prettier and git diff --check.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-12-29T17:25:51.181Z — VERIFY — ok

By: CODER

Note: Passed 11 Calc and 9 Writer unit tests, 13 Chrome scenarios, four SVG comparisons, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-29T17:25:50.492Z, excerpt_hash=sha256:2804d42e632b99508207228d7b86b17bc2ff23e33c409155d92491eb83ae9a89

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612291721-QHDQE1/blueprint/resolved-snapshot.json
- old_digest: 608be0b1102fb411bb81bddb566d268c9612da85780646e705769fbff88d0ee6
- current_digest: 608be0b1102fb411bb81bddb566d268c9612da85780646e705769fbff88d0ee6
- route_changed: no
- safe_command: agentplane blueprint snapshot 202612291721-QHDQE1

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202612291721-QHDQE1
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
Command: cd apps/office && npm run test:calc -- calc-query-copy calc-advanced-filter calc-standard-toolbar calc-formatting-toolbar --maxWorkers=1 --testTimeout=120000
Command: cd apps/office && npm run test:writer -- WriterCommandToolbar.test WriterFormulaToolbar.test writer-paragraph-toolbar writer-redline-filter --maxWorkers=1 --testTimeout=120000
Command: node_modules/.bin/playwright test --config apps/office/playwright.QHDQE1.config.ts --workers=1 --project=calc dialog-surfaces.spec.ts --timeout=60000 -g "range picker keeps the worksheet|keeps Standard Filter|keeps Advanced Filter|function wizard replaces|print range picker|Goal Seek distinguishes"
Command: node_modules/.bin/playwright test --config apps/office/playwright.QHDQE1.config.ts --workers=1 --project=writer writer-modeless-layout.spec.ts -g "Manage Changes"
Command: node_modules/.bin/playwright test --config apps/office/playwright.QHDQE1.config.ts --workers=1 --project=shared toolbar-navigation.spec.ts -g "clipped commands|combo command images"
Command: node_modules/.bin/playwright test --config apps/office/playwright.QHDQE1.config.ts --workers=1 --project=shared toolbar-navigation.spec.ts -g "toolbar cycles"
Command: for icon in cmd/sc_delete.svg cmd/sc_timefield.svg formula/res/refinp1.svg formula/res/refinp2.svg; do cmp apps/office/src/icon-themes/colibre_svg/$icon vendor/libreoffice-reference/icon-themes/colibre_svg/$icon; done
Command: git diff --check && node_modules/.bin/eslint apps/office/e2e/calc/dialog-surfaces.spec.ts apps/office/e2e/writer-modeless-layout.spec.ts apps/office/src/sc/browser/presentation/ScReferenceRow.tsx apps/office/src/sc/browser/presentation/dbgui/ScFilterDestination.tsx apps/office/src/sc/browser/presentation/dbgui/ScFilterDlg.tsx apps/office/src/sc/browser/presentation/dbgui/ScSpecialFilterDlg.tsx apps/office/src/sc/browser/presentation/formdlg/ScFormulaDialog.tsx apps/office/src/sw/browser/presentation/WriterRedlineFilter.tsx --max-warnings 0 && node_modules/.bin/prettier --check apps/office/e2e/calc/dialog-surfaces.spec.ts apps/office/e2e/writer-modeless-layout.spec.ts apps/office/src/sc/browser/presentation/ScReferenceRow.tsx apps/office/src/sc/browser/presentation/dbgui/ScFilterDestination.tsx apps/office/src/sc/browser/presentation/dbgui/ScFilterDlg.tsx apps/office/src/sc/browser/presentation/dbgui/ScSpecialFilterDlg.tsx apps/office/src/sc/browser/presentation/formdlg/ScFormulaDialog.tsx apps/office/src/sw/browser/presentation/WriterRedlineFilter.tsx
Command: node -e 'const ts=require("typescript"), path=require("path"), cf=ts.readConfigFile("apps/office/tsconfig.json",ts.sys.readFile), config=ts.parseJsonConfigFileContent(cf.config,ts.sys,path.resolve("apps/office")), names=process.argv.slice(1).map(f=>path.resolve(f)), prog=ts.createProgram([...names,"apps/office/src/test/setup.ts",...config.fileNames.filter(x=>x.endsWith(".d.ts"))],{...config.options,types:[...config.options.types,"node"],noEmit:true}); for(const n of names){const f=prog.getSourceFile(n);for(const d of [...prog.getSyntacticDiagnostics(f),...prog.getSemanticDiagnostics(f)]){console.log(n,d.code,ts.flattenDiagnosticMessageText(d.messageText," "));process.exitCode=1}}' apps/office/e2e/calc/dialog-surfaces.spec.ts apps/office/e2e/writer-modeless-layout.spec.ts apps/office/src/sc/browser/presentation/ScReferenceRow.tsx apps/office/src/sc/browser/presentation/dbgui/ScFilterDestination.tsx apps/office/src/sc/browser/presentation/dbgui/ScFilterDlg.tsx apps/office/src/sc/browser/presentation/dbgui/ScSpecialFilterDlg.tsx apps/office/src/sc/browser/presentation/formdlg/ScFormulaDialog.tsx apps/office/src/sw/browser/presentation/WriterRedlineFilter.tsx
Result: pass
Evidence: Pinned standardfilterdialog.ui, redlinefilterpage.ui and formula RefButton::SetStartImage and SetEndImage map to the four verified Colibre images. Checked decoded button images and labels, picker transitions, compact controls and the main and overflow toolbars in both suites. Temporary Chrome config copied from .agentplane/tmp/playwright.local.config.ts and removed.
Scope: Existing Calc range picker and filter buttons, Writer filter time controls and browser coverage. No new commands.

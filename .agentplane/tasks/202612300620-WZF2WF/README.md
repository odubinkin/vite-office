---
id: "202612300620-WZF2WF"
title: "Align connected Writer dialog layout and keyboard responses with native controls"
result_summary: "Restore Writer split and insertion controls, direction icons and compact layout"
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
  updated_at: "2026-12-30T06:22:05.036Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-12-30T06:28:00.621Z"
  updated_by: "CODER"
  note: "Passed 17 targeted Writer tests, three Writer and three Calc Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier, SVG cmp and git diff --check."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-12-30T06:28:01.247Z"
  updated_by: "EVALUATOR"
  note: "Restore Writer split and insertion controls, direction icons and compact layout"
  evaluated_sha: "644ecd2f395977d3ea737d9abb649eb92b8b884c"
  blueprint_digest: "4cc9661b8019b5acb4ded7b22a4fdd0fc1a4e7f98ccacd2a37a2e50798bd9a92"
  evidence_refs:
    - ".agentplane/tasks/202612300620-WZF2WF/README.md"
    - ".agentplane/tasks/202612300620-WZF2WF/quality/20261230-062801247-recovery-context/quality-report.json"
    - ".agentplane/tasks/202612300620-WZF2WF/quality/20261230-062801247-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202612300620-WZF2WF/quality/20261230-062801247-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202612300620-WZF2WF/blueprint/resolved-snapshot.json"
    - "644ecd2f395977d3ea737d9abb649eb92b8b884c"
  findings:
    - "Passed 17 targeted Writer tests, three Writer and three Calc Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier, SVG cmp and git diff --check."
commit:
  hash: "644ecd2f395977d3ea737d9abb649eb92b8b884c"
  message: "🐛 WZF2WF code: Restore Writer split and insertion controls, direction icons and compact layout"
comments:
  -
    author: "CODER"
    body: "Start: align Writer split cell and row and column insertion dialogs with pinned controls."
  -
    author: "CODER"
    body: "Verified: Passed 17 targeted Writer tests, three Writer and three Calc Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier, SVG cmp and git diff --check."
events:
  -
    type: "status"
    at: "2026-12-30T06:22:05.403Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: align Writer split cell and row and column insertion dialogs with pinned controls."
  -
    type: "verify"
    at: "2026-12-30T06:28:00.621Z"
    author: "CODER"
    state: "ok"
    note: "Passed 17 targeted Writer tests, three Writer and three Calc Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier, SVG cmp and git diff --check."
  -
    type: "status"
    at: "2026-12-30T06:29:17.309Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: Passed 17 targeted Writer tests, three Writer and three Calc Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier, SVG cmp and git diff --check."
doc_version: 3
doc_updated_at: "2026-12-30T06:29:17.310Z"
doc_updated_by: "CODER"
description: "Inspect existing Writer dialogs, prioritizing table interactions and warnings, and correct confirmed visual and keyboard discrepancies against pinned sources. Exclude document open and save."
sections:
  Summary: |-
    Align connected Writer dialog layout and keyboard responses with native controls

    Inspect existing Writer dialogs, prioritizing table interactions and warnings, and correct confirmed visual and keyboard discrepancies against pinned sources. Exclude document open and save.
  Scope: |-
    - In scope: Inspect existing Writer dialogs, prioritizing table interactions and warnings, and correct confirmed visual and keyboard discrepancies against pinned sources. Exclude document open and save.
    - Out of scope: unrelated refactors not required for "Align connected Writer dialog layout and keyboard responses with native controls".
  Plan: "1. CODER check split cell and insert row or column dialogs against CUI and Writer sources. 2. Restore missing direction icons and option order, compact layout, modal keyboard navigation and mnemonics including split information. 3. Verify targeted browser and component tests, assets and static checks."
  Verify Steps: "Compare CUI resources and split handling to pinned code and SVGs. Run targeted Writer split and insertion tests, Chrome keyboard and layout checks, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-12-30T06:28:00.621Z — VERIFY — ok

    By: CODER

    Note: Passed 17 targeted Writer tests, three Writer and three Calc Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier, SVG cmp and git diff --check.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-30T06:27:59.807Z, excerpt_hash=sha256:62220202000a2cb8e65067069701281023804414554ea9d64c6b349c640b00ae

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612300620-WZF2WF/blueprint/resolved-snapshot.json
    - old_digest: 4cc9661b8019b5acb4ded7b22a4fdd0fc1a4e7f98ccacd2a37a2e50798bd9a92
    - current_digest: 4cc9661b8019b5acb4ded7b22a4fdd0fc1a4e7f98ccacd2a37a2e50798bd9a92
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202612300620-WZF2WF

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202612300620-WZF2WF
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
    Command: node_modules/.bin/playwright test --config apps/office/playwright.WZF2WF.config.ts --project writer --workers=1 --timeout=25000 writer-table-dialog-controls.spec.ts -g "Split Cells"
    Result: failed before edits with zero direction images instead of two.
    Command: cd apps/office && ../../node_modules/.bin/vite build
    Command: node_modules/.bin/playwright test --config apps/office/playwright.WZF2WF.config.ts --project writer --workers=1 --timeout=25000 writer-table-dialog-controls.spec.ts
    Command: node_modules/.bin/playwright test --config apps/office/playwright.WZF2WF.config.ts --project writer --workers=1 --timeout=25000 writer-table-visual-WZF2WF.spec.ts
    Command: node_modules/.bin/playwright test --config apps/office/playwright.WZF2WF.config.ts --project calc --workers=1 --timeout=30000 calc/dialog-surfaces.spec.ts -g "Calc sort range warning|Calc sheet question held"
    Command: cd apps/office && npm run test:writer -- native-insert-row-column-dialog.test native-split-cells.test native-table-flow-controls.test --maxWorkers=2
    Command: git diff --check && node_modules/.bin/eslint apps/office/src/sw/browser/presentation/WriterSplitCellsDialog.tsx apps/office/src/sw/browser/presentation/WriterInsertRowColumnDialog.tsx apps/office/src/sw/browser/presentation/native-insert-row-column-dialog.test.tsx apps/office/src/sw/browser/presentation/native-split-cells.test.tsx apps/office/e2e/writer-table-dialog-controls.spec.ts apps/office/src/vcl/browser/dialog-controls.ts --max-warnings 0 && node_modules/.bin/prettier --check apps/office/src/sw/browser/presentation/WriterSplitCellsDialog.tsx apps/office/src/sw/browser/presentation/WriterInsertRowColumnDialog.tsx apps/office/src/sw/browser/presentation/native-insert-row-column-dialog.test.tsx apps/office/src/sw/browser/presentation/native-split-cells.test.tsx apps/office/e2e/writer-table-dialog-controls.spec.ts apps/office/src/vcl/browser/dialog-controls.ts && node_modules/.bin/prettier --check apps/office/src/vcl/browser/styles.css
    Command: node -e 'const ts=require("typescript"), path=require("path"), cf=ts.readConfigFile("apps/office/tsconfig.json",ts.sys.readFile), config=ts.parseJsonConfigFileContent(cf.config,ts.sys,path.resolve("apps/office")), names=process.argv.slice(1).map(f=>path.resolve(f)), prog=ts.createProgram([...names,"apps/office/src/test/setup.ts",...config.fileNames.filter(x=>x.endsWith(".d.ts"))],{...config.options,types:[...config.options.types,"node"],noEmit:true}); for(const n of names){const f=prog.getSourceFile(n);for(const d of [...prog.getSyntacticDiagnostics(f),...prog.getSemanticDiagnostics(f)]){console.log(n,d.code,ts.flattenDiagnosticMessageText(d.messageText," "));process.exitCode=1}}' apps/office/src/sw/browser/presentation/WriterSplitCellsDialog.tsx apps/office/src/sw/browser/presentation/WriterInsertRowColumnDialog.tsx apps/office/src/sw/browser/presentation/native-insert-row-column-dialog.test.tsx apps/office/src/sw/browser/presentation/native-split-cells.test.tsx apps/office/e2e/writer-table-dialog-controls.spec.ts apps/office/src/vcl/browser/dialog-controls.ts
    Result: pass. All three Writer dialogs preserve data on cancellation and undo accepted changes. Initial synthetic Escape test batched press and release together. Separate events now verify Cancel is pressed before release. Corrected exact optional type for auxiliary button state. Reviewed screenshot replay at 320x260 and reduced short-screen spacing to show all fields and actions. Three Calc keyboard cases verify the shared held-button code.
    Evidence: pinned cui/uiconfig/ui/splitcellsdialog.ui and insertrowcolumn.ui, cui/source/dialogs/splitcelldlg.cxx, sw/source/core/frmedt/fetab.cxx and uibase/shells/tabsh.cxx. Both zetl direction SVG files match pinned Colibre assets via cmp.
    Scope: Existing Writer table operations with shared VCL held button metadata and compact presentation. Native behavior reviewed from sources only. Temporary Chrome config and screenshot spec removed.
id_source: "generated"
---
## Summary

Align connected Writer dialog layout and keyboard responses with native controls

Inspect existing Writer dialogs, prioritizing table interactions and warnings, and correct confirmed visual and keyboard discrepancies against pinned sources. Exclude document open and save.

## Scope

- In scope: Inspect existing Writer dialogs, prioritizing table interactions and warnings, and correct confirmed visual and keyboard discrepancies against pinned sources. Exclude document open and save.
- Out of scope: unrelated refactors not required for "Align connected Writer dialog layout and keyboard responses with native controls".

## Plan

1. CODER check split cell and insert row or column dialogs against CUI and Writer sources. 2. Restore missing direction icons and option order, compact layout, modal keyboard navigation and mnemonics including split information. 3. Verify targeted browser and component tests, assets and static checks.

## Verify Steps

Compare CUI resources and split handling to pinned code and SVGs. Run targeted Writer split and insertion tests, Chrome keyboard and layout checks, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-12-30T06:28:00.621Z — VERIFY — ok

By: CODER

Note: Passed 17 targeted Writer tests, three Writer and three Calc Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier, SVG cmp and git diff --check.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-30T06:27:59.807Z, excerpt_hash=sha256:62220202000a2cb8e65067069701281023804414554ea9d64c6b349c640b00ae

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612300620-WZF2WF/blueprint/resolved-snapshot.json
- old_digest: 4cc9661b8019b5acb4ded7b22a4fdd0fc1a4e7f98ccacd2a37a2e50798bd9a92
- current_digest: 4cc9661b8019b5acb4ded7b22a4fdd0fc1a4e7f98ccacd2a37a2e50798bd9a92
- route_changed: no
- safe_command: agentplane blueprint snapshot 202612300620-WZF2WF

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202612300620-WZF2WF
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

Command: node_modules/.bin/playwright test --config apps/office/playwright.WZF2WF.config.ts --project writer --workers=1 --timeout=25000 writer-table-dialog-controls.spec.ts -g "Split Cells"
Result: failed before edits with zero direction images instead of two.
Command: cd apps/office && ../../node_modules/.bin/vite build
Command: node_modules/.bin/playwright test --config apps/office/playwright.WZF2WF.config.ts --project writer --workers=1 --timeout=25000 writer-table-dialog-controls.spec.ts
Command: node_modules/.bin/playwright test --config apps/office/playwright.WZF2WF.config.ts --project writer --workers=1 --timeout=25000 writer-table-visual-WZF2WF.spec.ts
Command: node_modules/.bin/playwright test --config apps/office/playwright.WZF2WF.config.ts --project calc --workers=1 --timeout=30000 calc/dialog-surfaces.spec.ts -g "Calc sort range warning|Calc sheet question held"
Command: cd apps/office && npm run test:writer -- native-insert-row-column-dialog.test native-split-cells.test native-table-flow-controls.test --maxWorkers=2
Command: git diff --check && node_modules/.bin/eslint apps/office/src/sw/browser/presentation/WriterSplitCellsDialog.tsx apps/office/src/sw/browser/presentation/WriterInsertRowColumnDialog.tsx apps/office/src/sw/browser/presentation/native-insert-row-column-dialog.test.tsx apps/office/src/sw/browser/presentation/native-split-cells.test.tsx apps/office/e2e/writer-table-dialog-controls.spec.ts apps/office/src/vcl/browser/dialog-controls.ts --max-warnings 0 && node_modules/.bin/prettier --check apps/office/src/sw/browser/presentation/WriterSplitCellsDialog.tsx apps/office/src/sw/browser/presentation/WriterInsertRowColumnDialog.tsx apps/office/src/sw/browser/presentation/native-insert-row-column-dialog.test.tsx apps/office/src/sw/browser/presentation/native-split-cells.test.tsx apps/office/e2e/writer-table-dialog-controls.spec.ts apps/office/src/vcl/browser/dialog-controls.ts && node_modules/.bin/prettier --check apps/office/src/vcl/browser/styles.css
Command: node -e 'const ts=require("typescript"), path=require("path"), cf=ts.readConfigFile("apps/office/tsconfig.json",ts.sys.readFile), config=ts.parseJsonConfigFileContent(cf.config,ts.sys,path.resolve("apps/office")), names=process.argv.slice(1).map(f=>path.resolve(f)), prog=ts.createProgram([...names,"apps/office/src/test/setup.ts",...config.fileNames.filter(x=>x.endsWith(".d.ts"))],{...config.options,types:[...config.options.types,"node"],noEmit:true}); for(const n of names){const f=prog.getSourceFile(n);for(const d of [...prog.getSyntacticDiagnostics(f),...prog.getSemanticDiagnostics(f)]){console.log(n,d.code,ts.flattenDiagnosticMessageText(d.messageText," "));process.exitCode=1}}' apps/office/src/sw/browser/presentation/WriterSplitCellsDialog.tsx apps/office/src/sw/browser/presentation/WriterInsertRowColumnDialog.tsx apps/office/src/sw/browser/presentation/native-insert-row-column-dialog.test.tsx apps/office/src/sw/browser/presentation/native-split-cells.test.tsx apps/office/e2e/writer-table-dialog-controls.spec.ts apps/office/src/vcl/browser/dialog-controls.ts
Result: pass. All three Writer dialogs preserve data on cancellation and undo accepted changes. Initial synthetic Escape test batched press and release together. Separate events now verify Cancel is pressed before release. Corrected exact optional type for auxiliary button state. Reviewed screenshot replay at 320x260 and reduced short-screen spacing to show all fields and actions. Three Calc keyboard cases verify the shared held-button code.
Evidence: pinned cui/uiconfig/ui/splitcellsdialog.ui and insertrowcolumn.ui, cui/source/dialogs/splitcelldlg.cxx, sw/source/core/frmedt/fetab.cxx and uibase/shells/tabsh.cxx. Both zetl direction SVG files match pinned Colibre assets via cmp.
Scope: Existing Writer table operations with shared VCL held button metadata and compact presentation. Native behavior reviewed from sources only. Temporary Chrome config and screenshot spec removed.

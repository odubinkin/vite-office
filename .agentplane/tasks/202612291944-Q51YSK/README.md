---
id: "202612291944-Q51YSK"
title: "Audit remaining office dialog surfaces and compact controls"
result_summary: "Align Calc structural dialog focus and compact merge layout"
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
  updated_at: "2026-12-29T19:45:00.795Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-12-29T19:48:29.326Z"
  updated_by: "CODER"
  note: "Passed 25 targeted tests, 11 Chrome scenarios including a repeated merge check, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-12-29T19:48:29.838Z"
  updated_by: "EVALUATOR"
  note: "Align Calc structural dialog focus and compact merge layout"
  evaluated_sha: "5d523864e1563dae6739e77441f0a2850092a86c"
  blueprint_digest: "76800164f8ceb9da7375648cef860f791c4f3d44cf75d17bb2b10925a0d0a8c4"
  evidence_refs:
    - ".agentplane/tasks/202612291944-Q51YSK/README.md"
    - ".agentplane/tasks/202612291944-Q51YSK/quality/20261229-194829838-recovery-context/quality-report.json"
    - ".agentplane/tasks/202612291944-Q51YSK/quality/20261229-194829838-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202612291944-Q51YSK/quality/20261229-194829838-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202612291944-Q51YSK/blueprint/resolved-snapshot.json"
    - "5d523864e1563dae6739e77441f0a2850092a86c"
  findings:
    - "Passed 25 targeted tests, 11 Chrome scenarios including a repeated merge check, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check."
commit:
  hash: "5d523864e1563dae6739e77441f0a2850092a86c"
  message: "🐛 Q51YSK code: Align Calc structural dialog focus and compact merge layout"
comments:
  -
    author: "CODER"
    body: "Start: Audit remaining panel backgrounds. Align existing Calc structural radio dialogs with upstream mnemonics and keyboard focus using shared controls. Verify compact layout and keyboard behavior without adding commands."
  -
    author: "CODER"
    body: "Verified: Passed 25 targeted tests, 11 Chrome scenarios including a repeated merge check, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check."
events:
  -
    type: "status"
    at: "2026-12-29T19:45:01.153Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Audit remaining panel backgrounds. Align existing Calc structural radio dialogs with upstream mnemonics and keyboard focus using shared controls. Verify compact layout and keyboard behavior without adding commands."
  -
    type: "verify"
    at: "2026-12-29T19:48:29.326Z"
    author: "CODER"
    state: "ok"
    note: "Passed 25 targeted tests, 11 Chrome scenarios including a repeated merge check, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check."
  -
    type: "status"
    at: "2026-12-29T19:49:36.745Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: Passed 25 targeted tests, 11 Chrome scenarios including a repeated merge check, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check."
doc_version: 3
doc_updated_at: "2026-12-29T19:49:36.746Z"
doc_updated_by: "CODER"
description: "Check existing dialog implementations against shared office styling and pinned UI behavior. Correct confirmed rendering or interaction defects with focused regressions."
sections:
  Summary: |-
    Audit remaining office dialog surfaces and compact controls

    Check existing dialog implementations against shared office styling and pinned UI behavior. Correct confirmed rendering or interaction defects with focused regressions.
  Scope: |-
    - In scope: Check existing dialog implementations against shared office styling and pinned UI behavior. Correct confirmed rendering or interaction defects with focused regressions.
    - Out of scope: unrelated refactors not required for "Audit remaining office dialog surfaces and compact controls".
  Plan: "Audit remaining panel backgrounds. Align existing Calc structural radio dialogs with upstream mnemonics and keyboard focus using shared controls. Verify compact layout and keyboard behavior without adding commands."
  Verify Steps: "Compare shared panel styles and pinned Calc dialog resources. Run focused Calc unit and Chrome checks covering cell shift, grouping, merge and keyboard travel, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-12-29T19:48:29.326Z — VERIFY — ok

    By: CODER

    Note: Passed 25 targeted tests, 11 Chrome scenarios including a repeated merge check, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-29T19:48:28.686Z, excerpt_hash=sha256:5e784dd6bb11b6c360f3c42bb1c9544929a193e23a52cfdb19707cb13f87a898

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612291944-Q51YSK/blueprint/resolved-snapshot.json
    - old_digest: 76800164f8ceb9da7375648cef860f791c4f3d44cf75d17bb2b10925a0d0a8c4
    - current_digest: 76800164f8ceb9da7375648cef860f791c4f3d44cf75d17bb2b10925a0d0a8c4
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202612291944-Q51YSK

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202612291944-Q51YSK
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
    Command: node_modules/.bin/playwright test --config apps/office/playwright.Q51YSK.config.ts --workers=1 calc/dialog-surfaces.spec.ts --timeout=35000 -g "Calc structural"
    Result: fail before changes. Alt+W and Alt+C left the insertion and grouping choices unchecked. The compact merge form lacked the shared content pane.
    Command: node_modules/.bin/playwright test --config apps/office/playwright.Q51YSK.config.ts --workers=1 calc/dialog-surfaces.spec.ts --timeout=35000 -g "Calc structural merge"
    Result: fail after initial layout change. Only 40 percent of the selected label was visible on arrow travel.
    Command: cd apps/office && ../../node_modules/.bin/vite build
    Command: cd apps/office && npm run test:calc -- calc-cell-shift-dialog.test.tsx calc-sheet-outline.test.tsx calc-merge-cells.test.tsx calc-clear-contents.test.tsx --maxWorkers=1 --testTimeout=120000
    Command: node_modules/.bin/playwright test --config apps/office/playwright.Q51YSK.config.ts --workers=1 calc/dialog-surfaces.spec.ts --timeout=35000 -g "Calc structural|Calc delete option|Calc delete contents keeps|Calc sheet question|Calc Data Form"
    Command: node_modules/.bin/playwright test --config apps/office/playwright.Q51YSK.config.ts --workers=1 calc/dialog-surfaces.spec.ts --timeout=35000 -g "Calc structural merge"
    Command: git diff --check && node_modules/.bin/eslint apps/office/e2e/calc/dialog-surfaces.spec.ts apps/office/src/sc/browser/presentation/ScCellShiftDlg.tsx apps/office/src/sc/browser/presentation/ScDeleteContentsDlg.tsx apps/office/src/sc/browser/presentation/ScGroupDlg.tsx apps/office/src/sc/browser/presentation/ScMergeCellsDialog.tsx apps/office/src/sc/source/ui/miscdlgs/delcldlg.ts apps/office/src/sc/source/ui/miscdlgs/inscldlg.ts apps/office/src/vcl/browser/dialog-controls.ts --max-warnings 0 && node_modules/.bin/prettier --check apps/office/e2e/calc/dialog-surfaces.spec.ts apps/office/src/sc/browser/presentation/ScCellShiftDlg.tsx apps/office/src/sc/browser/presentation/ScDeleteContentsDlg.tsx apps/office/src/sc/browser/presentation/ScGroupDlg.tsx apps/office/src/sc/browser/presentation/ScMergeCellsDialog.tsx apps/office/src/sc/source/ui/miscdlgs/delcldlg.ts apps/office/src/sc/source/ui/miscdlgs/inscldlg.ts apps/office/src/vcl/browser/dialog-controls.ts
    Command: node -e 'const ts=require("typescript"), path=require("path"), cf=ts.readConfigFile("apps/office/tsconfig.json",ts.sys.readFile), config=ts.parseJsonConfigFileContent(cf.config,ts.sys,path.resolve("apps/office")), names=process.argv.slice(1).map(f=>path.resolve(f)), prog=ts.createProgram([...names,"apps/office/src/test/setup.ts",...config.fileNames.filter(x=>x.endsWith(".d.ts"))],{...config.options,types:[...config.options.types,"node"],noEmit:true}); for(const n of names){const f=prog.getSourceFile(n);for(const d of [...prog.getSyntacticDiagnostics(f),...prog.getSemanticDiagnostics(f)]){console.log(n,d.code,ts.flattenDiagnosticMessageText(d.messageText," "));process.exitCode=1}}' apps/office/e2e/calc/dialog-surfaces.spec.ts apps/office/src/sc/browser/presentation/ScCellShiftDlg.tsx apps/office/src/sc/browser/presentation/ScDeleteContentsDlg.tsx apps/office/src/sc/browser/presentation/ScGroupDlg.tsx apps/office/src/sc/browser/presentation/ScMergeCellsDialog.tsx apps/office/src/sc/source/ui/miscdlgs/delcldlg.ts apps/office/src/sc/source/ui/miscdlgs/inscldlg.ts apps/office/src/vcl/browser/dialog-controls.ts
    Result: pass
    Evidence: Checked modal selectors and explicit backgrounds in TSX dialog implementations. Compared insertcells, deletecells, groupdialog, ungroupdialog and mergecellsdialog UI resources, inscldlg.cxx RTL override and VCL dlgctrl.cxx. Verified Tab, Shift+Tab, mnemonics and full label visibility for Keep, Empty and Move at 320x360. The merge test was repeated with explicit choice order assertions.
    Scope: Calc structural dialogs and shared keyboard controls. Temporary Chrome config copied from .agentplane/tmp/playwright.local.config.ts and removed.
id_source: "generated"
---
## Summary

Audit remaining office dialog surfaces and compact controls

Check existing dialog implementations against shared office styling and pinned UI behavior. Correct confirmed rendering or interaction defects with focused regressions.

## Scope

- In scope: Check existing dialog implementations against shared office styling and pinned UI behavior. Correct confirmed rendering or interaction defects with focused regressions.
- Out of scope: unrelated refactors not required for "Audit remaining office dialog surfaces and compact controls".

## Plan

Audit remaining panel backgrounds. Align existing Calc structural radio dialogs with upstream mnemonics and keyboard focus using shared controls. Verify compact layout and keyboard behavior without adding commands.

## Verify Steps

Compare shared panel styles and pinned Calc dialog resources. Run focused Calc unit and Chrome checks covering cell shift, grouping, merge and keyboard travel, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-12-29T19:48:29.326Z — VERIFY — ok

By: CODER

Note: Passed 25 targeted tests, 11 Chrome scenarios including a repeated merge check, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-29T19:48:28.686Z, excerpt_hash=sha256:5e784dd6bb11b6c360f3c42bb1c9544929a193e23a52cfdb19707cb13f87a898

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612291944-Q51YSK/blueprint/resolved-snapshot.json
- old_digest: 76800164f8ceb9da7375648cef860f791c4f3d44cf75d17bb2b10925a0d0a8c4
- current_digest: 76800164f8ceb9da7375648cef860f791c4f3d44cf75d17bb2b10925a0d0a8c4
- route_changed: no
- safe_command: agentplane blueprint snapshot 202612291944-Q51YSK

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202612291944-Q51YSK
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

Command: node_modules/.bin/playwright test --config apps/office/playwright.Q51YSK.config.ts --workers=1 calc/dialog-surfaces.spec.ts --timeout=35000 -g "Calc structural"
Result: fail before changes. Alt+W and Alt+C left the insertion and grouping choices unchecked. The compact merge form lacked the shared content pane.
Command: node_modules/.bin/playwright test --config apps/office/playwright.Q51YSK.config.ts --workers=1 calc/dialog-surfaces.spec.ts --timeout=35000 -g "Calc structural merge"
Result: fail after initial layout change. Only 40 percent of the selected label was visible on arrow travel.
Command: cd apps/office && ../../node_modules/.bin/vite build
Command: cd apps/office && npm run test:calc -- calc-cell-shift-dialog.test.tsx calc-sheet-outline.test.tsx calc-merge-cells.test.tsx calc-clear-contents.test.tsx --maxWorkers=1 --testTimeout=120000
Command: node_modules/.bin/playwright test --config apps/office/playwright.Q51YSK.config.ts --workers=1 calc/dialog-surfaces.spec.ts --timeout=35000 -g "Calc structural|Calc delete option|Calc delete contents keeps|Calc sheet question|Calc Data Form"
Command: node_modules/.bin/playwright test --config apps/office/playwright.Q51YSK.config.ts --workers=1 calc/dialog-surfaces.spec.ts --timeout=35000 -g "Calc structural merge"
Command: git diff --check && node_modules/.bin/eslint apps/office/e2e/calc/dialog-surfaces.spec.ts apps/office/src/sc/browser/presentation/ScCellShiftDlg.tsx apps/office/src/sc/browser/presentation/ScDeleteContentsDlg.tsx apps/office/src/sc/browser/presentation/ScGroupDlg.tsx apps/office/src/sc/browser/presentation/ScMergeCellsDialog.tsx apps/office/src/sc/source/ui/miscdlgs/delcldlg.ts apps/office/src/sc/source/ui/miscdlgs/inscldlg.ts apps/office/src/vcl/browser/dialog-controls.ts --max-warnings 0 && node_modules/.bin/prettier --check apps/office/e2e/calc/dialog-surfaces.spec.ts apps/office/src/sc/browser/presentation/ScCellShiftDlg.tsx apps/office/src/sc/browser/presentation/ScDeleteContentsDlg.tsx apps/office/src/sc/browser/presentation/ScGroupDlg.tsx apps/office/src/sc/browser/presentation/ScMergeCellsDialog.tsx apps/office/src/sc/source/ui/miscdlgs/delcldlg.ts apps/office/src/sc/source/ui/miscdlgs/inscldlg.ts apps/office/src/vcl/browser/dialog-controls.ts
Command: node -e 'const ts=require("typescript"), path=require("path"), cf=ts.readConfigFile("apps/office/tsconfig.json",ts.sys.readFile), config=ts.parseJsonConfigFileContent(cf.config,ts.sys,path.resolve("apps/office")), names=process.argv.slice(1).map(f=>path.resolve(f)), prog=ts.createProgram([...names,"apps/office/src/test/setup.ts",...config.fileNames.filter(x=>x.endsWith(".d.ts"))],{...config.options,types:[...config.options.types,"node"],noEmit:true}); for(const n of names){const f=prog.getSourceFile(n);for(const d of [...prog.getSyntacticDiagnostics(f),...prog.getSemanticDiagnostics(f)]){console.log(n,d.code,ts.flattenDiagnosticMessageText(d.messageText," "));process.exitCode=1}}' apps/office/e2e/calc/dialog-surfaces.spec.ts apps/office/src/sc/browser/presentation/ScCellShiftDlg.tsx apps/office/src/sc/browser/presentation/ScDeleteContentsDlg.tsx apps/office/src/sc/browser/presentation/ScGroupDlg.tsx apps/office/src/sc/browser/presentation/ScMergeCellsDialog.tsx apps/office/src/sc/source/ui/miscdlgs/delcldlg.ts apps/office/src/sc/source/ui/miscdlgs/inscldlg.ts apps/office/src/vcl/browser/dialog-controls.ts
Result: pass
Evidence: Checked modal selectors and explicit backgrounds in TSX dialog implementations. Compared insertcells, deletecells, groupdialog, ungroupdialog and mergecellsdialog UI resources, inscldlg.cxx RTL override and VCL dlgctrl.cxx. Verified Tab, Shift+Tab, mnemonics and full label visibility for Keep, Empty and Move at 320x360. The merge test was repeated with explicit choice order assertions.
Scope: Calc structural dialogs and shared keyboard controls. Temporary Chrome config copied from .agentplane/tmp/playwright.local.config.ts and removed.

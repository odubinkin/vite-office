---
id: "202612300041-KWGD7Q"
title: "Align Calc dialog radio navigation with VCL"
result_summary: "Cycle enabled dialog radio options with modified arrow keys"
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
  updated_at: "2026-12-30T00:41:59.509Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-12-30T00:45:17.800Z"
  updated_by: "CODER"
  note: "Passed 21 Calc unit tests, 15 Calc and 2 Writer Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-12-30T00:45:18.317Z"
  updated_by: "EVALUATOR"
  note: "Cycle enabled dialog radio options with modified arrow keys"
  evaluated_sha: "203350613eb7b97c8519e2c06f3553744253c203"
  blueprint_digest: "9d24772bde954e20bc35471e150b9854ab4afda8f0e2a61e6a7f2a845a56ea5f"
  evidence_refs:
    - ".agentplane/tasks/202612300041-KWGD7Q/README.md"
    - ".agentplane/tasks/202612300041-KWGD7Q/quality/20261230-004518317-recovery-context/quality-report.json"
    - ".agentplane/tasks/202612300041-KWGD7Q/quality/20261230-004518317-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202612300041-KWGD7Q/quality/20261230-004518317-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202612300041-KWGD7Q/blueprint/resolved-snapshot.json"
    - "203350613eb7b97c8519e2c06f3553744253c203"
  findings:
    - "Passed 21 Calc unit tests, 15 Calc and 2 Writer Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
commit:
  hash: "203350613eb7b97c8519e2c06f3553744253c203"
  message: "🐛 KWGD7Q code: Cycle enabled dialog radio options with modified arrow keys"
comments:
  -
    author: "CODER"
    body: "Start: Correct the existing radio group navigation and verify it against pinned resources."
  -
    author: "CODER"
    body: "Verified: Passed 21 Calc unit tests, 15 Calc and 2 Writer Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
events:
  -
    type: "status"
    at: "2026-12-30T00:41:59.865Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Correct the existing radio group navigation and verify it against pinned resources."
  -
    type: "verify"
    at: "2026-12-30T00:45:17.800Z"
    author: "CODER"
    state: "ok"
    note: "Passed 21 Calc unit tests, 15 Calc and 2 Writer Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
  -
    type: "status"
    at: "2026-12-30T00:46:09.847Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: Passed 21 Calc unit tests, 15 Calc and 2 Writer Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
doc_version: 3
doc_updated_at: "2026-12-30T00:46:09.847Z"
doc_updated_by: "CODER"
description: "Audit radio groups in existing Calc dialogs, including structural cell edits. Correct confirmed keyboard selection, wrap and disabled-state mismatches. Verify real sheet changes and modal focus."
sections:
  Summary: |-
    Align Calc dialog radio navigation with VCL

    Audit radio groups in existing Calc dialogs, including structural cell edits. Correct confirmed keyboard selection, wrap and disabled-state mismatches. Verify real sheet changes and modal focus.
  Scope: |-
    - In scope: Audit radio groups in existing Calc dialogs, including structural cell edits. Correct confirmed keyboard selection, wrap and disabled-state mismatches. Verify real sheet changes and modal focus.
    - Out of scope: unrelated refactors not required for "Align Calc dialog radio navigation with VCL".
  Plan: "Compare named radio keyboard travel with VCL nextInGroup and ImplControlFocus. Restore cycling through enabled options on modified arrows while preserving group isolation, Tab, focus and sheet commands. Test real insertion, undo and disjoint selection."
  Verify Steps: "Compare pinned VCL dlgctrl.cxx, insertcells.ui and deletecells.ui. Run targeted Calc structural dialog unit and Chrome scenarios, scoped TypeScript, ESLint, Prettier and git diff --check."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-12-30T00:45:17.800Z — VERIFY — ok

    By: CODER

    Note: Passed 21 Calc unit tests, 15 Calc and 2 Writer Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-30T00:45:17.143Z, excerpt_hash=sha256:e3966a2fa66024dbe6e51c2732161e7c99dff79f488070020f4d11fd1d69554a

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612300041-KWGD7Q/blueprint/resolved-snapshot.json
    - old_digest: 9d24772bde954e20bc35471e150b9854ab4afda8f0e2a61e6a7f2a845a56ea5f
    - current_digest: 9d24772bde954e20bc35471e150b9854ab4afda8f0e2a61e6a7f2a845a56ea5f
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202612300041-KWGD7Q

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202612300041-KWGD7Q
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
    Command: node_modules/.bin/playwright test --config apps/office/playwright.KWGD7Q.config.ts --project calc --workers=1 --timeout=45000 dialog-surfaces.spec.ts -g "radio travel"
    Result: Both scenarios failed before implementation on Ctrl+Up and Ctrl+Down selection. Both passed after the fix.
    Command: cd apps/office && ../../node_modules/.bin/vite build
    Command: node_modules/.bin/playwright test --config apps/office/playwright.KWGD7Q.config.ts --project calc --workers=1 --timeout=45000 dialog-surfaces.spec.ts -g "Calc structural|modified group arrows|Calc sheet name|radio travel|Calc metric field|Calc merge"
    Command: node_modules/.bin/playwright test --config apps/office/playwright.KWGD7Q.config.ts --project writer --workers=1 --timeout=45000 writer-insert-table-dialog.spec.ts -g "compact Insert Table keyboard"
    Command: cd apps/office && npm run test:calc -- calc-cell-shift-dialog calc-sheet-insert calc-merge-cells calc-input-group --maxWorkers=1 --testTimeout=120000
    Command: git diff --check && node_modules/.bin/eslint apps/office/src/vcl/browser/dialog-controls.ts apps/office/e2e/calc/dialog-surfaces.spec.ts --max-warnings 0 && node_modules/.bin/prettier --check apps/office/src/vcl/browser/dialog-controls.ts apps/office/e2e/calc/dialog-surfaces.spec.ts
    Command: node -e 'const ts=require("typescript"), path=require("path"), cf=ts.readConfigFile("apps/office/tsconfig.json",ts.sys.readFile), config=ts.parseJsonConfigFileContent(cf.config,ts.sys,path.resolve("apps/office")), names=process.argv.slice(1).map(f=>path.resolve(f)), prog=ts.createProgram([...names,"apps/office/src/test/setup.ts",...config.fileNames.filter(x=>x.endsWith(".d.ts"))],{...config.options,types:[...config.options.types,"node"],noEmit:true}); for(const n of names){const f=prog.getSourceFile(n);for(const d of [...prog.getSyntacticDiagnostics(f),...prog.getSemanticDiagnostics(f)]){console.log(n,d.code,ts.flattenDiagnosticMessageText(d.messageText," "));process.exitCode=1}}' apps/office/src/vcl/browser/dialog-controls.ts apps/office/e2e/calc/dialog-surfaces.spec.ts
    Result: pass
    Evidence: Pinned vcl/source/window/dlgctrl.cxx ImplDlgCtrl, nextInGroup, focusNextInGroup and ImplControlFocus plus insertcells.ui and deletecells.ui support cyclic keyboard activation. Checked insertion of two columns, undo, disabled shifts in disjoint deletion and separate sheet position and source groups.
    Scope: Existing named radio groups. Temporary Chrome config copied from .agentplane/tmp/playwright.local.config.ts and removed.
id_source: "generated"
---
## Summary

Align Calc dialog radio navigation with VCL

Audit radio groups in existing Calc dialogs, including structural cell edits. Correct confirmed keyboard selection, wrap and disabled-state mismatches. Verify real sheet changes and modal focus.

## Scope

- In scope: Audit radio groups in existing Calc dialogs, including structural cell edits. Correct confirmed keyboard selection, wrap and disabled-state mismatches. Verify real sheet changes and modal focus.
- Out of scope: unrelated refactors not required for "Align Calc dialog radio navigation with VCL".

## Plan

Compare named radio keyboard travel with VCL nextInGroup and ImplControlFocus. Restore cycling through enabled options on modified arrows while preserving group isolation, Tab, focus and sheet commands. Test real insertion, undo and disjoint selection.

## Verify Steps

Compare pinned VCL dlgctrl.cxx, insertcells.ui and deletecells.ui. Run targeted Calc structural dialog unit and Chrome scenarios, scoped TypeScript, ESLint, Prettier and git diff --check.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-12-30T00:45:17.800Z — VERIFY — ok

By: CODER

Note: Passed 21 Calc unit tests, 15 Calc and 2 Writer Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-30T00:45:17.143Z, excerpt_hash=sha256:e3966a2fa66024dbe6e51c2732161e7c99dff79f488070020f4d11fd1d69554a

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612300041-KWGD7Q/blueprint/resolved-snapshot.json
- old_digest: 9d24772bde954e20bc35471e150b9854ab4afda8f0e2a61e6a7f2a845a56ea5f
- current_digest: 9d24772bde954e20bc35471e150b9854ab4afda8f0e2a61e6a7f2a845a56ea5f
- route_changed: no
- safe_command: agentplane blueprint snapshot 202612300041-KWGD7Q

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202612300041-KWGD7Q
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

Command: node_modules/.bin/playwright test --config apps/office/playwright.KWGD7Q.config.ts --project calc --workers=1 --timeout=45000 dialog-surfaces.spec.ts -g "radio travel"
Result: Both scenarios failed before implementation on Ctrl+Up and Ctrl+Down selection. Both passed after the fix.
Command: cd apps/office && ../../node_modules/.bin/vite build
Command: node_modules/.bin/playwright test --config apps/office/playwright.KWGD7Q.config.ts --project calc --workers=1 --timeout=45000 dialog-surfaces.spec.ts -g "Calc structural|modified group arrows|Calc sheet name|radio travel|Calc metric field|Calc merge"
Command: node_modules/.bin/playwright test --config apps/office/playwright.KWGD7Q.config.ts --project writer --workers=1 --timeout=45000 writer-insert-table-dialog.spec.ts -g "compact Insert Table keyboard"
Command: cd apps/office && npm run test:calc -- calc-cell-shift-dialog calc-sheet-insert calc-merge-cells calc-input-group --maxWorkers=1 --testTimeout=120000
Command: git diff --check && node_modules/.bin/eslint apps/office/src/vcl/browser/dialog-controls.ts apps/office/e2e/calc/dialog-surfaces.spec.ts --max-warnings 0 && node_modules/.bin/prettier --check apps/office/src/vcl/browser/dialog-controls.ts apps/office/e2e/calc/dialog-surfaces.spec.ts
Command: node -e 'const ts=require("typescript"), path=require("path"), cf=ts.readConfigFile("apps/office/tsconfig.json",ts.sys.readFile), config=ts.parseJsonConfigFileContent(cf.config,ts.sys,path.resolve("apps/office")), names=process.argv.slice(1).map(f=>path.resolve(f)), prog=ts.createProgram([...names,"apps/office/src/test/setup.ts",...config.fileNames.filter(x=>x.endsWith(".d.ts"))],{...config.options,types:[...config.options.types,"node"],noEmit:true}); for(const n of names){const f=prog.getSourceFile(n);for(const d of [...prog.getSyntacticDiagnostics(f),...prog.getSemanticDiagnostics(f)]){console.log(n,d.code,ts.flattenDiagnosticMessageText(d.messageText," "));process.exitCode=1}}' apps/office/src/vcl/browser/dialog-controls.ts apps/office/e2e/calc/dialog-surfaces.spec.ts
Result: pass
Evidence: Pinned vcl/source/window/dlgctrl.cxx ImplDlgCtrl, nextInGroup, focusNextInGroup and ImplControlFocus plus insertcells.ui and deletecells.ui support cyclic keyboard activation. Checked insertion of two columns, undo, disabled shifts in disjoint deletion and separate sheet position and source groups.
Scope: Existing named radio groups. Temporary Chrome config copied from .agentplane/tmp/playwright.local.config.ts and removed.

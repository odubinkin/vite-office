---
id: "202612291925-G9VBKG"
title: "Audit Writer viewport and focus after table edits and dialog actions"
result_summary: "Reveal stationary Writer cells on explicit number formatting and history"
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
  updated_at: "2026-12-29T19:27:11.230Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-12-29T19:30:31.775Z"
  updated_by: "CODER"
  note: "Passed 47 targeted tests, 11 Chrome scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-12-29T19:30:32.289Z"
  updated_by: "EVALUATOR"
  note: "Reveal stationary Writer cells on explicit number formatting and history"
  evaluated_sha: "1bd68df9ad1043e4c80e8b8262d60df4218e23a6"
  blueprint_digest: "9b824daa04b03a23bfeee4ececdf064a0d920ea2acd9cc6859cacee7d718ce33"
  evidence_refs:
    - ".agentplane/tasks/202612291925-G9VBKG/README.md"
    - ".agentplane/tasks/202612291925-G9VBKG/quality/20261229-193032289-recovery-context/quality-report.json"
    - ".agentplane/tasks/202612291925-G9VBKG/quality/20261229-193032289-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202612291925-G9VBKG/quality/20261229-193032289-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202612291925-G9VBKG/blueprint/resolved-snapshot.json"
    - "1bd68df9ad1043e4c80e8b8262d60df4218e23a6"
  findings:
    - "Passed 47 targeted tests, 11 Chrome scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check."
commit:
  hash: "1bd68df9ad1043e4c80e8b8262d60df4218e23a6"
  message: "🐛 G9VBKG code: Reveal stationary Writer cells on explicit number formatting and history"
comments:
  -
    author: "CODER"
    body: "Start: Restore the active Writer cell after explicit number formatting and history even if displayed text does not change. Preserve manual scrolling on cancellation and avoid changing passive number recognition or resize behavior."
  -
    author: "CODER"
    body: "Verified: Passed 47 targeted tests, 11 Chrome scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check."
events:
  -
    type: "status"
    at: "2026-12-29T19:27:11.588Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Restore the active Writer cell after explicit number formatting and history even if displayed text does not change. Preserve manual scrolling on cancellation and avoid changing passive number recognition or resize behavior."
  -
    type: "verify"
    at: "2026-12-29T19:30:31.775Z"
    author: "CODER"
    state: "ok"
    note: "Passed 47 targeted tests, 11 Chrome scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check."
  -
    type: "status"
    at: "2026-12-29T19:31:37.577Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: Passed 47 targeted tests, 11 Chrome scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check."
doc_version: 3
doc_updated_at: "2026-12-29T19:31:37.577Z"
doc_updated_by: "CODER"
description: "Check existing Writer table editing and dialog commands for focus or scroll jumps on long documents, compare with pinned view behavior and correct verified gaps."
sections:
  Summary: |-
    Audit Writer viewport and focus after table edits and dialog actions

    Check existing Writer table editing and dialog commands for focus or scroll jumps on long documents, compare with pinned view behavior and correct verified gaps.
  Scope: |-
    - In scope: Check existing Writer table editing and dialog commands for focus or scroll jumps on long documents, compare with pinned view behavior and correct verified gaps.
    - Out of scope: unrelated refactors not required for "Audit Writer viewport and focus after table edits and dialog actions".
  Plan: "Restore the active Writer cell after explicit number formatting and history even if displayed text does not change. Preserve manual scrolling on cancellation and avoid changing passive number recognition or resize behavior."
  Verify Steps: "Compare SwEditShell SetTableBoxFormulaAttrs and SwCursorShell EndAction with Writer viewport requests. Verify a stationary text cell on later pages across dialog acceptance, cancellation and history in Chrome. Run targeted Writer number format and viewport or drag tests, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-12-29T19:30:31.775Z — VERIFY — ok

    By: CODER

    Note: Passed 47 targeted tests, 11 Chrome scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-29T19:30:31.127Z, excerpt_hash=sha256:0d01bf096f5bdaba1af405698dedc42205c0ae711da6ba260555a42a2233ba5d

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612291925-G9VBKG/blueprint/resolved-snapshot.json
    - old_digest: 9b824daa04b03a23bfeee4ececdf064a0d920ea2acd9cc6859cacee7d718ce33
    - current_digest: 9b824daa04b03a23bfeee4ececdf064a0d920ea2acd9cc6859cacee7d718ce33
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202612291925-G9VBKG

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202612291925-G9VBKG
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
    Command: node_modules/.bin/playwright test --config apps/office/playwright.G9VBKG.config.ts --workers=1 writer-viewport.spec.ts writer-native-table-tab.spec.ts --timeout=35000 -g "stationary cell after number formatting"
    Result: failed before implementation with anchor viewport ratio zero. After the fix the viewport passed. Corrected the initial expectation of retained 0.00 on nonnumeric text according to swtable.cxx and covered the retained text format separately.
    Command: cd apps/office && ../../node_modules/.bin/vite build
    Command: cd apps/office && npm run test:writer -- WriterTableNumberFormatDialog.test.tsx native-table-row-drag.test.ts native-table-traversal.test.ts --maxWorkers=1 --testTimeout=120000
    Command: node_modules/.bin/playwright test --config apps/office/playwright.G9VBKG.config.ts --workers=1 writer-viewport.spec.ts writer-native-table-tab.spec.ts --timeout=35000 -g "stationary cell after number formatting|same-size table changes|number format gallery|number format actions|red negative number"
    Command: git diff --check && node_modules/.bin/eslint apps/office/e2e/writer-viewport.spec.ts apps/office/src/sw/source/core/edit/edtab.ts apps/office/src/sw/source/core/frmedt/fetab.ts apps/office/src/sw/source/core/undo/untbl.numformat.ts apps/office/src/sw/source/uibase/wrtsh/wrtsh1.ts --max-warnings 0 && node_modules/.bin/prettier --check apps/office/e2e/writer-viewport.spec.ts apps/office/src/sw/source/core/edit/edtab.ts apps/office/src/sw/source/core/frmedt/fetab.ts apps/office/src/sw/source/core/undo/untbl.numformat.ts apps/office/src/sw/source/uibase/wrtsh/wrtsh1.ts
    Command: node -e 'const ts=require("typescript"), path=require("path"), cf=ts.readConfigFile("apps/office/tsconfig.json",ts.sys.readFile), config=ts.parseJsonConfigFileContent(cf.config,ts.sys,path.resolve("apps/office")), names=process.argv.slice(1).map(f=>path.resolve(f)), prog=ts.createProgram([...names,"apps/office/src/test/setup.ts",...config.fileNames.filter(x=>x.endsWith(".d.ts"))],{...config.options,types:[...config.options.types,"node"],noEmit:true}); for(const n of names){const f=prog.getSourceFile(n);for(const d of [...prog.getSyntacticDiagnostics(f),...prog.getSemanticDiagnostics(f)]){console.log(n,d.code,ts.flattenDiagnosticMessageText(d.messageText," "));process.exitCode=1}}' apps/office/e2e/writer-viewport.spec.ts apps/office/src/sw/source/core/edit/edtab.ts apps/office/src/sw/source/core/frmedt/fetab.ts apps/office/src/sw/source/core/undo/untbl.numformat.ts apps/office/src/sw/source/uibase/wrtsh/wrtsh1.ts
    Result: pass
    Evidence: Compared pinned edtab.cxx SetTableBoxFormulaAttrs, crsrsh.cxx EndAction and swtable.cxx built-in format removal. Verified stationary text on a later page after explicit changes, undo and redo, preserved manual scroll on Cancel and reopened format state.
    Scope: Explicit Writer table box commands and history. Automatic number recognition does not request this reveal. Temporary Chrome config copied from .agentplane/tmp/playwright.local.config.ts and removed.
id_source: "generated"
---
## Summary

Audit Writer viewport and focus after table edits and dialog actions

Check existing Writer table editing and dialog commands for focus or scroll jumps on long documents, compare with pinned view behavior and correct verified gaps.

## Scope

- In scope: Check existing Writer table editing and dialog commands for focus or scroll jumps on long documents, compare with pinned view behavior and correct verified gaps.
- Out of scope: unrelated refactors not required for "Audit Writer viewport and focus after table edits and dialog actions".

## Plan

Restore the active Writer cell after explicit number formatting and history even if displayed text does not change. Preserve manual scrolling on cancellation and avoid changing passive number recognition or resize behavior.

## Verify Steps

Compare SwEditShell SetTableBoxFormulaAttrs and SwCursorShell EndAction with Writer viewport requests. Verify a stationary text cell on later pages across dialog acceptance, cancellation and history in Chrome. Run targeted Writer number format and viewport or drag tests, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-12-29T19:30:31.775Z — VERIFY — ok

By: CODER

Note: Passed 47 targeted tests, 11 Chrome scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-29T19:30:31.127Z, excerpt_hash=sha256:0d01bf096f5bdaba1af405698dedc42205c0ae711da6ba260555a42a2233ba5d

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612291925-G9VBKG/blueprint/resolved-snapshot.json
- old_digest: 9b824daa04b03a23bfeee4ececdf064a0d920ea2acd9cc6859cacee7d718ce33
- current_digest: 9b824daa04b03a23bfeee4ececdf064a0d920ea2acd9cc6859cacee7d718ce33
- route_changed: no
- safe_command: agentplane blueprint snapshot 202612291925-G9VBKG

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202612291925-G9VBKG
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

Command: node_modules/.bin/playwright test --config apps/office/playwright.G9VBKG.config.ts --workers=1 writer-viewport.spec.ts writer-native-table-tab.spec.ts --timeout=35000 -g "stationary cell after number formatting"
Result: failed before implementation with anchor viewport ratio zero. After the fix the viewport passed. Corrected the initial expectation of retained 0.00 on nonnumeric text according to swtable.cxx and covered the retained text format separately.
Command: cd apps/office && ../../node_modules/.bin/vite build
Command: cd apps/office && npm run test:writer -- WriterTableNumberFormatDialog.test.tsx native-table-row-drag.test.ts native-table-traversal.test.ts --maxWorkers=1 --testTimeout=120000
Command: node_modules/.bin/playwright test --config apps/office/playwright.G9VBKG.config.ts --workers=1 writer-viewport.spec.ts writer-native-table-tab.spec.ts --timeout=35000 -g "stationary cell after number formatting|same-size table changes|number format gallery|number format actions|red negative number"
Command: git diff --check && node_modules/.bin/eslint apps/office/e2e/writer-viewport.spec.ts apps/office/src/sw/source/core/edit/edtab.ts apps/office/src/sw/source/core/frmedt/fetab.ts apps/office/src/sw/source/core/undo/untbl.numformat.ts apps/office/src/sw/source/uibase/wrtsh/wrtsh1.ts --max-warnings 0 && node_modules/.bin/prettier --check apps/office/e2e/writer-viewport.spec.ts apps/office/src/sw/source/core/edit/edtab.ts apps/office/src/sw/source/core/frmedt/fetab.ts apps/office/src/sw/source/core/undo/untbl.numformat.ts apps/office/src/sw/source/uibase/wrtsh/wrtsh1.ts
Command: node -e 'const ts=require("typescript"), path=require("path"), cf=ts.readConfigFile("apps/office/tsconfig.json",ts.sys.readFile), config=ts.parseJsonConfigFileContent(cf.config,ts.sys,path.resolve("apps/office")), names=process.argv.slice(1).map(f=>path.resolve(f)), prog=ts.createProgram([...names,"apps/office/src/test/setup.ts",...config.fileNames.filter(x=>x.endsWith(".d.ts"))],{...config.options,types:[...config.options.types,"node"],noEmit:true}); for(const n of names){const f=prog.getSourceFile(n);for(const d of [...prog.getSyntacticDiagnostics(f),...prog.getSemanticDiagnostics(f)]){console.log(n,d.code,ts.flattenDiagnosticMessageText(d.messageText," "));process.exitCode=1}}' apps/office/e2e/writer-viewport.spec.ts apps/office/src/sw/source/core/edit/edtab.ts apps/office/src/sw/source/core/frmedt/fetab.ts apps/office/src/sw/source/core/undo/untbl.numformat.ts apps/office/src/sw/source/uibase/wrtsh/wrtsh1.ts
Result: pass
Evidence: Compared pinned edtab.cxx SetTableBoxFormulaAttrs, crsrsh.cxx EndAction and swtable.cxx built-in format removal. Verified stationary text on a later page after explicit changes, undo and redo, preserved manual scroll on Cancel and reopened format state.
Scope: Explicit Writer table box commands and history. Automatic number recognition does not request this reveal. Temporary Chrome config copied from .agentplane/tmp/playwright.local.config.ts and removed.

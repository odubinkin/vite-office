---
id: "202612021050-DSH0A7"
title: "Connect Calc View options for worksheet window and visual aids"
result_summary: "Connected worksheet window controls, grid modes and application layout preferences"
status: "DONE"
priority: "med"
owner: "CODER"
revision: 10
origin:
  system: "manual"
depends_on:
  - "202612021033-8JDYH4"
tags:
  - "code"
verify: []
plan_approval:
  state: "approved"
  updated_at: "2026-12-02T10:50:21.658Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-12-02T10:56:49.964Z"
  updated_by: "CODER"
  note: "52 targeted scenarios passed, including the mounted Options workflow, ODS/profile/Worker checks and the existing native grid import test port. Typecheck, scoped formatting and lint, JSDoc, inventory, module, size and routing gates passed."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-12-02T10:56:50.703Z"
  updated_by: "EVALUATOR"
  note: "Calc worksheet options reach actual view behavior and the owning document or profile."
  evaluated_sha: "7337e288d9b8d2386443ae45bf9623b8cfaaab10"
  blueprint_digest: "99f70d4759d209151e7b8080a7c990ae9e6162ee638f88928a5fff04a53d4fa4"
  evidence_refs:
    - ".agentplane/tasks/202612021050-DSH0A7/README.md"
    - ".agentplane/tasks/202612021050-DSH0A7/quality/20261202-105650703-recovery-context/quality-report.json"
    - ".agentplane/tasks/202612021050-DSH0A7/quality/20261202-105650703-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202612021050-DSH0A7/quality/20261202-105650703-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202612021050-DSH0A7/blueprint/resolved-snapshot.json"
    - "output/calc-next/DSH0A7-final-tests.log"
    - "output/calc-next/DSH0A7-upstream.log"
    - "output/calc-next/DSH0A7-final-inventory.log"
  findings:
    - "Native grid mode switching and window flags apply through the real options workflow. Mounted and persistence tests passed. Evidence records the CSS scrollbar and pointer bounds."
commit:
  hash: "7337e288d9b8d2386443ae45bf9623b8cfaaab10"
  message: "🧩 DSH0A7 code: connect worksheet window and visual aids options"
comments:
  -
    author: "CODER"
    body: "Start: connect the worksheet window and visual aids groups to existing Calc options."
  -
    author: "CODER"
    body: "Verified: connected the Calc View window and visual aid controls with 52 passing targeted scenarios."
events:
  -
    type: "status"
    at: "2026-12-02T10:50:22.240Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: connect the worksheet window and visual aids groups to existing Calc options."
  -
    type: "verify"
    at: "2026-12-02T10:56:49.964Z"
    author: "CODER"
    state: "ok"
    note: "52 targeted scenarios passed, including the mounted Options workflow, ODS/profile/Worker checks and the existing native grid import test port. Typecheck, scoped formatting and lint, JSDoc, inventory, module, size and routing gates passed."
  -
    type: "status"
    at: "2026-12-02T10:57:58.163Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: connected the Calc View window and visual aid controls with 52 passing targeted scenarios."
doc_version: 3
doc_updated_at: "2026-12-02T10:57:58.164Z"
doc_updated_by: "CODER"
description: "Extend the native Calc View page with existing sheet window and visual aide owners. Wire header, sheet tabs, outline, scrollbars, page breaks, pointer and grid modes to actual worksheet rendering, with native draft and persistence ownership."
sections:
  Summary: |-
    Connect Calc View options for worksheet window and visual aids

    Extend the native Calc View page with existing sheet window and visual aide owners. Wire header, sheet tabs, outline, scrollbars, page breaks, pointer and grid modes to actual worksheet rendering, with native draft and persistence ownership.
  Scope: |-
    - In scope: Extend the native Calc View page with existing sheet window and visual aide owners. Wire header, sheet tabs, outline, scrollbars, page breaks, pointer and grid modes to actual worksheet rendering, with native draft and persistence ownership.
    - Out of scope: unrelated refactors not required for "Connect Calc View options for worksheet window and visual aids".
  Plan: "Use ScTpViewItem and ScViewOptions for source Window and Visual Aids controls, cell surface CSS rendering, and native profile versus ODF property ownership. Extend Calc workflow/profile adapters and Worker record fields as needed. Port focused source-driven tests and register provenance for affected modules."
  Verify Steps: "Confirm native tpview groups, grid selector mapping, saved/accepted/reset lifecycle and layout flags. Mount Calc Options to exercise real grid mode, headers, tabs, outline, page breaks, scrollbars and pointer, and check native ODF view flags and profile fallback through Worker/session boundaries. Run only affected options, view/render and ODS tests plus office typecheck and scoped repository/registry checks."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-12-02T10:56:49.964Z — VERIFY — ok

    By: CODER

    Note: 52 targeted scenarios passed, including the mounted Options workflow, ODS/profile/Worker checks and the existing native grid import test port. Typecheck, scoped formatting and lint, JSDoc, inventory, module, size and routing gates passed.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-02T10:56:49.346Z, excerpt_hash=sha256:a0e136d3b048fcd6dc21127d3aadb12d4e735b52d2c4c7ac0176c0007f542b17

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office-calc/.agentplane/tasks/202612021050-DSH0A7/blueprint/resolved-snapshot.json
    - old_digest: 99f70d4759d209151e7b8080a7c990ae9e6162ee638f88928a5fff04a53d4fa4
    - current_digest: 99f70d4759d209151e7b8080a7c990ae9e6162ee638f88928a5fff04a53d4fa4
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202612021050-DSH0A7

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202612021050-DSH0A7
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
    - Command: `cd apps/office && DEBUG_PRINT_LIMIT=800 ../../node_modules/.bin/vitest run -c ../../output/calc-next/vitest.GE34WV.config.ts --project calc --maxWorkers 1 src/sc/browser/presentation/calc-{options,view-options,page-breaks,outline-window,pane-commands,color,boundary-controls}.test.tsx src/sc/source/ui/view/view-options.test.ts src/sc/source/filter/xml/ods-document-configuration.test.ts src/sc/browser/filter/xml/ods-worker-boundaries.test.ts`
    - Result: pass.
    - Evidence: 51 passed in 10 files. The mounted View test exercises the source Window and Visual Aids groups and grid choices, staged edits and reset, headers, sheet tabs and grid paint, then exercises real ODS reopen, Worker transfer and application profile reload.
    - Scope: Calc options, sheet rendering, pane commands, border and color behavior, and ODS serialization.

    - Command: `cd apps/office && ../../node_modules/.bin/vitest run -c ../../output/calc-next/vitest.GE34WV.config.ts --project calc --maxWorkers 1 src/sc/source/ui/view/viewdata.settings.test.ts -t "uses the interactive Excel grid defaults"`
    - Result: pass.
    - Evidence: The existing port of `test_tdf126541_GridVisibilityImportXlsx` passed. Fourteen unrelated cases were excluded by the selector.
    - Scope: Native distinction between imported global grid visibility and per-sheet XLSX visibility.

    - Command: `npm run typecheck --workspace @vite-office/office`, `git diff --check`, `node .agentplane/policy/check-routing.mjs`, `npm run check:dependencies`, `npm run check:file-size`, scoped Prettier, ESLint and JSDoc, and Calc registry and scoped provenance/semantics checks.
    - Result: pass.
    - Evidence: Calc registry reports zero semantic violations. Eleven runtime owner records have validated source provenance, and 12 authored code files pass scoped JSDoc.
    - Scope: Changed code, browser CSS, documentation and registry records.

    The initial Calc run reported missing View page imports. The source imports were fixed and all affected tests were rerun. CALC-940 describes the pinned source's highlighting toggle fall-through into the formula-display flag. Those highlighting controls remain outside this slice. The browser crosshair represents the themed pointer. Independent scrollbar styling uses the WebKit scrollbar API and both axes can be hidden together with the standard property.

    - Skipped: Full workspace suite.
    - Reason: User directs affected tests only because a full run overloads the workstation.
    - Risk: The verification excludes unrelated suites.
    - Approval: Active goal instructions.
id_source: "generated"
---
## Summary

Connect Calc View options for worksheet window and visual aids

Extend the native Calc View page with existing sheet window and visual aide owners. Wire header, sheet tabs, outline, scrollbars, page breaks, pointer and grid modes to actual worksheet rendering, with native draft and persistence ownership.

## Scope

- In scope: Extend the native Calc View page with existing sheet window and visual aide owners. Wire header, sheet tabs, outline, scrollbars, page breaks, pointer and grid modes to actual worksheet rendering, with native draft and persistence ownership.
- Out of scope: unrelated refactors not required for "Connect Calc View options for worksheet window and visual aids".

## Plan

Use ScTpViewItem and ScViewOptions for source Window and Visual Aids controls, cell surface CSS rendering, and native profile versus ODF property ownership. Extend Calc workflow/profile adapters and Worker record fields as needed. Port focused source-driven tests and register provenance for affected modules.

## Verify Steps

Confirm native tpview groups, grid selector mapping, saved/accepted/reset lifecycle and layout flags. Mount Calc Options to exercise real grid mode, headers, tabs, outline, page breaks, scrollbars and pointer, and check native ODF view flags and profile fallback through Worker/session boundaries. Run only affected options, view/render and ODS tests plus office typecheck and scoped repository/registry checks.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-12-02T10:56:49.964Z — VERIFY — ok

By: CODER

Note: 52 targeted scenarios passed, including the mounted Options workflow, ODS/profile/Worker checks and the existing native grid import test port. Typecheck, scoped formatting and lint, JSDoc, inventory, module, size and routing gates passed.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-02T10:56:49.346Z, excerpt_hash=sha256:a0e136d3b048fcd6dc21127d3aadb12d4e735b52d2c4c7ac0176c0007f542b17

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office-calc/.agentplane/tasks/202612021050-DSH0A7/blueprint/resolved-snapshot.json
- old_digest: 99f70d4759d209151e7b8080a7c990ae9e6162ee638f88928a5fff04a53d4fa4
- current_digest: 99f70d4759d209151e7b8080a7c990ae9e6162ee638f88928a5fff04a53d4fa4
- route_changed: no
- safe_command: agentplane blueprint snapshot 202612021050-DSH0A7

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202612021050-DSH0A7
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

- Command: `cd apps/office && DEBUG_PRINT_LIMIT=800 ../../node_modules/.bin/vitest run -c ../../output/calc-next/vitest.GE34WV.config.ts --project calc --maxWorkers 1 src/sc/browser/presentation/calc-{options,view-options,page-breaks,outline-window,pane-commands,color,boundary-controls}.test.tsx src/sc/source/ui/view/view-options.test.ts src/sc/source/filter/xml/ods-document-configuration.test.ts src/sc/browser/filter/xml/ods-worker-boundaries.test.ts`
- Result: pass.
- Evidence: 51 passed in 10 files. The mounted View test exercises the source Window and Visual Aids groups and grid choices, staged edits and reset, headers, sheet tabs and grid paint, then exercises real ODS reopen, Worker transfer and application profile reload.
- Scope: Calc options, sheet rendering, pane commands, border and color behavior, and ODS serialization.

- Command: `cd apps/office && ../../node_modules/.bin/vitest run -c ../../output/calc-next/vitest.GE34WV.config.ts --project calc --maxWorkers 1 src/sc/source/ui/view/viewdata.settings.test.ts -t "uses the interactive Excel grid defaults"`
- Result: pass.
- Evidence: The existing port of `test_tdf126541_GridVisibilityImportXlsx` passed. Fourteen unrelated cases were excluded by the selector.
- Scope: Native distinction between imported global grid visibility and per-sheet XLSX visibility.

- Command: `npm run typecheck --workspace @vite-office/office`, `git diff --check`, `node .agentplane/policy/check-routing.mjs`, `npm run check:dependencies`, `npm run check:file-size`, scoped Prettier, ESLint and JSDoc, and Calc registry and scoped provenance/semantics checks.
- Result: pass.
- Evidence: Calc registry reports zero semantic violations. Eleven runtime owner records have validated source provenance, and 12 authored code files pass scoped JSDoc.
- Scope: Changed code, browser CSS, documentation and registry records.

The initial Calc run reported missing View page imports. The source imports were fixed and all affected tests were rerun. CALC-940 describes the pinned source's highlighting toggle fall-through into the formula-display flag. Those highlighting controls remain outside this slice. The browser crosshair represents the themed pointer. Independent scrollbar styling uses the WebKit scrollbar API and both axes can be hidden together with the standard property.

- Skipped: Full workspace suite.
- Reason: User directs affected tests only because a full run overloads the workstation.
- Risk: The verification excludes unrelated suites.
- Approval: Active goal instructions.

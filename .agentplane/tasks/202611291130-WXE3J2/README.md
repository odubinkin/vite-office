---
id: "202611291130-WXE3J2"
title: "Connect Calc Delete Sheet command and grouped tab history"
result_summary: "Connected native Remove in the Sheet menu and tab popup, implemented the conditional dialog and typed Index, and restored grouped sheets and reference state in one history operation."
status: "DONE"
priority: "med"
owner: "CODER"
revision: 9
origin:
  system: "manual"
depends_on:
  - "202611291112-VGX1N7"
tags:
  - "code"
verify:
  - "Port the relevant native calcSheetDelete.py interactions; verify empty and occupied sheets, selected groups, typed Index, protected state, reference and ODS restoration with one worker and standard Calc static checks."
plan_approval:
  state: "approved"
  updated_at: "2026-11-29T11:31:00.131Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-11-29T11:45:11.710Z"
  updated_by: "CODER"
  note: "14 affected Vitest files and 100 tests passed with one worker. Office types, diff, formatting, scoped lint and JSDoc, routing, dependencies, file size, pinned Calc provenance and inventory passed with zero semantic violations."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-11-29T11:45:23.406Z"
  updated_by: "EVALUATOR"
  note: "Native Remove, its confirmation and grouped history work through Calc menus and typed commands."
  evaluated_sha: "bae29ae392cebec0ad90feac055ca79629a9fea3"
  blueprint_digest: "58a7980565d79423aef5208e170bd55eb946d12d8021284c4d213c31d928090c"
  evidence_refs:
    - ".agentplane/tasks/202611291130-WXE3J2/README.md"
    - ".agentplane/tasks/202611291130-WXE3J2/quality/20261129-114523406-recovery-context/quality-report.json"
    - ".agentplane/tasks/202611291130-WXE3J2/quality/20261129-114523406-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202611291130-WXE3J2/quality/20261129-114523406-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202611291130-WXE3J2/blueprint/resolved-snapshot.json"
    - "14 affected Vitest files, 100 tests; Office types; scoped style; Calc pinned provenance and inventory; routing, dependencies and file size"
  findings:
    - "Sheet deletion restores sparse data, protection, layout, cross-sheet references and the active tab in one action. The unrepresented pivot warning is outside approved scope."
commit:
  hash: "bae29ae392cebec0ad90feac055ca79629a9fea3"
  message: "🧩 WXE3J2 code: connect Calc Delete Sheet and grouped history"
comments:
  -
    author: "CODER"
    body: "Start: bind Remove to native grouped sheet deletion with confirmation and original reference history."
  -
    author: "CODER"
    body: "Verified: 100 tests in 14 affected files passed with one worker. Office types, scoped style, policy, Calc pinned provenance and inventory passed."
events:
  -
    type: "status"
    at: "2026-11-29T11:31:00.717Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: bind Remove to native grouped sheet deletion with confirmation and original reference history."
  -
    type: "verify"
    at: "2026-11-29T11:45:11.710Z"
    author: "CODER"
    state: "ok"
    note: "14 affected Vitest files and 100 tests passed with one worker. Office types, diff, formatting, scoped lint and JSDoc, routing, dependencies, file size, pinned Calc provenance and inventory passed with zero semantic violations."
  -
    type: "status"
    at: "2026-11-29T11:47:01.040Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: 100 tests in 14 affected files passed with one worker. Office types, scoped style, policy, Calc pinned provenance and inventory passed."
doc_version: 3
doc_updated_at: "2026-11-29T11:47:01.040Z"
doc_updated_by: "CODER"
description: "Route native Remove from the Sheet menu and tab context menu. Implement original conditional confirmation, one-based Index, selection and protected sheet rules, and multi-tab undo and reference restoration building on the existing single-tab owner."
sections:
  Summary: |-
    Connect Calc Delete Sheet command and grouped tab history

    Route native Remove from the Sheet menu and tab context menu. Implement original conditional confirmation, one-based Index, selection and protected sheet rules, and multi-tab undo and reference restoration building on the existing single-tab owner.
  Scope: |-
    - In scope: Route native Remove from the Sheet menu and tab context menu. Implement original conditional confirmation, one-based Index, selection and protected sheet rules, and multi-tab undo and reference restoration building on the existing single-tab owner.
    - Out of scope: unrelated refactors not required for "Connect Calc Delete Sheet command and grouped tab history".
  Plan: "Connect Remove to the native Select/Index command state, sparse content/visible attributes confirmation, and sheet menu and tab popup. Extend the existing ScUndoDeleteTab and its reference owner to vector deletion and a single undo entry. Restore ranged state and selected work area and preserve the separate native single-sheet scenario behavior, charted through the original view and document boundaries. Verify source tests for empty, populated, grouped and many-sheet deletion and add critical protected and cross-sheet reference cases. Update source provenance and suspected issues. Pivot warning remains outside scope unless an existing pivot model is present."
  Verify Steps: "Run affected Calc Vitest suites with one worker for typed Index, modal confirm and cancellation, empty and visibly formatted sheets, group deletion and history, visible sheet admission, protected state, formula references and ODS. Run Office types, scoped Prettier, ESLint and JSDoc, routing, dependencies, file size, Calc inventory and pinned provenance."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-11-29T11:45:11.710Z — VERIFY — ok

    By: CODER

    Note: 14 affected Vitest files and 100 tests passed with one worker. Office types, diff, formatting, scoped lint and JSDoc, routing, dependencies, file size, pinned Calc provenance and inventory passed with zero semantic violations.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-11-29T11:44:59.643Z, excerpt_hash=sha256:824d5a5b321f72325743f08722a4f648268e8814747fb51e795f3d3992f074bb

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office-calc/.agentplane/tasks/202611291130-WXE3J2/blueprint/resolved-snapshot.json
    - old_digest: 58a7980565d79423aef5208e170bd55eb946d12d8021284c4d213c31d928090c
    - current_digest: 58a7980565d79423aef5208e170bd55eb946d12d8021284c4d213c31d928090c
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202611291130-WXE3J2

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202611291130-WXE3J2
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
    - Command: `cd apps/office && ../../node_modules/.bin/vitest run -c ../../output/calc-next/vitest.GE34WV.config.ts --project calc --maxWorkers 1 --testTimeout 120000 --reporter verbose src/sc/browser/presentation/{calc-sheet-delete,calc-sheet-popup,calc-sheet-tab-dialogs,calc-scenarios,calc-sheet-rename,calc-workbench,calc-cut,calc-sheet-outline}.test.tsx src/sc/browser/controller/calc-view-controller.test.ts src/sc/source/core/data/{clipboard-undo-copy,reference-protocol,document.sheet-names}.test.ts src/sc/source/filter/xml/{ods-what-if,ods-database-ranges}.test.ts`
      Result: pass.
      Evidence: 100 tests across 14 affected files passed in one worker.
      Scope: Native Remove menus and request, empty and formatted sheets, modal branches, protection, grouped history, cross-sheet references, ODS, and adjacent view operations.
    - Command: `npm run typecheck --workspace @vite-office/office`
      Result: pass.
      Evidence: TypeScript completed without errors.
      Scope: Office TypeScript workspace.
    - Command: `git diff --check && xargs node_modules/.bin/prettier --check < output/calc-next/WXE3J2-paths.txt && xargs node_modules/.bin/eslint < output/calc-next/WXE3J2-source-paths.txt && node output/calc-next/WXE3J2-jsdoc.mjs`
      Result: pass.
      Evidence: Diff check, Prettier, ESLint and scoped JSDoc passed.
      Scope: Changed source and registry paths.
    - Command: `node .agentplane/policy/check-routing.mjs && npm run check:dependencies && npm run check:file-size`
      Result: pass.
      Evidence: Routing, dependency rules and file sizes passed.
      Scope: Repository policy and source boundaries.
    - Command: `node_modules/.bin/tsx output/calc-next/WXE3J2-provenance.ts && node_modules/.bin/tsx output/calc-next/WXE3J2-semantics.ts && npm run inventory:parity:calc`
      Result: pass.
      Evidence: Pinned evidence passed for 16 runtime records. Registry inspection reported zero semantic violations.
      Scope: Calc contracts, capability evidence and provenance.

    The single populated-sheet test exposed a redo notification arriving before the active tab was restored. The browser now reconciles structural tab history before the document shell broadcasts the change. This preserves a valid selection during synchronous command-state queries.

    CALC-932 and CALC-933 record the upstream hidden survivor and protection behavior. The native pivot-table-specific prompt depends on a pivot model outside this slice.
id_source: "generated"
---
## Summary

Connect Calc Delete Sheet command and grouped tab history

Route native Remove from the Sheet menu and tab context menu. Implement original conditional confirmation, one-based Index, selection and protected sheet rules, and multi-tab undo and reference restoration building on the existing single-tab owner.

## Scope

- In scope: Route native Remove from the Sheet menu and tab context menu. Implement original conditional confirmation, one-based Index, selection and protected sheet rules, and multi-tab undo and reference restoration building on the existing single-tab owner.
- Out of scope: unrelated refactors not required for "Connect Calc Delete Sheet command and grouped tab history".

## Plan

Connect Remove to the native Select/Index command state, sparse content/visible attributes confirmation, and sheet menu and tab popup. Extend the existing ScUndoDeleteTab and its reference owner to vector deletion and a single undo entry. Restore ranged state and selected work area and preserve the separate native single-sheet scenario behavior, charted through the original view and document boundaries. Verify source tests for empty, populated, grouped and many-sheet deletion and add critical protected and cross-sheet reference cases. Update source provenance and suspected issues. Pivot warning remains outside scope unless an existing pivot model is present.

## Verify Steps

Run affected Calc Vitest suites with one worker for typed Index, modal confirm and cancellation, empty and visibly formatted sheets, group deletion and history, visible sheet admission, protected state, formula references and ODS. Run Office types, scoped Prettier, ESLint and JSDoc, routing, dependencies, file size, Calc inventory and pinned provenance.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-11-29T11:45:11.710Z — VERIFY — ok

By: CODER

Note: 14 affected Vitest files and 100 tests passed with one worker. Office types, diff, formatting, scoped lint and JSDoc, routing, dependencies, file size, pinned Calc provenance and inventory passed with zero semantic violations.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-11-29T11:44:59.643Z, excerpt_hash=sha256:824d5a5b321f72325743f08722a4f648268e8814747fb51e795f3d3992f074bb

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office-calc/.agentplane/tasks/202611291130-WXE3J2/blueprint/resolved-snapshot.json
- old_digest: 58a7980565d79423aef5208e170bd55eb946d12d8021284c4d213c31d928090c
- current_digest: 58a7980565d79423aef5208e170bd55eb946d12d8021284c4d213c31d928090c
- route_changed: no
- safe_command: agentplane blueprint snapshot 202611291130-WXE3J2

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202611291130-WXE3J2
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

- Command: `cd apps/office && ../../node_modules/.bin/vitest run -c ../../output/calc-next/vitest.GE34WV.config.ts --project calc --maxWorkers 1 --testTimeout 120000 --reporter verbose src/sc/browser/presentation/{calc-sheet-delete,calc-sheet-popup,calc-sheet-tab-dialogs,calc-scenarios,calc-sheet-rename,calc-workbench,calc-cut,calc-sheet-outline}.test.tsx src/sc/browser/controller/calc-view-controller.test.ts src/sc/source/core/data/{clipboard-undo-copy,reference-protocol,document.sheet-names}.test.ts src/sc/source/filter/xml/{ods-what-if,ods-database-ranges}.test.ts`
  Result: pass.
  Evidence: 100 tests across 14 affected files passed in one worker.
  Scope: Native Remove menus and request, empty and formatted sheets, modal branches, protection, grouped history, cross-sheet references, ODS, and adjacent view operations.
- Command: `npm run typecheck --workspace @vite-office/office`
  Result: pass.
  Evidence: TypeScript completed without errors.
  Scope: Office TypeScript workspace.
- Command: `git diff --check && xargs node_modules/.bin/prettier --check < output/calc-next/WXE3J2-paths.txt && xargs node_modules/.bin/eslint < output/calc-next/WXE3J2-source-paths.txt && node output/calc-next/WXE3J2-jsdoc.mjs`
  Result: pass.
  Evidence: Diff check, Prettier, ESLint and scoped JSDoc passed.
  Scope: Changed source and registry paths.
- Command: `node .agentplane/policy/check-routing.mjs && npm run check:dependencies && npm run check:file-size`
  Result: pass.
  Evidence: Routing, dependency rules and file sizes passed.
  Scope: Repository policy and source boundaries.
- Command: `node_modules/.bin/tsx output/calc-next/WXE3J2-provenance.ts && node_modules/.bin/tsx output/calc-next/WXE3J2-semantics.ts && npm run inventory:parity:calc`
  Result: pass.
  Evidence: Pinned evidence passed for 16 runtime records. Registry inspection reported zero semantic violations.
  Scope: Calc contracts, capability evidence and provenance.

The single populated-sheet test exposed a redo notification arriving before the active tab was restored. The browser now reconciles structural tab history before the document shell broadcasts the change. This preserves a valid selection during synchronous command-state queries.

CALC-932 and CALC-933 record the upstream hidden survivor and protection behavior. The native pivot-table-specific prompt depends on a pivot model outside this slice.

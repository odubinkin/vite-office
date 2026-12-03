---
id: "202612031001-0B3GZG"
title: "Connect the Calc Functions sidebar and native function insertion"
result_summary: "Connected the native Calc Functions sidebar and the editor function insertion command."
status: "DONE"
priority: "med"
owner: "CODER"
revision: 8
origin:
  system: "manual"
depends_on:
  - "202612030928-R504PR"
tags:
  - "calc"
task_kind: "code"
mutation_scope: "code"
verify:
  - "Exercise the View menu, Functions rail, keyboard search, focus and formula insertion in Chromium."
  - "Run focused Calc sidebar, formula editing, formula wizard, command and shared SidebarDeck tests."
  - "Run office typecheck, scoped ESLint, formatting, JSDoc, module boundaries, file size, provenance and git diff checks."
plan_approval:
  state: "approved"
  updated_at: "2026-12-03T10:01:45.458Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-12-03T10:14:57.233Z"
  updated_by: "CODER"
  note: "110 targeted Calc and shared tests passed. Chromium verified both edit surfaces, menu and deck activation, exact placeholder selection, keyboard search and focus. Typecheck, lint, format, JSDoc, boundaries, file size, provenance and diff checks passed."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-12-03T10:14:59.326Z"
  updated_by: "EVALUATOR"
  note: "The native Functions sidebar and its Sfx template insertion meet the approved Calc scope."
  evaluated_sha: "01b5fe80fd6985db7e68c319335fa85916cdbb52"
  blueprint_digest: "2191b2ff525ac393a18ce7e943a531b1f1c48181b8d2a1fbd4c542672bea2bf4"
  evidence_refs:
    - ".agentplane/tasks/202612031001-0B3GZG/README.md"
    - ".agentplane/tasks/202612031001-0B3GZG/quality/20261203-101459326-recovery-context/quality-report.json"
    - ".agentplane/tasks/202612031001-0B3GZG/quality/20261203-101459326-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202612031001-0B3GZG/quality/20261203-101459326-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202612031001-0B3GZG/blueprint/resolved-snapshot.json"
    - "output/calc-next/0B3GZG-verified-calc.log"
    - "output/calc-next/0B3GZG-shared.log"
    - "output/calc-next/0B3GZG-chromium.log"
  findings:
    - "The native catalog, required argument stop rule and independent parenthesis tracking are preserved for represented functions. Chromium covers document focus and selection in both editors."
commit:
  hash: "01b5fe80fd6985db7e68c319335fa85916cdbb52"
  message: "✨ 0B3GZG calc: connect the Functions sidebar and native insertion"
comments:
  -
    author: "CODER"
    body: "Start: connect native Function List sidebar and function template insertion."
  -
    author: "CODER"
    body: "Verified: 110 focused tests, Chromium in both editors, and repository checks passed."
events:
  -
    type: "status"
    at: "2026-12-03T10:02:10.133Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: connect native Function List sidebar and function template insertion."
  -
    type: "verify"
    at: "2026-12-03T10:14:57.233Z"
    author: "CODER"
    state: "ok"
    note: "110 targeted Calc and shared tests passed. Chromium verified both edit surfaces, menu and deck activation, exact placeholder selection, keyboard search and focus. Typecheck, lint, format, JSDoc, boundaries, file size, provenance and diff checks passed."
  -
    type: "status"
    at: "2026-12-03T10:16:12.803Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: 110 focused tests, Chromium in both editors, and repository checks passed."
doc_version: 3
doc_updated_at: "2026-12-03T10:16:12.803Z"
doc_updated_by: "CODER"
description: "Expose the existing Calc function catalog in the pinned Functions sidebar. Connect the View menu and deck rail, native search, favorites and recent functions, and SID_INS_FUNCTION argument placeholder insertion into the active editor."
sections:
  Summary: |-
    Connect the Calc Functions sidebar and native function insertion

    Expose the existing Calc function catalog in the pinned Functions sidebar. Connect the View menu and deck rail, native search, favorites and recent functions, and SID_INS_FUNCTION argument placeholder insertion into the active editor.
  Scope: |-
    - In scope: Expose the existing Calc function catalog in the pinned Functions sidebar. Connect the View menu and deck rail, native search, favorites and recent functions, and SID_INS_FUNCTION argument placeholder insertion into the active editor.
    - Out of scope: unrelated refactors not required for "Connect the Calc Functions sidebar and native function insertion".
  Plan: "Connect the pinned ScFunctionsDeck and ScFunctionsPanel through the existing Sfx Sidebar rail and View > Function List. Reuse the Calc function catalog, native search, favorites and recent-function options. Preserve the separate panel category and search keyboard ownership. Route selected function insertion through the original SID_INS_FUNCTION semantics, including native argument placeholders, selection and editor focus. Preserve the Wizard, Navigator and Writer deck behavior and verify with focused browser, formula and source checks."
  Verify Steps: |-
    PLANNER fallback scaffold for "Connect the Calc Functions sidebar and native function insertion". Replace with task-specific acceptance checks when PLANNER context is available.

    1. Review the requested outcome for "Connect the Calc Functions sidebar and native function insertion". Expected: the visible result matches ## Summary and stays inside approved scope.
    2. Run the most relevant validation step for this task. Expected: it succeeds without unexpected regressions in touched behavior.
    3. Compare the final result against ## Scope and record any residual follow-up in ## Findings. Expected: open edges are explicit rather than implicit.
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-12-03T10:14:57.233Z — VERIFY — ok

    By: CODER

    Note: 110 targeted Calc and shared tests passed. Chromium verified both edit surfaces, menu and deck activation, exact placeholder selection, keyboard search and focus. Typecheck, lint, format, JSDoc, boundaries, file size, provenance and diff checks passed.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-03T10:14:55.874Z, excerpt_hash=sha256:e963e84ac6a0df7bdaa7e3c48af5e7a26c33adf70e33164380a150e80f08630f

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office-calc/.agentplane/tasks/202612031001-0B3GZG/blueprint/resolved-snapshot.json
    - old_digest: 2191b2ff525ac393a18ce7e943a531b1f1c48181b8d2a1fbd4c542672bea2bf4
    - current_digest: 2191b2ff525ac393a18ce7e943a531b1f1c48181b8d2a1fbd4c542672bea2bf4
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202612031001-0B3GZG

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202612031001-0B3GZG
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
    - Command `vitest run --config ../../output/calc-next/XDPBX1-vitest.config.ts` with the eight affected Calc presenter, extension, reference and input test files. Result pass. Evidence 38 cases passed. The final Functions sidebar file was also rerun with five passing cases after the tree keyboard and pointer refinement.
    - Command `vitest run --config vitest.shared.config.ts src/sfx2/browser/presentation/{SidebarDeck,SidebarDeck-scroll}.test.tsx src/unotools/source/i18n/textsearch-helpers.test.ts --testTimeout=90000 --maxWorkers=1`. Result pass. Evidence 72 cases across shared docking and the native weighted-search implementation.
    - Command `npm run dev --workspace @vite-office/office -- --host 127.0.0.1 --port 4178 --strictPort` with Chromium keyboard and pointer verification. Result pass. Evidence the View command focused search, Enter inserted SQRT and selected Number inline, the entered value evaluated to 3, deck switching preserved search, Escape returned focus, and double-click inserted PI() into the active formula-line selection and restored its focus.
    - Command `npm run typecheck --workspace @vite-office/office -- --incremental` with scoped ESLint, Prettier and JSDoc, module boundaries, authored file size, provenance and whitespace checks. Result pass. Evidence 13 source files, 12 runtime/provenance records, and 33 resolved capability markers.
    - The Functions sidebar exposes the represented catalog, including the shared application recents and favorites. Its Help button follows the current browser dialogs' disabled desktop Help-provider state.
id_source: "generated"
---
## Summary

Connect the Calc Functions sidebar and native function insertion

Expose the existing Calc function catalog in the pinned Functions sidebar. Connect the View menu and deck rail, native search, favorites and recent functions, and SID_INS_FUNCTION argument placeholder insertion into the active editor.

## Scope

- In scope: Expose the existing Calc function catalog in the pinned Functions sidebar. Connect the View menu and deck rail, native search, favorites and recent functions, and SID_INS_FUNCTION argument placeholder insertion into the active editor.
- Out of scope: unrelated refactors not required for "Connect the Calc Functions sidebar and native function insertion".

## Plan

Connect the pinned ScFunctionsDeck and ScFunctionsPanel through the existing Sfx Sidebar rail and View > Function List. Reuse the Calc function catalog, native search, favorites and recent-function options. Preserve the separate panel category and search keyboard ownership. Route selected function insertion through the original SID_INS_FUNCTION semantics, including native argument placeholders, selection and editor focus. Preserve the Wizard, Navigator and Writer deck behavior and verify with focused browser, formula and source checks.

## Verify Steps

PLANNER fallback scaffold for "Connect the Calc Functions sidebar and native function insertion". Replace with task-specific acceptance checks when PLANNER context is available.

1. Review the requested outcome for "Connect the Calc Functions sidebar and native function insertion". Expected: the visible result matches ## Summary and stays inside approved scope.
2. Run the most relevant validation step for this task. Expected: it succeeds without unexpected regressions in touched behavior.
3. Compare the final result against ## Scope and record any residual follow-up in ## Findings. Expected: open edges are explicit rather than implicit.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-12-03T10:14:57.233Z — VERIFY — ok

By: CODER

Note: 110 targeted Calc and shared tests passed. Chromium verified both edit surfaces, menu and deck activation, exact placeholder selection, keyboard search and focus. Typecheck, lint, format, JSDoc, boundaries, file size, provenance and diff checks passed.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-03T10:14:55.874Z, excerpt_hash=sha256:e963e84ac6a0df7bdaa7e3c48af5e7a26c33adf70e33164380a150e80f08630f

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office-calc/.agentplane/tasks/202612031001-0B3GZG/blueprint/resolved-snapshot.json
- old_digest: 2191b2ff525ac393a18ce7e943a531b1f1c48181b8d2a1fbd4c542672bea2bf4
- current_digest: 2191b2ff525ac393a18ce7e943a531b1f1c48181b8d2a1fbd4c542672bea2bf4
- route_changed: no
- safe_command: agentplane blueprint snapshot 202612031001-0B3GZG

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202612031001-0B3GZG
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

- Command `vitest run --config ../../output/calc-next/XDPBX1-vitest.config.ts` with the eight affected Calc presenter, extension, reference and input test files. Result pass. Evidence 38 cases passed. The final Functions sidebar file was also rerun with five passing cases after the tree keyboard and pointer refinement.
- Command `vitest run --config vitest.shared.config.ts src/sfx2/browser/presentation/{SidebarDeck,SidebarDeck-scroll}.test.tsx src/unotools/source/i18n/textsearch-helpers.test.ts --testTimeout=90000 --maxWorkers=1`. Result pass. Evidence 72 cases across shared docking and the native weighted-search implementation.
- Command `npm run dev --workspace @vite-office/office -- --host 127.0.0.1 --port 4178 --strictPort` with Chromium keyboard and pointer verification. Result pass. Evidence the View command focused search, Enter inserted SQRT and selected Number inline, the entered value evaluated to 3, deck switching preserved search, Escape returned focus, and double-click inserted PI() into the active formula-line selection and restored its focus.
- Command `npm run typecheck --workspace @vite-office/office -- --incremental` with scoped ESLint, Prettier and JSDoc, module boundaries, authored file size, provenance and whitespace checks. Result pass. Evidence 13 source files, 12 runtime/provenance records, and 33 resolved capability markers.
- The Functions sidebar exposes the represented catalog, including the shared application recents and favorites. Its Help button follows the current browser dialogs' disabled desktop Help-provider state.

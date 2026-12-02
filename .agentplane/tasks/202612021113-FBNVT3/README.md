---
id: "202612021113-FBNVT3"
title: "Connect Calc standard, extending and adding selection modes"
result_summary: "Connected native Calc selection modes, cursor actions and status shortcuts"
status: "DONE"
priority: "med"
owner: "CODER"
revision: 9
origin:
  system: "manual"
depends_on:
  - "202612021059-DPDSN7"
tags:
  - "code"
verify: []
plan_approval:
  state: "approved"
  updated_at: "2026-12-02T11:13:58.672Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-12-02T11:21:22.287Z"
  updated_by: "CODER"
  note: "66 targeted scenarios passed; 13 directly affected presentation cases passed again on the final focus behavior. Native mode slot, keyboard, pointer, formula reference and sheet reset behavior verified. Office typecheck and scoped static, provenance and registry checks passed."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-12-02T11:21:23.018Z"
  updated_by: "EVALUATOR"
  note: "Calc selection mode status and accelerators reach the live selection owners."
  evaluated_sha: "0f27e4b11e3dfd249c019a44284b73c4065beb39"
  blueprint_digest: "67427f2cec78ed071b9bbd7aaabb0fc9d279fce60fa92c251c4e725c40906175"
  evidence_refs:
    - ".agentplane/tasks/202612021113-FBNVT3/README.md"
    - ".agentplane/tasks/202612021113-FBNVT3/quality/20261202-112123018-recovery-context/quality-report.json"
    - ".agentplane/tasks/202612021113-FBNVT3/quality/20261202-112123018-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202612021113-FBNVT3/quality/20261202-112123018-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202612021113-FBNVT3/blueprint/resolved-snapshot.json"
    - "output/calc-next/FBNVT3-final-tests.log"
    - "output/calc-next/FBNVT3-focus-retest.log"
    - "output/calc-next/FBNVT3-inventory.log"
  findings:
    - "The mode options, typed requests, F8 variants and actual worksheet geometry are covered. The original independent header lock is recorded and preserved on a sheet switch."
commit:
  hash: "0f27e4b11e3dfd249c019a44284b73c4065beb39"
  message: "🧩 FBNVT3 code: connect Calc native selection modes and shortcuts"
comments:
  -
    author: "CODER"
    body: "Start: wire the source status selection modes and independent sheet selection locks."
  -
    author: "CODER"
    body: "Verified: connected native Calc selection modes, keyboard shortcuts, and grid/header selection locks. Passed 66 targeted scenarios and 13 repeated focus checks."
events:
  -
    type: "status"
    at: "2026-12-02T11:13:59.254Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: wire the source status selection modes and independent sheet selection locks."
  -
    type: "verify"
    at: "2026-12-02T11:21:22.287Z"
    author: "CODER"
    state: "ok"
    note: "66 targeted scenarios passed; 13 directly affected presentation cases passed again on the final focus behavior. Native mode slot, keyboard, pointer, formula reference and sheet reset behavior verified. Office typecheck and scoped static, provenance and registry checks passed."
  -
    type: "status"
    at: "2026-12-02T11:22:28.008Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: connected native Calc selection modes, keyboard shortcuts, and grid/header selection locks. Passed 66 targeted scenarios and 13 repeated focus checks."
doc_version: 3
doc_updated_at: "2026-12-02T11:22:28.009Z"
doc_updated_by: "CODER"
description: "Connect native status mode slots and F8 accelerators to the grid/header lock and worksheet keyboard selection. Reuse real ScTabView and ScMarkData geometry, preserve source mode lifetime through sheet and reference operations and test the status control through the Calc frame."
sections:
  Summary: |-
    Connect Calc standard, extending and adding selection modes

    Connect native status mode slots and F8 accelerators to the grid/header lock and worksheet keyboard selection. Reuse real ScTabView and ScMarkData geometry, preserve source mode lifetime through sheet and reference operations and test the status control through the Calc frame.
  Scope: |-
    - In scope: Connect native status mode slots and F8 accelerators to the grid/header lock and worksheet keyboard selection. Reuse real ScTabView and ScMarkData geometry, preserve source mode lifetime through sheet and reference operations and test the status control through the Calc frame.
    - Out of scope: unrelated refactors not required for "Connect Calc standard, extending and adding selection modes".
  Plan: "Implement the native selection modifier lock at the existing ScTabView and browser selection boundary. Expose selection status and toggle slots through Sfx and mount the original three-choice Calc status controller. Preserve selected block geometry, protection and formula reference semantics, documenting upstream asymmetries and verifying affected modules."
  Verify Steps: "Verify original mode ordinals, native no-argument cycling and exact UInt16 arguments, F8/Shift+F8, worksheet pointer and keyboard use of locks, ordinary selection and formula reference boundaries, and native sheet switch reset. Run focused Calc selection, reference and status tests plus scoped static and registry validation."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-12-02T11:21:22.287Z — VERIFY — ok

    By: CODER

    Note: 66 targeted scenarios passed; 13 directly affected presentation cases passed again on the final focus behavior. Native mode slot, keyboard, pointer, formula reference and sheet reset behavior verified. Office typecheck and scoped static, provenance and registry checks passed.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-02T11:21:07.732Z, excerpt_hash=sha256:0104453f46aba935485b906c2099758e6a4ab1e5bb4091e46fc3b5c9cce37505

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office-calc/.agentplane/tasks/202612021113-FBNVT3/blueprint/resolved-snapshot.json
    - old_digest: 67427f2cec78ed071b9bbd7aaabb0fc9d279fce60fa92c251c4e725c40906175
    - current_digest: 67427f2cec78ed071b9bbd7aaabb0fc9d279fce60fa92c251c4e725c40906175
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202612021113-FBNVT3

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202612021113-FBNVT3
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
    - Command: `cd apps/office && DEBUG_PRINT_LIMIT=800 ../../node_modules/.bin/vitest run -c ../../output/calc-next/vitest.GE34WV.config.ts --project calc --maxWorkers 1 src/sc/browser/presentation/calc-{selection-mode,pointer-selection,formula-pointing,workbench,status-bar,pane-commands,view-options}.test.tsx src/sc/browser/controller/{pointer-selection,formula-pointing,formula-pointing-persistence}.test.ts src/sc/source/ui/view/{reference-input,tabview2-protection}.test.ts`
    - Result: pass.
    - Evidence: 66 scenarios in 12 files. The mounted tests verify the original three choices, mode slots, F8 variants, retaining and extending marked blocks, header and cell locks, sheet-switch reset and formula pointing.
    - Scope: Selection modes, existing pointer and keyboard selection, protected cells, formula and pane boundaries.

    - Command: `cd apps/office && DEBUG_PRINT_LIMIT=800 ../../node_modules/.bin/vitest run -c ../../output/calc-next/vitest.GE34WV.config.ts --project calc --maxWorkers 1 src/sc/browser/presentation/calc-{selection-mode,status-bar,workbench}.test.tsx`
    - Result: pass.
    - Evidence: 13 scenarios in 3 files from the earlier set passed again after returning focus to the worksheet from the selection control.
    - Scope: Final focus behavior and directly affected mounted integrations.

    - Command: `npm run typecheck --workspace @vite-office/office`, `node .agentplane/policy/check-routing.mjs`, `npm run check:dependencies`, `npm run check:file-size`, `git diff --check`, scoped JSDoc, ESLint, Prettier, provenance and semantics, and `npm run inventory:parity:calc`.
    - Result: pass.
    - Evidence: 10 source owners validated, including 3 pinned mappings. Calc registry reports zero semantic violations. JSDoc passed for 11 authored files.
    - Scope: Changed implementation, documentation and inventory.

    The first focused run detected a missing selection status invalidation after the F8 toggle. Both toggles now invalidate the source status item. CALC-943 documents the native independent header lock after a sheet switch. The browser uses a native selection control for the source three choices. Mode-driven keyboard movement covers the workbench's relative arrows. Source cursor commands outside that workbench path remain a separate slice.

    - Skipped: Full workspace test suite.
    - Reason: User directs affected tests only because a full run overloads the workstation.
    - Risk: Verification excludes unrelated changes.
    - Approval: Active goal instructions.
id_source: "generated"
---
## Summary

Connect Calc standard, extending and adding selection modes

Connect native status mode slots and F8 accelerators to the grid/header lock and worksheet keyboard selection. Reuse real ScTabView and ScMarkData geometry, preserve source mode lifetime through sheet and reference operations and test the status control through the Calc frame.

## Scope

- In scope: Connect native status mode slots and F8 accelerators to the grid/header lock and worksheet keyboard selection. Reuse real ScTabView and ScMarkData geometry, preserve source mode lifetime through sheet and reference operations and test the status control through the Calc frame.
- Out of scope: unrelated refactors not required for "Connect Calc standard, extending and adding selection modes".

## Plan

Implement the native selection modifier lock at the existing ScTabView and browser selection boundary. Expose selection status and toggle slots through Sfx and mount the original three-choice Calc status controller. Preserve selected block geometry, protection and formula reference semantics, documenting upstream asymmetries and verifying affected modules.

## Verify Steps

Verify original mode ordinals, native no-argument cycling and exact UInt16 arguments, F8/Shift+F8, worksheet pointer and keyboard use of locks, ordinary selection and formula reference boundaries, and native sheet switch reset. Run focused Calc selection, reference and status tests plus scoped static and registry validation.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-12-02T11:21:22.287Z — VERIFY — ok

By: CODER

Note: 66 targeted scenarios passed; 13 directly affected presentation cases passed again on the final focus behavior. Native mode slot, keyboard, pointer, formula reference and sheet reset behavior verified. Office typecheck and scoped static, provenance and registry checks passed.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-02T11:21:07.732Z, excerpt_hash=sha256:0104453f46aba935485b906c2099758e6a4ab1e5bb4091e46fc3b5c9cce37505

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office-calc/.agentplane/tasks/202612021113-FBNVT3/blueprint/resolved-snapshot.json
- old_digest: 67427f2cec78ed071b9bbd7aaabb0fc9d279fce60fa92c251c4e725c40906175
- current_digest: 67427f2cec78ed071b9bbd7aaabb0fc9d279fce60fa92c251c4e725c40906175
- route_changed: no
- safe_command: agentplane blueprint snapshot 202612021113-FBNVT3

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202612021113-FBNVT3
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

- Command: `cd apps/office && DEBUG_PRINT_LIMIT=800 ../../node_modules/.bin/vitest run -c ../../output/calc-next/vitest.GE34WV.config.ts --project calc --maxWorkers 1 src/sc/browser/presentation/calc-{selection-mode,pointer-selection,formula-pointing,workbench,status-bar,pane-commands,view-options}.test.tsx src/sc/browser/controller/{pointer-selection,formula-pointing,formula-pointing-persistence}.test.ts src/sc/source/ui/view/{reference-input,tabview2-protection}.test.ts`
- Result: pass.
- Evidence: 66 scenarios in 12 files. The mounted tests verify the original three choices, mode slots, F8 variants, retaining and extending marked blocks, header and cell locks, sheet-switch reset and formula pointing.
- Scope: Selection modes, existing pointer and keyboard selection, protected cells, formula and pane boundaries.

- Command: `cd apps/office && DEBUG_PRINT_LIMIT=800 ../../node_modules/.bin/vitest run -c ../../output/calc-next/vitest.GE34WV.config.ts --project calc --maxWorkers 1 src/sc/browser/presentation/calc-{selection-mode,status-bar,workbench}.test.tsx`
- Result: pass.
- Evidence: 13 scenarios in 3 files from the earlier set passed again after returning focus to the worksheet from the selection control.
- Scope: Final focus behavior and directly affected mounted integrations.

- Command: `npm run typecheck --workspace @vite-office/office`, `node .agentplane/policy/check-routing.mjs`, `npm run check:dependencies`, `npm run check:file-size`, `git diff --check`, scoped JSDoc, ESLint, Prettier, provenance and semantics, and `npm run inventory:parity:calc`.
- Result: pass.
- Evidence: 10 source owners validated, including 3 pinned mappings. Calc registry reports zero semantic violations. JSDoc passed for 11 authored files.
- Scope: Changed implementation, documentation and inventory.

The first focused run detected a missing selection status invalidation after the F8 toggle. Both toggles now invalidate the source status item. CALC-943 documents the native independent header lock after a sheet switch. The browser uses a native selection control for the source three choices. Mode-driven keyboard movement covers the workbench's relative arrows. Source cursor commands outside that workbench path remain a separate slice.

- Skipped: Full workspace test suite.
- Reason: User directs affected tests only because a full run overloads the workstation.
- Risk: Verification excludes unrelated changes.
- Approval: Active goal instructions.

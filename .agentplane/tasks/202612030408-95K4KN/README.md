---
id: "202612030408-95K4KN"
title: "Connect Calc array formula selection and matrix edit boundaries"
result_summary: "Connected array formula selection and native matrix boundaries"
status: "DONE"
priority: "med"
owner: "CODER"
revision: 9
origin:
  system: "manual"
depends_on: []
tags:
  - "calc"
  - "code"
  - "frontend"
verify: []
plan_approval:
  state: "approved"
  updated_at: "2026-12-03T04:08:23.452Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-12-03T04:20:18.438Z"
  updated_by: "CODER"
  note: "37 Calc and five shared keymapping tests passed, with the matrix selection integration rechecked after final request completion. Chromium verified the menu and Ctrl+/ on the pinned matrix.ods. Types, format, lint, JSDoc, boundaries, file size and scoped provenance passed."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-12-03T04:20:34.907Z"
  updated_by: "EVALUATOR"
  note: "The original Calc array selection command and block edit guards use native formula masters, matrix references, selected ranges and undo."
  evaluated_sha: "c563211856a6f83fc66e32718e958e5b256bcc3e"
  blueprint_digest: "915fbfe79a14279740fbd1178990022a5574d5f4d7cd1b58e8c36fadc3e3530b"
  evidence_refs:
    - ".agentplane/tasks/202612030408-95K4KN/README.md"
    - ".agentplane/tasks/202612030408-95K4KN/quality/20261203-042034907-recovery-context/quality-report.json"
    - ".agentplane/tasks/202612030408-95K4KN/quality/20261203-042034907-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202612030408-95K4KN/quality/20261203-042034907-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202612030408-95K4KN/blueprint/resolved-snapshot.json"
    - "37 targeted Calc tests and five shared keymapping tests, plus the final matrix selection integration recheck."
    - "Chromium imported the upstream matrix.ods and selected B1:B10 from B3 using both the Edit menu and Ctrl+/."
  findings:
    - "The source marked-block offset distinction is retained and recorded in CALC-967. The command keeps the active cell and the saved document state."
commit:
  hash: "c563211856a6f83fc66e32718e958e5b256bcc3e"
  message: "✨ 95K4KN calc: connect array formula selection and boundaries"
comments:
  -
    author: "CODER"
    body: "Start: connect original Calc matrix selection and complete-array edit guards."
  -
    author: "CODER"
    body: "Verified: native Calc matrix selection and edit boundaries with 42 targeted tests and Chromium against the pinned matrix workbook."
events:
  -
    type: "status"
    at: "2026-12-03T04:08:24.665Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: connect original Calc matrix selection and complete-array edit guards."
  -
    type: "verify"
    at: "2026-12-03T04:20:18.438Z"
    author: "CODER"
    state: "ok"
    note: "37 Calc and five shared keymapping tests passed, with the matrix selection integration rechecked after final request completion. Chromium verified the menu and Ctrl+/ on the pinned matrix.ods. Types, format, lint, JSDoc, boundaries, file size and scoped provenance passed."
  -
    type: "status"
    at: "2026-12-03T04:22:09.478Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: native Calc matrix selection and edit boundaries with 42 targeted tests and Chromium against the pinned matrix workbook."
doc_version: 3
doc_updated_at: "2026-12-03T04:22:09.478Z"
doc_updated_by: "CODER"
description: "Connect the source Select Array Formula menu and accelerator to Calc matrix origins and ranges. Port native matrix edge recovery, rectangle and marked range editability and matrix-specific error handling so complete blocks can be edited through existing operations. Verify imported matrices, selection semantics, clipboard/edit admission and unaffected ordinary formulas."
sections:
  Summary: |-
    Connect Calc array formula selection and matrix edit boundaries

    Connect the source Select Array Formula menu and accelerator to Calc matrix origins and ranges. Port native matrix edge recovery, rectangle and marked range editability and matrix-specific error handling so complete blocks can be edited through existing operations. Verify imported matrices, selection semantics, clipboard/edit admission and unaffected ordinary formulas.
  Scope: |-
    - In scope: Connect the source Select Array Formula menu and accelerator to Calc matrix origins and ranges. Port native matrix edge recovery, rectangle and marked range editability and matrix-specific error handling so complete blocks can be edited through existing operations. Verify imported matrices, selection semantics, clipboard/edit admission and unaffected ordinary formulas.
    - Out of scope: unrelated refactors not required for "Connect Calc array formula selection and matrix edit boundaries".
  Plan: "Port original matrix range and edge recovery, complete block and marked range edit guards, and the native Calc matrix-fragment error. Connect Select Array Formula through the original slot, generated Edit menu and shortcut, preserving the cursor and worksheet state. Verify normal and malformed imported matrices and existing core and browser editing routes."
  Verify Steps: |-
    1. Run focused Calc matrix, reference and format-protection tests and related paste/edit/selection tests.
    2. Exercise menu and shortcut against an imported matrix in local Chromium.
    3. Run typecheck, scoped lint/format/JSDoc, module boundaries, file size, and scoped registry evidence.
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-12-03T04:20:18.438Z — VERIFY — ok

    By: CODER

    Note: 37 Calc and five shared keymapping tests passed, with the matrix selection integration rechecked after final request completion. Chromium verified the menu and Ctrl+/ on the pinned matrix.ods. Types, format, lint, JSDoc, boundaries, file size and scoped provenance passed.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-03T04:20:04.436Z, excerpt_hash=sha256:773ee4e29224602e7a2bec48f08c9c28d1eaa844a74d676c3e03efc3f85208a7

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office-calc/.agentplane/tasks/202612030408-95K4KN/blueprint/resolved-snapshot.json
    - old_digest: 915fbfe79a14279740fbd1178990022a5574d5f4d7cd1b58e8c36fadc3e3530b
    - current_digest: 915fbfe79a14279740fbd1178990022a5574d5f4d7cd1b58e8c36fadc3e3530b
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202612030408-95K4KN

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202612030408-95K4KN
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
    - Command: From apps/office, ../../node_modules/.bin/vitest run --config ../../output/calc-next/XDPBX1-vitest.config.ts src/sc/browser/presentation/{calc-matrix-selection,calc-deselect-bindings}.test.tsx src/sc/source/ui/view/{paste-editability,format-boundaries}.test.ts src/sc/source/filter/xml/ods-matrix-formulas.test.ts src/sc/source/core/data/clipboard-copy.test.ts --maxWorkers=2.
      Result: pass. 37 tests in six Calc files cover source matrix range collapse, legacy size recovery, rectangular and marked fragments, format editability, whole-array deletion and restoration, ODS fixtures, and scalar clipboard boundaries. The final request change was rechecked with the matrix selection integration file.
    - Command: From apps/office, ../../node_modules/.bin/vitest run --config vitest.shared.config.ts src/framework/browser/accelerators/keymapping.test.ts --maxWorkers=1.
      Result: pass. Verifies the shared VCL divide accelerator identifier.
    - Command: Start local Vite on loopback port 4178 and open /calc in Chromium. Open the pinned matrix.ods with the normal Calc File workflow, select Tabelle1 and click B3. Invoke Edit > Select > Select Array Formula, then repeat with Ctrl+/.
      Result: pass. Both paths mark B1 through B10, leave A3 outside, and retain B3 as the active cell.
    - Command: npm run typecheck --workspace @vite-office/office, scoped ESLint/Prettier/JSDoc, node scripts/check-module-boundaries.mjs, node scripts/check-file-size.mjs, scoped registry checks, and git diff --check.
      Result: pass. Registered and validated 16 production records and a capability record at the pinned baseline.
    - Source marked-selection block traversal retains the starting offset while advancing its logical row. The resulting difference from rectangular fragment checks is documented in CALC-967. Browser matrix creation by keyboard and direct single-cell writes over a dynamic spill retain their separate input contracts and are outside this task.
id_source: "generated"
---
## Summary

Connect Calc array formula selection and matrix edit boundaries

Connect the source Select Array Formula menu and accelerator to Calc matrix origins and ranges. Port native matrix edge recovery, rectangle and marked range editability and matrix-specific error handling so complete blocks can be edited through existing operations. Verify imported matrices, selection semantics, clipboard/edit admission and unaffected ordinary formulas.

## Scope

- In scope: Connect the source Select Array Formula menu and accelerator to Calc matrix origins and ranges. Port native matrix edge recovery, rectangle and marked range editability and matrix-specific error handling so complete blocks can be edited through existing operations. Verify imported matrices, selection semantics, clipboard/edit admission and unaffected ordinary formulas.
- Out of scope: unrelated refactors not required for "Connect Calc array formula selection and matrix edit boundaries".

## Plan

Port original matrix range and edge recovery, complete block and marked range edit guards, and the native Calc matrix-fragment error. Connect Select Array Formula through the original slot, generated Edit menu and shortcut, preserving the cursor and worksheet state. Verify normal and malformed imported matrices and existing core and browser editing routes.

## Verify Steps

1. Run focused Calc matrix, reference and format-protection tests and related paste/edit/selection tests.
2. Exercise menu and shortcut against an imported matrix in local Chromium.
3. Run typecheck, scoped lint/format/JSDoc, module boundaries, file size, and scoped registry evidence.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-12-03T04:20:18.438Z — VERIFY — ok

By: CODER

Note: 37 Calc and five shared keymapping tests passed, with the matrix selection integration rechecked after final request completion. Chromium verified the menu and Ctrl+/ on the pinned matrix.ods. Types, format, lint, JSDoc, boundaries, file size and scoped provenance passed.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-03T04:20:04.436Z, excerpt_hash=sha256:773ee4e29224602e7a2bec48f08c9c28d1eaa844a74d676c3e03efc3f85208a7

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office-calc/.agentplane/tasks/202612030408-95K4KN/blueprint/resolved-snapshot.json
- old_digest: 915fbfe79a14279740fbd1178990022a5574d5f4d7cd1b58e8c36fadc3e3530b
- current_digest: 915fbfe79a14279740fbd1178990022a5574d5f4d7cd1b58e8c36fadc3e3530b
- route_changed: no
- safe_command: agentplane blueprint snapshot 202612030408-95K4KN

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202612030408-95K4KN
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

- Command: From apps/office, ../../node_modules/.bin/vitest run --config ../../output/calc-next/XDPBX1-vitest.config.ts src/sc/browser/presentation/{calc-matrix-selection,calc-deselect-bindings}.test.tsx src/sc/source/ui/view/{paste-editability,format-boundaries}.test.ts src/sc/source/filter/xml/ods-matrix-formulas.test.ts src/sc/source/core/data/clipboard-copy.test.ts --maxWorkers=2.
  Result: pass. 37 tests in six Calc files cover source matrix range collapse, legacy size recovery, rectangular and marked fragments, format editability, whole-array deletion and restoration, ODS fixtures, and scalar clipboard boundaries. The final request change was rechecked with the matrix selection integration file.
- Command: From apps/office, ../../node_modules/.bin/vitest run --config vitest.shared.config.ts src/framework/browser/accelerators/keymapping.test.ts --maxWorkers=1.
  Result: pass. Verifies the shared VCL divide accelerator identifier.
- Command: Start local Vite on loopback port 4178 and open /calc in Chromium. Open the pinned matrix.ods with the normal Calc File workflow, select Tabelle1 and click B3. Invoke Edit > Select > Select Array Formula, then repeat with Ctrl+/.
  Result: pass. Both paths mark B1 through B10, leave A3 outside, and retain B3 as the active cell.
- Command: npm run typecheck --workspace @vite-office/office, scoped ESLint/Prettier/JSDoc, node scripts/check-module-boundaries.mjs, node scripts/check-file-size.mjs, scoped registry checks, and git diff --check.
  Result: pass. Registered and validated 16 production records and a capability record at the pinned baseline.
- Source marked-selection block traversal retains the starting offset while advancing its logical row. The resulting difference from rectangular fragment checks is documented in CALC-967. Browser matrix creation by keyboard and direct single-cell writes over a dynamic spill retain their separate input contracts and are outside this task.

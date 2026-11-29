---
id: "202611290500-QBE5WW"
title: "Connect Calc Validity rule dialog and marked-cell application"
result_summary: "Connected Calc Validity rule authoring, reference selection, and undoable validation attributes."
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
verify: []
plan_approval:
  state: "approved"
  updated_at: "2026-11-29T05:00:13.879Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-11-29T05:08:55.760Z"
  updated_by: "CODER"
  note: "15 one-worker tests passed in six affected modules. Office types, scoped ESLint, formatting and JSDoc, Calc inventory and provenance, file size, module boundaries and routing passed."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-11-29T05:08:57.187Z"
  updated_by: "EVALUATOR"
  note: "The pinned Validity authoring and selection-attributes scope is implemented and verified."
  evaluated_sha: "a8e0fe583d3dbaad1a7857791d78f116315d3d22"
  blueprint_digest: "f08ff42af406d26126effc76347cf96ab0fa3c5f44962799c4873c7b79c3d999"
  evidence_refs:
    - ".agentplane/tasks/202611290500-QBE5WW/README.md"
    - ".agentplane/tasks/202611290500-QBE5WW/quality/20261129-050857187-recovery-context/quality-report.json"
    - ".agentplane/tasks/202611290500-QBE5WW/quality/20261129-050857187-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202611290500-QBE5WW/quality/20261129-050857187-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202611290500-QBE5WW/blueprint/resolved-snapshot.json"
    - "apps/office/src/sc/browser/presentation/calc-validity-dialog.test.tsx"
    - "apps/office/src/sc/source/ui/dbgui/validate.test.ts"
    - "docs/program/calc-upstream-suspected-issues.md"
  findings:
    - "The Data menu and context slot open original pages. Native literal and time conversion, selected rule binding, Undo/Redo, ODS and reference entry have passing focused evidence."
    - "CALC-900 tracks the original time wraparound ordering and retains it."
commit:
  hash: "a8e0fe583d3dbaad1a7857791d78f116315d3d22"
  message: "🧩 QBE5WW code: connect Calc Validity rule dialog"
comments:
  -
    author: "CODER"
    body: "Start: expose native Calc validation rule authoring through the existing selected-cell attributes."
  -
    author: "CODER"
    body: "Verified: 15 focused tests in six modules and all declared static and provenance checks passed."
events:
  -
    type: "status"
    at: "2026-11-29T05:00:14.238Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: expose native Calc validation rule authoring through the existing selected-cell attributes."
  -
    type: "verify"
    at: "2026-11-29T05:08:55.760Z"
    author: "CODER"
    state: "ok"
    note: "15 one-worker tests passed in six affected modules. Office types, scoped ESLint, formatting and JSDoc, Calc inventory and provenance, file size, module boundaries and routing passed."
  -
    type: "status"
    at: "2026-11-29T05:10:03.991Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: 15 focused tests in six modules and all declared static and provenance checks passed."
doc_version: 3
doc_updated_at: "2026-11-29T05:10:03.992Z"
doc_updated_by: "CODER"
description: "Expose native Validity and Current Validation commands, original Criteria, Input Help and Error Alert pages, range picking, document-owned rule definitions, and native undoable application on the marked cells. Keep entry alert execution in its distinct input-handler scope."
sections:
  Summary: |-
    Connect Calc Validity rule dialog and marked-cell application

    Expose native Validity and Current Validation commands, original Criteria, Input Help and Error Alert pages, range picking, document-owned rule definitions, and native undoable application on the marked cells. Keep entry alert execution in its distinct input-handler scope.
  Scope: |-
    - In scope: Expose native Validity and Current Validation commands, original Criteria, Input Help and Error Alert pages, range picking, document-owned rule definitions, and native undoable application on the marked cells. Keep entry alert execution in its distinct input-handler scope.
    - Out of scope: unrelated refactors not required for "Connect Calc Validity rule dialog and marked-cell application".
  Plan: "Port the native validation dialog item contract and source transformations in cellsh2, validate, and viewfun2. Register the two source commands and three dialog pages with existing picker, style, focus and dialog services. Apply the rule through document-owned validation and native attribute history. Verify affected dialog, selection, grid and ODS paths with one worker, plus scoped static and provenance checks."
  Verify Steps: |-
    Trace pinned ScCellShell, ScValidationDlg pages, ScViewFunc::SetValidation, and validation UI tests.
    Run only affected Calc validation dialog, selection, history and ODS tests with one worker. Cover initial values, literal/date/time transforms, current-rule reopen, reference picking, messages, cancel, selected ranges, undo and ODS.
    Run Office typecheck, scoped lint, format and JSDoc, Calc inventory and provenance, file size, module boundaries and routing checks.
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-11-29T05:08:55.760Z — VERIFY — ok

    By: CODER

    Note: 15 one-worker tests passed in six affected modules. Office types, scoped ESLint, formatting and JSDoc, Calc inventory and provenance, file size, module boundaries and routing passed.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-11-29T05:08:41.662Z, excerpt_hash=sha256:d036a98ec57d3d8633f15ae55f2e6977434ba982c4bb3c1ad29f990774f3d9d5

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office-calc/.agentplane/tasks/202611290500-QBE5WW/blueprint/resolved-snapshot.json
    - old_digest: f08ff42af406d26126effc76347cf96ab0fa3c5f44962799c4873c7b79c3d999
    - current_digest: f08ff42af406d26126effc76347cf96ab0fa3c5f44962799c4873c7b79c3d999
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202611290500-QBE5WW

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202611290500-QBE5WW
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
    - **Command:** Office Vitest using the pinned-vendor Calc config and `--maxWorkers=1`. **Result:** pass. **Evidence:** 15 tests in six affected modules. **Scope:** Validity menu and context requests, Criteria transforms, original worksheet source picker, input help and error settings, Apply/Cancel, marked cells, Undo/Redo, ODS reopen, existing validation list, shared reference picker and protection.
    - **Command:** `npm run typecheck --workspace @vite-office/office -- --singleThreaded`, scoped ESLint, Prettier and JSDoc, Calc inventory and source provenance, `npm run check:dependencies`, `npm run check:file-size`, and AgentPlane routing. **Result:** pass. **Scope:** changed code, registry ownership and repository boundaries.
    - **Source finding:** CALC-900 records native time wraparound comparison on normalized operand text.
    - **Boundary:** Runtime error prompts and macro execution are separate input-handler mechanics. Macro references can be retained as text. The grid picker works on the active sheet through the shared browser reference-dialog owner, and cross-sheet formulas can be entered in Source.
id_source: "generated"
---
## Summary

Connect Calc Validity rule dialog and marked-cell application

Expose native Validity and Current Validation commands, original Criteria, Input Help and Error Alert pages, range picking, document-owned rule definitions, and native undoable application on the marked cells. Keep entry alert execution in its distinct input-handler scope.

## Scope

- In scope: Expose native Validity and Current Validation commands, original Criteria, Input Help and Error Alert pages, range picking, document-owned rule definitions, and native undoable application on the marked cells. Keep entry alert execution in its distinct input-handler scope.
- Out of scope: unrelated refactors not required for "Connect Calc Validity rule dialog and marked-cell application".

## Plan

Port the native validation dialog item contract and source transformations in cellsh2, validate, and viewfun2. Register the two source commands and three dialog pages with existing picker, style, focus and dialog services. Apply the rule through document-owned validation and native attribute history. Verify affected dialog, selection, grid and ODS paths with one worker, plus scoped static and provenance checks.

## Verify Steps

Trace pinned ScCellShell, ScValidationDlg pages, ScViewFunc::SetValidation, and validation UI tests.
Run only affected Calc validation dialog, selection, history and ODS tests with one worker. Cover initial values, literal/date/time transforms, current-rule reopen, reference picking, messages, cancel, selected ranges, undo and ODS.
Run Office typecheck, scoped lint, format and JSDoc, Calc inventory and provenance, file size, module boundaries and routing checks.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-11-29T05:08:55.760Z — VERIFY — ok

By: CODER

Note: 15 one-worker tests passed in six affected modules. Office types, scoped ESLint, formatting and JSDoc, Calc inventory and provenance, file size, module boundaries and routing passed.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-11-29T05:08:41.662Z, excerpt_hash=sha256:d036a98ec57d3d8633f15ae55f2e6977434ba982c4bb3c1ad29f990774f3d9d5

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office-calc/.agentplane/tasks/202611290500-QBE5WW/blueprint/resolved-snapshot.json
- old_digest: f08ff42af406d26126effc76347cf96ab0fa3c5f44962799c4873c7b79c3d999
- current_digest: f08ff42af406d26126effc76347cf96ab0fa3c5f44962799c4873c7b79c3d999
- route_changed: no
- safe_command: agentplane blueprint snapshot 202611290500-QBE5WW

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202611290500-QBE5WW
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

- **Command:** Office Vitest using the pinned-vendor Calc config and `--maxWorkers=1`. **Result:** pass. **Evidence:** 15 tests in six affected modules. **Scope:** Validity menu and context requests, Criteria transforms, original worksheet source picker, input help and error settings, Apply/Cancel, marked cells, Undo/Redo, ODS reopen, existing validation list, shared reference picker and protection.
- **Command:** `npm run typecheck --workspace @vite-office/office -- --singleThreaded`, scoped ESLint, Prettier and JSDoc, Calc inventory and source provenance, `npm run check:dependencies`, `npm run check:file-size`, and AgentPlane routing. **Result:** pass. **Scope:** changed code, registry ownership and repository boundaries.
- **Source finding:** CALC-900 records native time wraparound comparison on normalized operand text.
- **Boundary:** Runtime error prompts and macro execution are separate input-handler mechanics. Macro references can be retained as text. The grid picker works on the active sheet through the shared browser reference-dialog owner, and cross-sheet formulas can be entered in Source.

---
id: "202611281830-RC0V0C"
title: "Connect Calc comment deletion and document undo snapshots"
result_summary: "Connected native note deletion, selected-sheet deletion and complete note restoration in Undo."
status: "DONE"
priority: "med"
owner: "CODER"
revision: 8
origin:
  system: "manual"
depends_on: []
tags:
  - "code"
verify: []
plan_approval:
  state: "approved"
  updated_at: "2026-11-28T18:30:34.150Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-11-28T18:37:42.229Z"
  updated_by: "CODER"
  note: "26 focused Calc scenarios and declared code checks passed."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-11-28T18:37:43.827Z"
  updated_by: "EVALUATOR"
  note: "Native Calc note deletion and restoration are verified."
  evaluated_sha: "9dd7b27354ee76c1c53ba2d8fe1405cdf6f62849"
  blueprint_digest: "3aa143b8c1925ec90ae51892d10506ab85e3d82290b27b32f25a23083a0e6787"
  evidence_refs:
    - ".agentplane/tasks/202611281830-RC0V0C/README.md"
    - ".agentplane/tasks/202611281830-RC0V0C/quality/20261128-183743827-recovery-context/quality-report.json"
    - ".agentplane/tasks/202611281830-RC0V0C/quality/20261128-183743827-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202611281830-RC0V0C/quality/20261128-183743827-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202611281830-RC0V0C/blueprint/resolved-snapshot.json"
    - "output/calc-next/RC0V0C-tests.log"
    - "output/calc-next/RC0V0C-types.log"
  findings:
    - "The real Calc menu, protected and grouped selections, note snapshot ownership and ODS round trip passed."
commit:
  hash: "9dd7b27354ee76c1c53ba2d8fe1405cdf6f62849"
  message: "🧩 RC0V0C code: connect Calc note deletion and undo snapshots"
comments:
  -
    author: "CODER"
    body: "Start: continue direct-mode task in current checkout."
  -
    author: "CODER"
    body: "Verified: 26 focused Calc tests and declared static checks passed."
events:
  -
    type: "status"
    at: "2026-11-28T18:30:34.739Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: continue direct-mode task in current checkout."
  -
    type: "verify"
    at: "2026-11-28T18:37:42.229Z"
    author: "CODER"
    state: "ok"
    note: "26 focused Calc scenarios and declared code checks passed."
  -
    type: "status"
    at: "2026-11-28T18:38:51.354Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: 26 focused Calc tests and declared static checks passed."
doc_version: 3
doc_updated_at: "2026-11-28T18:38:51.356Z"
doc_updated_by: "CODER"
description: "Bind DeleteNote and DeleteAllNotes to the native cell shell and existing selection deletion operations. Complete the Calc note cloning and snapshot path needed for source-aligned Undo and Redo, including rich text, authorship, visibility and thread metadata. Preserve native menu placements, protection and source request behavior."
sections:
  Summary: |-
    Connect Calc comment deletion and document undo snapshots

    Bind DeleteNote and DeleteAllNotes to the native cell shell and existing selection deletion operations. Complete the Calc note cloning and snapshot path needed for source-aligned Undo and Redo, including rich text, authorship, visibility and thread metadata. Preserve native menu placements, protection and source request behavior.
  Scope: |-
    - In scope: Bind DeleteNote and DeleteAllNotes to the native cell shell and existing selection deletion operations. Complete the Calc note cloning and snapshot path needed for source-aligned Undo and Redo, including rich text, authorship, visibility and thread metadata. Preserve native menu placements, protection and source request behavior.
    - Out of scope: unrelated refactors not required for "Connect Calc comment deletion and document undo snapshots".
  Plan: "Port native note duplication across undo documents, connect DeleteNote and DeleteAllNotes through marked document deletion and the existing Calc menus, and verify real UI, protected selection and round-trip paths."
  Verify Steps: |-
    Trace pinned cell shell, note cloning, snapshot and Undo/Redo code.
    Run affected Calc note, delete history, and menu tests with one worker. Cover selection and whole selected sheets, protected notes, exact note metadata after Undo and Redo, and ODS reopen.
    Verify Office types and scoped source lint, format, JSDoc, provenance, inventory and AgentPlane routing.
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-11-28T18:37:42.229Z — VERIFY — ok

    By: CODER

    Note: 26 focused Calc scenarios and declared code checks passed.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-11-28T18:30:34.739Z, excerpt_hash=sha256:3a444d2e076f78c04ed59800db41a55489638f09a7e9925e0e3c694ee1295de9

    Details:

    - **Command:** Vitest with the pinned-vendor allowance and `--maxWorkers=1` across note deletion and visibility, Calc Options, Clear Formatting and ODS notes. **Result:** pass. **Evidence:** 26 tests in five modules. **Scope:** real context and Sheet menu placements, note-ID targeting, editable range admission, selected sheets, complete owned note metadata, scalar preservation, Undo and Redo, and ODS reopen.
    - **Command:** Office TypeScript with `--singleThreaded`, scoped ESLint, Prettier and changed-function JSDoc, Calc inventory with provenance, file size, module boundaries and AgentPlane routing. **Result:** pass. **Scope:** affected runtime and registry entries.
    - **Source finding:** CALC-897 preserves the original unmatched-ID fallback to the current selection. The preceding four note observations were renumbered to avoid collisions with integrated source observations.
    - **Boundary:** Restores the represented editable note text, author, date, visibility and thread data. Native Sdr object lifetime and LibreOfficeKit notifications are outside the browser caption representation.

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office-calc/.agentplane/tasks/202611281830-RC0V0C/blueprint/resolved-snapshot.json
    - old_digest: 3aa143b8c1925ec90ae51892d10506ab85e3d82290b27b32f25a23083a0e6787
    - current_digest: 3aa143b8c1925ec90ae51892d10506ab85e3d82290b27b32f25a23083a0e6787
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202611281830-RC0V0C

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202611281830-RC0V0C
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
  Findings: ""
id_source: "generated"
---
## Summary

Connect Calc comment deletion and document undo snapshots

Bind DeleteNote and DeleteAllNotes to the native cell shell and existing selection deletion operations. Complete the Calc note cloning and snapshot path needed for source-aligned Undo and Redo, including rich text, authorship, visibility and thread metadata. Preserve native menu placements, protection and source request behavior.

## Scope

- In scope: Bind DeleteNote and DeleteAllNotes to the native cell shell and existing selection deletion operations. Complete the Calc note cloning and snapshot path needed for source-aligned Undo and Redo, including rich text, authorship, visibility and thread metadata. Preserve native menu placements, protection and source request behavior.
- Out of scope: unrelated refactors not required for "Connect Calc comment deletion and document undo snapshots".

## Plan

Port native note duplication across undo documents, connect DeleteNote and DeleteAllNotes through marked document deletion and the existing Calc menus, and verify real UI, protected selection and round-trip paths.

## Verify Steps

Trace pinned cell shell, note cloning, snapshot and Undo/Redo code.
Run affected Calc note, delete history, and menu tests with one worker. Cover selection and whole selected sheets, protected notes, exact note metadata after Undo and Redo, and ODS reopen.
Verify Office types and scoped source lint, format, JSDoc, provenance, inventory and AgentPlane routing.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-11-28T18:37:42.229Z — VERIFY — ok

By: CODER

Note: 26 focused Calc scenarios and declared code checks passed.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-11-28T18:30:34.739Z, excerpt_hash=sha256:3a444d2e076f78c04ed59800db41a55489638f09a7e9925e0e3c694ee1295de9

Details:

- **Command:** Vitest with the pinned-vendor allowance and `--maxWorkers=1` across note deletion and visibility, Calc Options, Clear Formatting and ODS notes. **Result:** pass. **Evidence:** 26 tests in five modules. **Scope:** real context and Sheet menu placements, note-ID targeting, editable range admission, selected sheets, complete owned note metadata, scalar preservation, Undo and Redo, and ODS reopen.
- **Command:** Office TypeScript with `--singleThreaded`, scoped ESLint, Prettier and changed-function JSDoc, Calc inventory with provenance, file size, module boundaries and AgentPlane routing. **Result:** pass. **Scope:** affected runtime and registry entries.
- **Source finding:** CALC-897 preserves the original unmatched-ID fallback to the current selection. The preceding four note observations were renumbered to avoid collisions with integrated source observations.
- **Boundary:** Restores the represented editable note text, author, date, visibility and thread data. Native Sdr object lifetime and LibreOfficeKit notifications are outside the browser caption representation.

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office-calc/.agentplane/tasks/202611281830-RC0V0C/blueprint/resolved-snapshot.json
- old_digest: 3aa143b8c1925ec90ae51892d10506ab85e3d82290b27b32f25a23083a0e6787
- current_digest: 3aa143b8c1925ec90ae51892d10506ab85e3d82290b27b32f25a23083a0e6787
- route_changed: no
- safe_command: agentplane blueprint snapshot 202611281830-RC0V0C

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202611281830-RC0V0C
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

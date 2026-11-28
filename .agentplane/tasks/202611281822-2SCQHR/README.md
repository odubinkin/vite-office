---
id: "202611281822-2SCQHR"
title: "Connect native Calc comment visibility commands to selection and cell menus"
result_summary: "Connected the native cursor, selection and selected-sheet comment visibility commands."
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
  updated_at: "2026-11-28T18:22:29.636Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-11-28T18:27:50.108Z"
  updated_by: "CODER"
  note: "17 focused Calc scenarios and scoped static checks passed."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-11-28T18:27:51.442Z"
  updated_by: "EVALUATOR"
  note: "Native visibility commands and context placement are verified."
  evaluated_sha: "bcb06f45e480576409795b296093ee521018b1dd"
  blueprint_digest: "f054a83252e5bbefff7887671839f8feeedc8daff83874e5a125b1f1ed3efd4e"
  evidence_refs:
    - ".agentplane/tasks/202611281822-2SCQHR/README.md"
    - ".agentplane/tasks/202611281822-2SCQHR/quality/20261128-182751442-recovery-context/quality-report.json"
    - ".agentplane/tasks/202611281822-2SCQHR/quality/20261128-182751442-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202611281822-2SCQHR/quality/20261128-182751442-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202611281822-2SCQHR/blueprint/resolved-snapshot.json"
    - "output/calc-next/2SCQHR-final-tests.log"
    - "output/calc-next/2SCQHR-types.log"
  findings:
    - "The actual Calc popup and native undo restore mixed note visibility and the ODS file retains this state."
commit:
  hash: "bcb06f45e480576409795b296093ee521018b1dd"
  message: "🧩 2SCQHR code: connect native comment visibility commands"
comments:
  -
    author: "CODER"
    body: "Start: continue direct-mode task in current checkout."
  -
    author: "CODER"
    body: "Verified: 17 focused Calc tests and scoped source checks passed."
events:
  -
    type: "status"
    at: "2026-11-28T18:22:30.421Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: continue direct-mode task in current checkout."
  -
    type: "verify"
    at: "2026-11-28T18:27:50.108Z"
    author: "CODER"
    state: "ok"
    note: "17 focused Calc scenarios and scoped static checks passed."
  -
    type: "status"
    at: "2026-11-28T18:28:52.606Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: 17 focused Calc tests and scoped source checks passed."
doc_version: 3
doc_updated_at: "2026-11-28T18:28:52.606Z"
doc_updated_by: "CODER"
description: "Connect NoteVisible, ShowNote, HideNote, ShowAllNotes and HideAllNotes using the pinned native request, eligibility, multi-area and undo contracts. Reuse note storage, caption state and existing context/Sheet menu placements. Document source quirks and verify isolated Calc UI and persistence."
sections:
  Summary: |-
    Connect native Calc comment visibility commands to selection and cell menus

    Connect NoteVisible, ShowNote, HideNote, ShowAllNotes and HideAllNotes using the pinned native request, eligibility, multi-area and undo contracts. Reuse note storage, caption state and existing context/Sheet menu placements. Document source quirks and verify isolated Calc UI and persistence.
  Scope: |-
    - In scope: Connect NoteVisible, ShowNote, HideNote, ShowAllNotes and HideAllNotes using the pinned native request, eligibility, multi-area and undo contracts. Reuse note storage, caption state and existing context/Sheet menu placements. Document source quirks and verify isolated Calc UI and persistence.
    - Out of scope: unrelated refactors not required for "Connect native Calc comment visibility commands to selection and cell menus".
  Plan: "Port the five native Sfx visibility commands at cell shell, reuse ScDocFunc show history and existing menu placement, and prove selection eligibility and native completion branches with focused tests."
  Verify Steps: |-
    Trace pinned reference implementations and exact native slot identities.
    Run focused Calc note, selection and mounted UI tests with one worker. Cover bare cursor calls, typed boolean requests, mixed caption state, grouped sheets, protected cells, menu state, one grouped Undo, and ODS note reopen.
    Run Office type checks and changed-source lint, format, JSDoc, provenance, inventory and routing checks.
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-11-28T18:27:50.108Z — VERIFY — ok

    By: CODER

    Note: 17 focused Calc scenarios and scoped static checks passed.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-11-28T18:22:30.421Z, excerpt_hash=sha256:2e8f9544bf1f133db57cabfb318a102293c5f82e2c0565ee24a850582000e02b

    Details:

    - **Command:** Vitest with the pinned-vendor allowance and `--maxWorkers=1` across comment visibility, Calc Options, ODS cell notes and paste-selection. **Result:** pass. **Evidence:** 17 tests in four modules. **Scope:** cursor requests, actual context menu commands, marked and protected cells, selected sheets, grouped Undo and ODS reopen.
    - **Command:** Office TypeScript with `--singleThreaded`, scoped ESLint, Prettier, changed-function JSDoc and provenance, Calc inventory, file size, module boundary and AgentPlane routing. **Result:** pass. **Evidence:** five affected provenance owners validated. **Scope:** affected application and registry paths.
    - **Source findings:** CALC-865 and CALC-866 retain the different editability tests for cross-sheet selection and the original direct and marked Sfx request completion.

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office-calc/.agentplane/tasks/202611281822-2SCQHR/blueprint/resolved-snapshot.json
    - old_digest: f054a83252e5bbefff7887671839f8feeedc8daff83874e5a125b1f1ed3efd4e
    - current_digest: f054a83252e5bbefff7887671839f8feeedc8daff83874e5a125b1f1ed3efd4e
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202611281822-2SCQHR

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202611281822-2SCQHR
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

Connect native Calc comment visibility commands to selection and cell menus

Connect NoteVisible, ShowNote, HideNote, ShowAllNotes and HideAllNotes using the pinned native request, eligibility, multi-area and undo contracts. Reuse note storage, caption state and existing context/Sheet menu placements. Document source quirks and verify isolated Calc UI and persistence.

## Scope

- In scope: Connect NoteVisible, ShowNote, HideNote, ShowAllNotes and HideAllNotes using the pinned native request, eligibility, multi-area and undo contracts. Reuse note storage, caption state and existing context/Sheet menu placements. Document source quirks and verify isolated Calc UI and persistence.
- Out of scope: unrelated refactors not required for "Connect native Calc comment visibility commands to selection and cell menus".

## Plan

Port the five native Sfx visibility commands at cell shell, reuse ScDocFunc show history and existing menu placement, and prove selection eligibility and native completion branches with focused tests.

## Verify Steps

Trace pinned reference implementations and exact native slot identities.
Run focused Calc note, selection and mounted UI tests with one worker. Cover bare cursor calls, typed boolean requests, mixed caption state, grouped sheets, protected cells, menu state, one grouped Undo, and ODS note reopen.
Run Office type checks and changed-source lint, format, JSDoc, provenance, inventory and routing checks.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-11-28T18:27:50.108Z — VERIFY — ok

By: CODER

Note: 17 focused Calc scenarios and scoped static checks passed.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-11-28T18:22:30.421Z, excerpt_hash=sha256:2e8f9544bf1f133db57cabfb318a102293c5f82e2c0565ee24a850582000e02b

Details:

- **Command:** Vitest with the pinned-vendor allowance and `--maxWorkers=1` across comment visibility, Calc Options, ODS cell notes and paste-selection. **Result:** pass. **Evidence:** 17 tests in four modules. **Scope:** cursor requests, actual context menu commands, marked and protected cells, selected sheets, grouped Undo and ODS reopen.
- **Command:** Office TypeScript with `--singleThreaded`, scoped ESLint, Prettier, changed-function JSDoc and provenance, Calc inventory, file size, module boundary and AgentPlane routing. **Result:** pass. **Evidence:** five affected provenance owners validated. **Scope:** affected application and registry paths.
- **Source findings:** CALC-865 and CALC-866 retain the different editability tests for cross-sheet selection and the original direct and marked Sfx request completion.

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office-calc/.agentplane/tasks/202611281822-2SCQHR/blueprint/resolved-snapshot.json
- old_digest: f054a83252e5bbefff7887671839f8feeedc8daff83874e5a125b1f1ed3efd4e
- current_digest: f054a83252e5bbefff7887671839f8feeedc8daff83874e5a125b1f1ed3efd4e
- route_changed: no
- safe_command: agentplane blueprint snapshot 202611281822-2SCQHR

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202611281822-2SCQHR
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

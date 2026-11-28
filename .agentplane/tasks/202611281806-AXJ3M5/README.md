---
id: "202611281806-AXJ3M5"
title: "Connect Calc cell comment presentation and view options"
result_summary: "Connected Calc comment presentation, View options and the Show Comments command."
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
  updated_at: "2026-11-28T18:06:49.075Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-11-28T18:19:07.701Z"
  updated_by: "CODER"
  note: "27 focused Calc tests and the declared source, type, provenance and inventory checks passed."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-11-28T18:19:21.006Z"
  updated_by: "EVALUATOR"
  note: "The approved Calc comment display and visibility slice is verified."
  evaluated_sha: "9ac5b43075b81e9c60bdcbcbba78207ea36fbf86"
  blueprint_digest: "7699ae7bbaaf699f12b0280b0fe8b9a17c5797d87ba69faccab4085086d5dfa9"
  evidence_refs:
    - ".agentplane/tasks/202611281806-AXJ3M5/README.md"
    - ".agentplane/tasks/202611281806-AXJ3M5/quality/20261128-181921006-recovery-context/quality-report.json"
    - ".agentplane/tasks/202611281806-AXJ3M5/quality/20261128-181921006-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202611281806-AXJ3M5/quality/20261128-181921006-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202611281806-AXJ3M5/blueprint/resolved-snapshot.json"
    - "output/calc-next/AXJ3M5-verified-tests.log"
    - "output/calc-next/AXJ3M5-verified-types.log"
  findings:
    - "Native note storage, option changes, real menu dispatch, grouped undo and ODS reopen passed together."
commit:
  hash: "9ac5b43075b81e9c60bdcbcbba78207ea36fbf86"
  message: "🧩 AXJ3M5 code: connect Calc cell comment display and visibility"
comments:
  -
    author: "CODER"
    body: "Start: continue direct-mode task in current checkout."
  -
    author: "CODER"
    body: "Verified: Calc comment markers, temporary help, shown captions and visibility history passed 27 targeted tests and static checks."
events:
  -
    type: "status"
    at: "2026-11-28T18:06:58.744Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: continue direct-mode task in current checkout."
  -
    type: "verify"
    at: "2026-11-28T18:19:07.701Z"
    author: "CODER"
    state: "ok"
    note: "27 focused Calc tests and the declared source, type, provenance and inventory checks passed."
  -
    type: "status"
    at: "2026-11-28T18:20:49.274Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: Calc comment markers, temporary help, shown captions and visibility history passed 27 targeted tests and static checks."
doc_version: 3
doc_updated_at: "2026-11-28T18:20:49.274Z"
doc_updated_by: "CODER"
description: "Paint existing Calc cell notes using native marker, transient hover and keyboard help, and shown caption semantics. Connect comment indicator and authorship options, the sheet-wide Show Comments command, and ODS view persistence. Preserve distinct formula help, merged and clipped pane geometry, and existing note content, authorship and visibility."
sections:
  Summary: |-
    Connect Calc cell comment presentation and view options

    Paint existing Calc cell notes using native marker, transient hover and keyboard help, and shown caption semantics. Connect comment indicator and authorship options, the sheet-wide Show Comments command, and ODS view persistence. Preserve distinct formula help, merged and clipped pane geometry, and existing note content, authorship and visibility.
  Scope: |-
    - In scope: Paint existing Calc cell notes using native marker, transient hover and keyboard help, and shown caption semantics. Connect comment indicator and authorship options, the sheet-wide Show Comments command, and ODS view persistence. Preserve distinct formula help, merged and clipped pane geometry, and existing note content, authorship and visibility.
    - Out of scope: unrelated refactors not required for "Connect Calc cell comment presentation and view options".
  Plan: "Trace pinned GridWin, note caption and Sfx behavior. Render existing note captions and independent transient help, bind native comment options and the sheet-level command, and verify real ODS and grid flows."
  Verify Steps: |-
    Compare the pinned note marker, caption, keyboard help and Show Comments slot contracts.
    Run only affected Calc view, comments and ODS tests with a single worker. Cover imported visible and hidden captions, marker/authorship toggles, merged anchors, state changes and ODS reopen.
    Check affected source lint, types, provenance and AgentPlane routing.
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-11-28T18:19:07.701Z — VERIFY — ok

    By: CODER

    Note: 27 focused Calc tests and the declared source, type, provenance and inventory checks passed.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-11-28T18:06:58.744Z, excerpt_hash=sha256:ab26d49a01f359224f85cd27c7cbbb39c3b4c6522970bb747b4d16774eecd83d

    Details:

    - **Command:** Vitest with the pinned-vendor allowance and `--maxWorkers=1` for Calc Options, view options, presenters, native view slots and ODS notes. **Result:** pass. **Evidence:** 27 tests in five files. **Scope:** delayed pointer help, Ctrl+F1, independent marker and author controls, merged-anchor marker, persisted note visibility, mixed Show Comments and one-step Undo.
    - **Command:** Office TypeScript with `--singleThreaded`, scoped ESLint and Prettier, changed-function JSDoc, file-size, module boundary and source-tree checks, AgentPlane routing, scoped provenance and Calc inventory. **Result:** pass. **Evidence:** nine provenance owners validated, legacy grid and controller sizes remain under the repository limit, and Calc inventory exited successfully. **Scope:** changed runtime sources and source evidence.
    - **Boundary:** Browser captions use DOM text and cell geometry. Persistent drawing-layer styles and desktop-wide preferences stored on disk are not part of this slice. CALC-863 and CALC-864 document the original author configuration lookup and clipped merged-anchor marker lookup.

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office-calc/.agentplane/tasks/202611281806-AXJ3M5/blueprint/resolved-snapshot.json
    - old_digest: 7699ae7bbaaf699f12b0280b0fe8b9a17c5797d87ba69faccab4085086d5dfa9
    - current_digest: 7699ae7bbaaf699f12b0280b0fe8b9a17c5797d87ba69faccab4085086d5dfa9
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202611281806-AXJ3M5

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202611281806-AXJ3M5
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

Connect Calc cell comment presentation and view options

Paint existing Calc cell notes using native marker, transient hover and keyboard help, and shown caption semantics. Connect comment indicator and authorship options, the sheet-wide Show Comments command, and ODS view persistence. Preserve distinct formula help, merged and clipped pane geometry, and existing note content, authorship and visibility.

## Scope

- In scope: Paint existing Calc cell notes using native marker, transient hover and keyboard help, and shown caption semantics. Connect comment indicator and authorship options, the sheet-wide Show Comments command, and ODS view persistence. Preserve distinct formula help, merged and clipped pane geometry, and existing note content, authorship and visibility.
- Out of scope: unrelated refactors not required for "Connect Calc cell comment presentation and view options".

## Plan

Trace pinned GridWin, note caption and Sfx behavior. Render existing note captions and independent transient help, bind native comment options and the sheet-level command, and verify real ODS and grid flows.

## Verify Steps

Compare the pinned note marker, caption, keyboard help and Show Comments slot contracts.
Run only affected Calc view, comments and ODS tests with a single worker. Cover imported visible and hidden captions, marker/authorship toggles, merged anchors, state changes and ODS reopen.
Check affected source lint, types, provenance and AgentPlane routing.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-11-28T18:19:07.701Z — VERIFY — ok

By: CODER

Note: 27 focused Calc tests and the declared source, type, provenance and inventory checks passed.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-11-28T18:06:58.744Z, excerpt_hash=sha256:ab26d49a01f359224f85cd27c7cbbb39c3b4c6522970bb747b4d16774eecd83d

Details:

- **Command:** Vitest with the pinned-vendor allowance and `--maxWorkers=1` for Calc Options, view options, presenters, native view slots and ODS notes. **Result:** pass. **Evidence:** 27 tests in five files. **Scope:** delayed pointer help, Ctrl+F1, independent marker and author controls, merged-anchor marker, persisted note visibility, mixed Show Comments and one-step Undo.
- **Command:** Office TypeScript with `--singleThreaded`, scoped ESLint and Prettier, changed-function JSDoc, file-size, module boundary and source-tree checks, AgentPlane routing, scoped provenance and Calc inventory. **Result:** pass. **Evidence:** nine provenance owners validated, legacy grid and controller sizes remain under the repository limit, and Calc inventory exited successfully. **Scope:** changed runtime sources and source evidence.
- **Boundary:** Browser captions use DOM text and cell geometry. Persistent drawing-layer styles and desktop-wide preferences stored on disk are not part of this slice. CALC-863 and CALC-864 document the original author configuration lookup and clipped merged-anchor marker lookup.

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office-calc/.agentplane/tasks/202611281806-AXJ3M5/blueprint/resolved-snapshot.json
- old_digest: 7699ae7bbaaf699f12b0280b0fe8b9a17c5797d87ba69faccab4085086d5dfa9
- current_digest: 7699ae7bbaaf699f12b0280b0fe8b9a17c5797d87ba69faccab4085086d5dfa9
- route_changed: no
- safe_command: agentplane blueprint snapshot 202611281806-AXJ3M5

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202611281806-AXJ3M5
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

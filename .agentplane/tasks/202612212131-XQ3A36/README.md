---
id: "202612212131-XQ3A36"
title: "Check Writer directional table travel across spans"
result_summary: "Mapped Writer arrows before table selection release."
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
  updated_at: "2026-12-21T21:31:42.018Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-12-21T21:35:42.872Z"
  updated_by: "CODER"
  note: "Verified 7a19bb991 with 8 targeted Chrome and 3 geometry cases covering table travel, release and grapheme motion."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-12-21T21:35:43.360Z"
  updated_by: "EVALUATOR"
  note: "The first arrow after Shift uses the table axes and advances from the active selection point."
  evaluated_sha: "7a19bb9916c001af7e51e7a2e20dbcee3674e01f"
  blueprint_digest: "19808156a0780615f9d447f5627268cc9999b1c5756918042fcbe6911336e28b"
  evidence_refs:
    - ".agentplane/tasks/202612212131-XQ3A36/README.md"
    - ".agentplane/tasks/202612212131-XQ3A36/quality/20261221-213543360-recovery-context/quality-report.json"
    - ".agentplane/tasks/202612212131-XQ3A36/quality/20261221-213543360-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202612212131-XQ3A36/quality/20261221-213543360-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202612212131-XQ3A36/blueprint/resolved-snapshot.json"
    - "apps/office/e2e/writer-table-travel.spec.ts"
    - "apps/office/src/sw/browser/editor/writer-geometry.test.ts"
  findings:
    - "Mapping was based on Shift state instead of the table cursor existing before movement."
commit:
  hash: "7a19bb9916c001af7e51e7a2e20dbcee3674e01f"
  message: "🐛 XQ3A36 code: map Writer table arrows before releasing box selections"
comments:
  -
    author: "CODER"
    body: "Start: inspect Writer vertical and RTL table arrow navigation and selection across spans."
  -
    author: "CODER"
    body: "Verified: Eight focused Chrome and three geometry tests passed with merged cells and rotated or RTL text."
events:
  -
    type: "status"
    at: "2026-12-21T21:31:42.380Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: inspect Writer vertical and RTL table arrow navigation and selection across spans."
  -
    type: "verify"
    at: "2026-12-21T21:35:42.872Z"
    author: "CODER"
    state: "ok"
    note: "Verified 7a19bb991 with 8 targeted Chrome and 3 geometry cases covering table travel, release and grapheme motion."
  -
    type: "status"
    at: "2026-12-21T21:36:51.979Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: Eight focused Chrome and three geometry tests passed with merged cells and rotated or RTL text."
doc_version: 3
doc_updated_at: "2026-12-21T21:36:51.980Z"
doc_updated_by: "CODER"
description: "Review the existing Writer arrow and Shift navigation for vertical text and right-to-left tables, including merged cells, against LibreOffice and address confirmed differences."
sections:
  Summary: |-
    Check Writer directional table travel across spans

    Review the existing Writer arrow and Shift navigation for vertical text and right-to-left tables, including merged cells, against LibreOffice and address confirmed differences.
  Scope: |-
    - In scope: Review the existing Writer arrow and Shift navigation for vertical text and right-to-left tables, including merged cells, against LibreOffice and address confirmed differences.
    - Out of scope: unrelated refactors not required for "Check Writer directional table travel across spans".
  Plan: "Check Writer vertical and RTL table arrow navigation and selection across spans against upstream, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior."
  Verify Steps: "Trace SwEditWin key direction mapping, SwCursor and table frame layout. Run targeted Writer directional table travel and merged cell browser cases. Run scoped lint, typecheck and whitespace validation."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-12-21T21:35:42.872Z — VERIFY — ok

    By: CODER

    Note: Verified 7a19bb991 with 8 targeted Chrome and 3 geometry cases covering table travel, release and grapheme motion.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-21T21:35:42.232Z, excerpt_hash=sha256:31fa5899e263641108d7051585cb0e548afa16d460fe1c227896b612c9357f28

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612212131-XQ3A36/blueprint/resolved-snapshot.json
    - old_digest: 19808156a0780615f9d447f5627268cc9999b1c5756918042fcbe6911336e28b
    - current_digest: 19808156a0780615f9d447f5627268cc9999b1c5756918042fcbe6911336e28b
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202612212131-XQ3A36

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202612212131-XQ3A36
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
  Findings: "SwEditWin::KeyInput in edtwin.cxx maps the key with the table cursor active. ShellMoveCursor in move.cxx then calls MoveCursor and ResetSelect in select.cxx releases the selection at its point through KillPams and ClearMark. The adapter formerly rotated the release arrow by cell direction or let Chrome collapse the DOM range. Before 7a19bb991, three of four release cases failed in Chrome including RTL insertion and both rotated cell directions. Targeted writer-table-travel passed 8 Chrome cases after the change, including LTR, RTL, vertical table and both cell directions with Shift, Tab and insertion. Three writer-geometry Vitest cases passed including extended graphemes. Temporary local Chrome config removed. Vite build, scoped ESLint, typecheck and diff check passed."
id_source: "generated"
---
## Summary

Check Writer directional table travel across spans

Review the existing Writer arrow and Shift navigation for vertical text and right-to-left tables, including merged cells, against LibreOffice and address confirmed differences.

## Scope

- In scope: Review the existing Writer arrow and Shift navigation for vertical text and right-to-left tables, including merged cells, against LibreOffice and address confirmed differences.
- Out of scope: unrelated refactors not required for "Check Writer directional table travel across spans".

## Plan

Check Writer vertical and RTL table arrow navigation and selection across spans against upstream, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior.

## Verify Steps

Trace SwEditWin key direction mapping, SwCursor and table frame layout. Run targeted Writer directional table travel and merged cell browser cases. Run scoped lint, typecheck and whitespace validation.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-12-21T21:35:42.872Z — VERIFY — ok

By: CODER

Note: Verified 7a19bb991 with 8 targeted Chrome and 3 geometry cases covering table travel, release and grapheme motion.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-21T21:35:42.232Z, excerpt_hash=sha256:31fa5899e263641108d7051585cb0e548afa16d460fe1c227896b612c9357f28

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612212131-XQ3A36/blueprint/resolved-snapshot.json
- old_digest: 19808156a0780615f9d447f5627268cc9999b1c5756918042fcbe6911336e28b
- current_digest: 19808156a0780615f9d447f5627268cc9999b1c5756918042fcbe6911336e28b
- route_changed: no
- safe_command: agentplane blueprint snapshot 202612212131-XQ3A36

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202612212131-XQ3A36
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

SwEditWin::KeyInput in edtwin.cxx maps the key with the table cursor active. ShellMoveCursor in move.cxx then calls MoveCursor and ResetSelect in select.cxx releases the selection at its point through KillPams and ClearMark. The adapter formerly rotated the release arrow by cell direction or let Chrome collapse the DOM range. Before 7a19bb991, three of four release cases failed in Chrome including RTL insertion and both rotated cell directions. Targeted writer-table-travel passed 8 Chrome cases after the change, including LTR, RTL, vertical table and both cell directions with Shift, Tab and insertion. Three writer-geometry Vitest cases passed including extended graphemes. Temporary local Chrome config removed. Vite build, scoped ESLint, typecheck and diff check passed.

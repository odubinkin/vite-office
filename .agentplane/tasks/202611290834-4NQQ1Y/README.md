---
id: "202611290834-4NQQ1Y"
title: "Connect Writer frame styles to the Styles sidebar"
status: "DOING"
priority: "med"
owner: "CODER"
revision: 5
origin:
  system: "manual"
depends_on: []
tags:
  - "code"
  - "writer"
verify: []
plan_approval:
  state: "approved"
  updated_at: "2026-11-29T08:35:07.198Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "pending"
  updated_at: null
  updated_by: null
  note: null
  attempts: 0
commit: null
comments:
  -
    author: "CODER"
    body: "Start: connect the existing Writer frame style pool to the pinned Styles sidebar, native dispatch and named-format transport."
events:
  -
    type: "status"
    at: "2026-11-29T08:35:14.954Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: connect the existing Writer frame style pool to the pinned Styles sidebar, native dispatch and named-format transport."
doc_version: 3
doc_updated_at: "2026-11-29T08:35:14.954Z"
doc_updated_by: "CODER"
description: "Expose the existing document frame-style pool through the native Frame Styles family and normal sidebar selection. Port the native selected-fly style application transaction and preserve named parent identity through history, Worker transport and ODT."
sections:
  Summary: |-
    Connect Writer frame styles to the Styles sidebar

    Expose the existing document frame-style pool through the native Frame Styles family and normal sidebar selection. Port the native selected-fly style application transaction and preserve named parent identity through history, Worker transport and ODT.
  Scope: |-
    - In scope: Expose the existing document frame-style pool through the native Frame Styles family and normal sidebar selection. Port the native selected-fly style application transaction and preserve named parent identity through history, Worker transport and ODT.
    - Out of scope: unrelated refactors not required for "Connect Writer frame styles to the Styles sidebar".
  Plan: "Trace the pinned sidebar family, selected-fly apply and Undo owners. Add the native frame style inventory/query and use the existing Writer dispatch boundary. Implement selected-fly application over actual pooled formats and transfer named styles through existing filter graphs. Present the family in the native sidebar structure and verify the declared focused checks."
  Verify Steps: |-
    1. Use the pinned Styles sidebar frame family and Writer StyleApply contract. Exercise the normal double-click path, current frame style state, no frame selection and read-only behavior.
    2. Verify native style usage and resets, anchor and dimension handling, and one-step Undo/Redo. Reopen Worker and ODT and check the effective values and named style owner. Port applicable LibreOffice frame-style regression assertions.
    3. Run targeted frame/style/filter/UI tests, a browser interaction scenario, production build and touched static checks. Exclude the full suite.
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    <!-- END VERIFICATION RESULTS -->
  Rollback Plan: |-
    - Revert task-related commit(s).
    - Re-run required checks to confirm rollback safety.
  Findings: ""
id_source: "generated"
---
## Summary

Connect Writer frame styles to the Styles sidebar

Expose the existing document frame-style pool through the native Frame Styles family and normal sidebar selection. Port the native selected-fly style application transaction and preserve named parent identity through history, Worker transport and ODT.

## Scope

- In scope: Expose the existing document frame-style pool through the native Frame Styles family and normal sidebar selection. Port the native selected-fly style application transaction and preserve named parent identity through history, Worker transport and ODT.
- Out of scope: unrelated refactors not required for "Connect Writer frame styles to the Styles sidebar".

## Plan

Trace the pinned sidebar family, selected-fly apply and Undo owners. Add the native frame style inventory/query and use the existing Writer dispatch boundary. Implement selected-fly application over actual pooled formats and transfer named styles through existing filter graphs. Present the family in the native sidebar structure and verify the declared focused checks.

## Verify Steps

1. Use the pinned Styles sidebar frame family and Writer StyleApply contract. Exercise the normal double-click path, current frame style state, no frame selection and read-only behavior.
2. Verify native style usage and resets, anchor and dimension handling, and one-step Undo/Redo. Reopen Worker and ODT and check the effective values and named style owner. Port applicable LibreOffice frame-style regression assertions.
3. Run targeted frame/style/filter/UI tests, a browser interaction scenario, production build and touched static checks. Exclude the full suite.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings

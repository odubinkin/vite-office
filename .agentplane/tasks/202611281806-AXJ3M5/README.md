---
id: "202611281806-AXJ3M5"
title: "Connect Calc cell comment presentation and view options"
status: "DOING"
priority: "med"
owner: "CODER"
revision: 5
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
  state: "pending"
  updated_at: null
  updated_by: null
  note: null
  attempts: 0
commit: null
comments:
  -
    author: "CODER"
    body: "Start: continue direct-mode task in current checkout."
events:
  -
    type: "status"
    at: "2026-11-28T18:06:58.744Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: continue direct-mode task in current checkout."
doc_version: 3
doc_updated_at: "2026-11-28T18:06:58.744Z"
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
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings

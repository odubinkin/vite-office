---
id: "202612021011-XTXE47"
title: "Connect Calc tracked-change highlighting and filters"
status: "DOING"
priority: "med"
owner: "CODER"
revision: 5
origin:
  system: "manual"
depends_on:
  - "202612020951-7SPSWE"
tags:
  - "code"
verify: []
plan_approval:
  state: "approved"
  updated_at: "2026-12-02T10:12:09.554Z"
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
    body: "Start: connect the original imported tracked-change display and filters."
events:
  -
    type: "status"
    at: "2026-12-02T10:12:10.148Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: connect the original imported tracked-change display and filters."
doc_version: 3
doc_updated_at: "2026-12-02T10:12:10.148Z"
doc_updated_by: "CODER"
description: "Expose imported tracked changes in the native Show Changes dialog and worksheet. Add document-owned change-view settings, source filter semantics, and mirrored overlays for represented actions and move ranges."
sections:
  Summary: |-
    Connect Calc tracked-change highlighting and filters

    Expose imported tracked changes in the native Show Changes dialog and worksheet. Add document-owned change-view settings, source filter semantics, and mirrored overlays for represented actions and move ranges.
  Scope: |-
    - In scope: Expose imported tracked changes in the native Show Changes dialog and worksheet. Add document-owned change-view settings, source filter semantics, and mirrored overlays for represented actions and move ranges.
    - Out of scope: unrelated refactors not required for "Connect Calc tracked-change highlighting and filters".
  Plan: "Port ScChangeViewSettings and the original action admission and formatting helpers. Connect the modeless Show Changes slot to the original filters and range picker and render visible change ranges and move sources in the actual worksheet panes. Verify represented imported actions and preserve the native volatile viewing settings and original change metadata. Recording new changes and applying or rejecting imported edits require their own document mutation workflows."
  Verify Steps: "Run scoped one-worker Calc tests for loaded ODS change history, source visibility and date, author, comment, range and reviewed-status filters, modeless Show Changes and range selection, mirrored cell and structural markers and the neighboring grid and import modules. Run Office types, scoped style, lint and JSDoc, routing, dependencies, file size, Calc inventory and pinned provenance."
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

Connect Calc tracked-change highlighting and filters

Expose imported tracked changes in the native Show Changes dialog and worksheet. Add document-owned change-view settings, source filter semantics, and mirrored overlays for represented actions and move ranges.

## Scope

- In scope: Expose imported tracked changes in the native Show Changes dialog and worksheet. Add document-owned change-view settings, source filter semantics, and mirrored overlays for represented actions and move ranges.
- Out of scope: unrelated refactors not required for "Connect Calc tracked-change highlighting and filters".

## Plan

Port ScChangeViewSettings and the original action admission and formatting helpers. Connect the modeless Show Changes slot to the original filters and range picker and render visible change ranges and move sources in the actual worksheet panes. Verify represented imported actions and preserve the native volatile viewing settings and original change metadata. Recording new changes and applying or rejecting imported edits require their own document mutation workflows.

## Verify Steps

Run scoped one-worker Calc tests for loaded ODS change history, source visibility and date, author, comment, range and reviewed-status filters, modeless Show Changes and range selection, mirrored cell and structural markers and the neighboring grid and import modules. Run Office types, scoped style, lint and JSDoc, routing, dependencies, file size, Calc inventory and pinned provenance.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings

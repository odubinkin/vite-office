---
id: "202611290708-ZE0SVE"
title: "Connect Writer frame deletion and Unfloat Frame Content"
status: "DOING"
priority: "med"
owner: "CODER"
revision: 5
origin:
  system: "manual"
depends_on:
  - "202611290657-9DY1D8"
tags:
  - "code"
  - "writer"
task_kind: "code"
mutation_scope: "code"
verify: []
plan_approval:
  state: "approved"
  updated_at: "2026-11-29T07:08:46.666Z"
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
    at: "2026-11-29T07:08:52.608Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: continue direct-mode task in current checkout."
doc_version: 3
doc_updated_at: "2026-11-29T07:08:52.608Z"
doc_updated_by: "CODER"
description: "Admit complete table sections in selected frame deletion and restore. Connect the pinned UnfloatFrame context-menu slot to the native node range move and retained frame history. Verify live selection, original table ownership, deletion disposal and undo/redo in Writer and Chromium. Record the source-backed discrepancy in the separate unfloat button action."
sections:
  Summary: |-
    Connect Writer frame deletion and Unfloat Frame Content

    Admit complete table sections in selected frame deletion and restore. Connect the pinned UnfloatFrame context-menu slot to the native node range move and retained frame history. Verify live selection, original table ownership, deletion disposal and undo/redo in Writer and Chromium. Record the source-backed discrepancy in the separate unfloat button action.
  Scope: |-
    - In scope: Admit complete table sections in selected frame deletion and restore. Connect the pinned UnfloatFrame context-menu slot to the native node range move and retained frame history. Verify live selection, original table ownership, deletion disposal and undo/redo in Writer and Chromium. Record the source-backed discrepancy in the separate unfloat button action.
    - Out of scope: unrelated refactors not required for "Connect Writer frame deletion and Unfloat Frame Content".
  Plan: "Admit complete table sections in native fly deletion and correct remaining cursor indices at the anchor. Implement reversible unfloat of supported text and complete tables through native node range movement and frame deletion; register the original popup command. Verify retention and history disposal, port the pinned unfloat regression, cover the browser on a split floating table and record the different upstream overlay button history policy."
  Verify Steps: |-
    1. Delete a selected floating table through the normal keyboard route. Verify the original graph and continuation layout are restored through Undo and released when detached history is discarded.
    2. Use Unfloat Frame Content from the frame context menu and verify the original table moves outside the frame, with reversible selection and node ownership. Cover an original text frame as well.
    3. Run scoped Writer and Chromium layout/history tests, build, resources and static checks.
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

Connect Writer frame deletion and Unfloat Frame Content

Admit complete table sections in selected frame deletion and restore. Connect the pinned UnfloatFrame context-menu slot to the native node range move and retained frame history. Verify live selection, original table ownership, deletion disposal and undo/redo in Writer and Chromium. Record the source-backed discrepancy in the separate unfloat button action.

## Scope

- In scope: Admit complete table sections in selected frame deletion and restore. Connect the pinned UnfloatFrame context-menu slot to the native node range move and retained frame history. Verify live selection, original table ownership, deletion disposal and undo/redo in Writer and Chromium. Record the source-backed discrepancy in the separate unfloat button action.
- Out of scope: unrelated refactors not required for "Connect Writer frame deletion and Unfloat Frame Content".

## Plan

Admit complete table sections in native fly deletion and correct remaining cursor indices at the anchor. Implement reversible unfloat of supported text and complete tables through native node range movement and frame deletion; register the original popup command. Verify retention and history disposal, port the pinned unfloat regression, cover the browser on a split floating table and record the different upstream overlay button history policy.

## Verify Steps

1. Delete a selected floating table through the normal keyboard route. Verify the original graph and continuation layout are restored through Undo and released when detached history is discarded.
2. Use Unfloat Frame Content from the frame context menu and verify the original table moves outside the frame, with reversible selection and node ownership. Cover an original text frame as well.
3. Run scoped Writer and Chromium layout/history tests, build, resources and static checks.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings

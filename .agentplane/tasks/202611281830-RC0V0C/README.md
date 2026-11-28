---
id: "202611281830-RC0V0C"
title: "Connect Calc comment deletion and document undo snapshots"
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
  updated_at: "2026-11-28T18:30:34.150Z"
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
    at: "2026-11-28T18:30:34.739Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: continue direct-mode task in current checkout."
doc_version: 3
doc_updated_at: "2026-11-28T18:30:34.739Z"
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
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings

---
id: "202612040320-Z0ZGPM"
title: "Connect Calc Paste Special Comments to native clipboard note ownership"
status: "DOING"
priority: "med"
owner: "CODER"
revision: 7
origin:
  system: "manual"
depends_on:
  - "202612040303-KNZAG7"
tags:
  - "calc"
  - "clipboard"
  - "comments"
task_kind: "code"
mutation_scope: "code"
verify: []
plan_approval:
  state: "approved"
  updated_at: "2026-12-04T03:21:13.884Z"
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
    body: "Start: connect native Comments flags and note clipboard transfer, overwrite warning and undo to the existing Calc owners."
events:
  -
    type: "status"
    at: "2026-12-04T03:21:32.238Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: connect native Comments flags and note clipboard transfer, overwrite warning and undo to the existing Calc owners."
doc_version: 3
doc_updated_at: "2026-12-04T03:21:32.238Z"
doc_updated_by: "CODER"
description: "Enable the existing Paste Special Comments control and align note copy, transpose, overwrite, skip-empty, linked/structural paste and undo with the native Calc clipboard and note stores."
sections:
  Summary: |-
    Connect Calc Paste Special Comments to native clipboard note ownership

    Enable the existing Paste Special Comments control and align note copy, transpose, overwrite, skip-empty, linked/structural paste and undo with the native Calc clipboard and note stores.
  Scope: "Expose original Paste Special Comments and route note masks through real clipboard and ScPostIt data. Preserve note identity, independent payload and position, and original scalar, skipped, transpose and copy versus cut behavior. Match native overwrite warning and clipboard undo/redo. Existing browser transfer policy and unavailable desktop caption/drawing services retain their current boundaries."
  Plan: "Compare the pinned dialog note flags, note store cloning and selection, destination deletion and replacement warning, and snapshot behavior. Implement through the native Calc clipboard data and dialog owners. Port the pinned note regressions and validate the affected modules."
  Verify Steps: "1. Port the covered pinned note-copy and Paste Special regressions and run focused browser/model checks for note-only paste, warning, skips, transpose, combined paste and undo/redo. 2. Run affected clipboard, document note, structural paste and linked-area checks. 3. Verify typecheck, resources, scoped lint, Prettier, JSDoc, file size, boundaries, provenance and diff."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    <!-- END VERIFICATION RESULTS -->
  Rollback Plan: "Revert the implementation commit to restore the prior clipboard note admission. No user file migration, external write or configuration change is planned."
  Findings: ""
id_source: "generated"
---
## Summary

Connect Calc Paste Special Comments to native clipboard note ownership

Enable the existing Paste Special Comments control and align note copy, transpose, overwrite, skip-empty, linked/structural paste and undo with the native Calc clipboard and note stores.

## Scope

Expose original Paste Special Comments and route note masks through real clipboard and ScPostIt data. Preserve note identity, independent payload and position, and original scalar, skipped, transpose and copy versus cut behavior. Match native overwrite warning and clipboard undo/redo. Existing browser transfer policy and unavailable desktop caption/drawing services retain their current boundaries.

## Plan

Compare the pinned dialog note flags, note store cloning and selection, destination deletion and replacement warning, and snapshot behavior. Implement through the native Calc clipboard data and dialog owners. Port the pinned note regressions and validate the affected modules.

## Verify Steps

1. Port the covered pinned note-copy and Paste Special regressions and run focused browser/model checks for note-only paste, warning, skips, transpose, combined paste and undo/redo. 2. Run affected clipboard, document note, structural paste and linked-area checks. 3. Verify typecheck, resources, scoped lint, Prettier, JSDoc, file size, boundaries, provenance and diff.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

Revert the implementation commit to restore the prior clipboard note admission. No user file migration, external write or configuration change is planned.

## Findings

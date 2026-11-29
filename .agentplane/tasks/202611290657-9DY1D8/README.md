---
id: "202611290657-9DY1D8"
title: "Paginate Writer floating tables with the native split item"
status: "DOING"
priority: "med"
owner: "CODER"
revision: 5
origin:
  system: "manual"
depends_on:
  - "202611290646-XVWTAC"
tags:
  - "code"
  - "writer"
task_kind: "code"
mutation_scope: "code"
verify: []
plan_approval:
  state: "approved"
  updated_at: "2026-11-29T06:57:23.140Z"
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
    at: "2026-11-29T06:57:28.627Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: continue direct-mode task in current checkout."
doc_version: 3
doc_updated_at: "2026-11-29T06:57:28.627Z"
doc_updated_by: "CODER"
description: "Connect body-anchored single-table frame split to native table rows and Writer page layout. Paint editable master and continuation occurrences, preserve source table ownership and repeated headers, and verify enable/disable in Writer and Chromium."
sections:
  Summary: |-
    Paginate Writer floating tables with the native split item

    Connect body-anchored single-table frame split to native table rows and Writer page layout. Paint editable master and continuation occurrences, preserve source table ownership and repeated headers, and verify enable/disable in Writer and Chromium.
  Scope: |-
    - In scope: Connect body-anchored single-table frame split to native table rows and Writer page layout. Paint editable master and continuation occurrences, preserve source table ownership and repeated headers, and verify enable/disable in Writer and Chromium.
    - Out of scope: unrelated refactors not required for "Paginate Writer floating tables with the native split item".
  Plan: "Feed measured rows of eligible single-table body flies into the existing Writer page formatter. Carry the retained model frame/table and row range through physical page fragments and paint them through the native editable frame/table views. Preserve repeated headings, size exchange and settings, verify split enable/disable with targeted tests only."
  Verify Steps: |-
    1. Verify a body-anchored fly master and its original rows continue onto subsequent page fragments without duplicating model nodes.
    2. Verify native split enable/disable and repeated header rows, including through the Frame dialog in Chromium.
    3. Run scoped Writer layout, frame, and browser tests, production build, and static checks.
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

Paginate Writer floating tables with the native split item

Connect body-anchored single-table frame split to native table rows and Writer page layout. Paint editable master and continuation occurrences, preserve source table ownership and repeated headers, and verify enable/disable in Writer and Chromium.

## Scope

- In scope: Connect body-anchored single-table frame split to native table rows and Writer page layout. Paint editable master and continuation occurrences, preserve source table ownership and repeated headers, and verify enable/disable in Writer and Chromium.
- Out of scope: unrelated refactors not required for "Paginate Writer floating tables with the native split item".

## Plan

Feed measured rows of eligible single-table body flies into the existing Writer page formatter. Carry the retained model frame/table and row range through physical page fragments and paint them through the native editable frame/table views. Preserve repeated headings, size exchange and settings, verify split enable/disable with targeted tests only.

## Verify Steps

1. Verify a body-anchored fly master and its original rows continue onto subsequent page fragments without duplicating model nodes.
2. Verify native split enable/disable and repeated header rows, including through the Frame dialog in Chromium.
3. Run scoped Writer layout, frame, and browser tests, production build, and static checks.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings

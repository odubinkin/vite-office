---
id: "202612021033-8JDYH4"
title: "Connect Calc document properties to the native metadata owner"
status: "DOING"
priority: "med"
owner: "CODER"
revision: 5
origin:
  system: "manual"
depends_on:
  - "202612021011-XTXE47"
tags:
  - "code"
verify: []
plan_approval:
  state: "approved"
  updated_at: "2026-12-02T10:33:32.502Z"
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
    body: "Start: wire the native Calc document properties dialog and metadata updates."
events:
  -
    type: "status"
    at: "2026-12-02T10:33:33.085Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: wire the native Calc document properties dialog and metadata updates."
doc_version: 3
doc_updated_at: "2026-12-02T10:33:33.085Z"
doc_updated_by: "CODER"
description: "Wire File Properties through SID_DOCINFO and the native document properties owner. Implement General, Description, Custom Properties, Font and Calc Statistics pages, native UpdatedProperties prefix updates, and targeted ODS and UI verification. Keep existing browser file lifecycle and online tab availability."
sections:
  Summary: |-
    Connect Calc document properties to the native metadata owner

    Wire File Properties through SID_DOCINFO and the native document properties owner. Implement General, Description, Custom Properties, Font and Calc Statistics pages, native UpdatedProperties prefix updates, and targeted ODS and UI verification. Keep existing browser file lifecycle and online tab availability.
  Scope: |-
    - In scope: Wire File Properties through SID_DOCINFO and the native document properties owner. Implement General, Description, Custom Properties, Font and Calc Statistics pages, native UpdatedProperties prefix updates, and targeted ODS and UI verification. Keep existing browser file lifecycle and online tab availability.
    - Out of scope: unrelated refactors not required for "Connect Calc document properties to the native metadata owner".
  Plan: "Reuse the document metadata owner and native item slots; apply changes only when a notebook draft is accepted. Wire shared Sfx pages and Calc-specific font/statistics to the active workbook. Port prefix-update regression and check ODS persistence. Record source provenance and verify the task."
  Verify Steps: "Compare SID_DOCINFO, notebook order and source fields to pinned sfx2 and sc. Exercise actual File Properties dispatch, cancellation, document dirty state, Calc statistics, custom property replacement and selected font settings. Round-trip properties through the Calc ODS Worker. Run only affected Calc and shared tests, office typecheck and applicable scoped registry and repository checks."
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

Connect Calc document properties to the native metadata owner

Wire File Properties through SID_DOCINFO and the native document properties owner. Implement General, Description, Custom Properties, Font and Calc Statistics pages, native UpdatedProperties prefix updates, and targeted ODS and UI verification. Keep existing browser file lifecycle and online tab availability.

## Scope

- In scope: Wire File Properties through SID_DOCINFO and the native document properties owner. Implement General, Description, Custom Properties, Font and Calc Statistics pages, native UpdatedProperties prefix updates, and targeted ODS and UI verification. Keep existing browser file lifecycle and online tab availability.
- Out of scope: unrelated refactors not required for "Connect Calc document properties to the native metadata owner".

## Plan

Reuse the document metadata owner and native item slots; apply changes only when a notebook draft is accepted. Wire shared Sfx pages and Calc-specific font/statistics to the active workbook. Port prefix-update regression and check ODS persistence. Record source provenance and verify the task.

## Verify Steps

Compare SID_DOCINFO, notebook order and source fields to pinned sfx2 and sc. Exercise actual File Properties dispatch, cancellation, document dirty state, Calc statistics, custom property replacement and selected font settings. Round-trip properties through the Calc ODS Worker. Run only affected Calc and shared tests, office typecheck and applicable scoped registry and repository checks.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings

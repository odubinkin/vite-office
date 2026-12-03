---
id: "202612031228-RMXR8Z"
title: "Connect Calc external area links to the Links dialog and Navigator"
status: "DOING"
priority: "med"
owner: "CODER"
revision: 5
origin:
  system: "manual"
depends_on:
  - "202612031037-37DDVB"
tags:
  - "calc"
task_kind: "code"
mutation_scope: "code"
verify:
  - "Run focused mounted Links and Navigator, area link ODS round trip and link history tests."
  - "Run office typecheck, scoped lint, formatting, JSDoc, module boundaries, file-size and provenance checks."
plan_approval:
  state: "approved"
  updated_at: "2026-12-03T12:29:42.041Z"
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
    at: "2026-12-03T12:30:25.035Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: continue direct-mode task in current checkout."
doc_version: 3
doc_updated_at: "2026-12-03T12:30:25.035Z"
doc_updated_by: "CODER"
description: "Expose the original Edit Links dialog for loaded native external range links, their source and selection state, break confirmation and native reversible metadata removal while preserving destination data. Show live area links in the Navigator using the existing document LinkManager."
sections:
  Summary: |-
    Connect Calc external area links to the Links dialog and Navigator

    Expose the original Edit Links dialog for loaded native external range links, their source and selection state, break confirmation and native reversible metadata removal while preserving destination data. Show live area links in the Navigator using the existing document LinkManager.
  Scope: |-
    - In scope: Expose the original Edit Links dialog for loaded native external range links, their source and selection state, break confirmation and native reversible metadata removal while preserving destination data. Show live area links in the Navigator using the existing document LinkManager.
    - Out of scope: unrelated refactors not required for "Connect Calc external area links to the Links dialog and Navigator".
  Plan: "Use the native SID_LINKS admission and CUI BaseLinksDialog list, selection, detail and confirmation structure for Calc's represented external area links. Add the Sfx2 file-source display and removal contracts where needed, route break through Calc area-link history and stream invalidation, and retain the linked data already in worksheet cells. Populate and navigate the original Navigator area-link category from the same manager. Wire viewport modal lifecycle and document identity, test ODS and Worker round trips and linked worksheet data. Refresh and Change Source depend on the native source-file refresh subsystem and are outside this registered-metadata task."
  Verify Steps: |-
    1. Check the actual Edit Links slot and loaded ODS area-link metadata through the mounted Calc workspace. Verify ordered rows, full source details, file-link manual state, repeated open/close, and the modal input gate.
    2. Verify single and multiple Break Link, cancellation, one native history action per link, unrelated cell data, Navigator destinations, and ODS and Worker persistence after mutation and undo.
    3. Run office typecheck, scoped format, ESLint, JSDoc, module boundary and authored-file size checks. Validate source and capability provenance against the pinned dialog, worksheet slot, Navigator and area-link undo sources.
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

Connect Calc external area links to the Links dialog and Navigator

Expose the original Edit Links dialog for loaded native external range links, their source and selection state, break confirmation and native reversible metadata removal while preserving destination data. Show live area links in the Navigator using the existing document LinkManager.

## Scope

- In scope: Expose the original Edit Links dialog for loaded native external range links, their source and selection state, break confirmation and native reversible metadata removal while preserving destination data. Show live area links in the Navigator using the existing document LinkManager.
- Out of scope: unrelated refactors not required for "Connect Calc external area links to the Links dialog and Navigator".

## Plan

Use the native SID_LINKS admission and CUI BaseLinksDialog list, selection, detail and confirmation structure for Calc's represented external area links. Add the Sfx2 file-source display and removal contracts where needed, route break through Calc area-link history and stream invalidation, and retain the linked data already in worksheet cells. Populate and navigate the original Navigator area-link category from the same manager. Wire viewport modal lifecycle and document identity, test ODS and Worker round trips and linked worksheet data. Refresh and Change Source depend on the native source-file refresh subsystem and are outside this registered-metadata task.

## Verify Steps

1. Check the actual Edit Links slot and loaded ODS area-link metadata through the mounted Calc workspace. Verify ordered rows, full source details, file-link manual state, repeated open/close, and the modal input gate.
2. Verify single and multiple Break Link, cancellation, one native history action per link, unrelated cell data, Navigator destinations, and ODS and Worker persistence after mutation and undo.
3. Run office typecheck, scoped format, ESLint, JSDoc, module boundary and authored-file size checks. Validate source and capability provenance against the pinned dialog, worksheet slot, Navigator and area-link undo sources.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings

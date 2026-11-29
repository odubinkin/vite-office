---
id: "202611290935-4D31VZ"
title: "Connect Writer page styles to the Styles sidebar"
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
  updated_at: "2026-11-29T09:35:24.268Z"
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
    at: "2026-11-29T09:35:30.084Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: continue direct-mode task in current checkout."
doc_version: 3
doc_updated_at: "2026-11-29T09:35:30.084Z"
doc_updated_by: "CODER"
description: "Expose the original PageStyle status and StyleApply dispatch, physical page and flow-owner assignment with one undo action, builtin page pools, and layout and ODT persistence for the represented page styling model."
sections:
  Summary: |-
    Connect Writer page styles to the Styles sidebar

    Expose the original PageStyle status and StyleApply dispatch, physical page and flow-owner assignment with one undo action, builtin page pools, and layout and ODT persistence for the represented page styling model.
  Scope: |-
    - In scope: Expose the original PageStyle status and StyleApply dispatch, physical page and flow-owner assignment with one undo action, builtin page pools, and layout and ODT persistence for the represented page styling model.
    - Out of scope: unrelated refactors not required for "Connect Writer page styles to the Styles sidebar".
  Plan: |-
    1. Complete the native builtin page descriptor pool defaults used by the style list and expose the original PageStyle slot and command.
    2. Connect physical page lookup and backward body-flow resolution with existing paragraph and table undo, preserving page restart offsets and applying page assignments through the native layout and ODT paths.
    3. Wire the Page Styles family in native order, reuse current-page selection state for Page Style, and verify native, ODT, and browser behavior with focused checks.
  Verify Steps: |-
    1. Run Writer page-pool, command, layout, table and ODT regression tests for physical selection, own and inherited assignments, page-number preservation and undo/redo.
    2. Run the production build and targeted Chromium Writer sidebar scenarios for Page Styles, visible page geometry and focus.
    3. Run source provenance, dependency, source tree, file-size and touched lint/format checks. Confirm clean tracked state after closure.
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

Connect Writer page styles to the Styles sidebar

Expose the original PageStyle status and StyleApply dispatch, physical page and flow-owner assignment with one undo action, builtin page pools, and layout and ODT persistence for the represented page styling model.

## Scope

- In scope: Expose the original PageStyle status and StyleApply dispatch, physical page and flow-owner assignment with one undo action, builtin page pools, and layout and ODT persistence for the represented page styling model.
- Out of scope: unrelated refactors not required for "Connect Writer page styles to the Styles sidebar".

## Plan

1. Complete the native builtin page descriptor pool defaults used by the style list and expose the original PageStyle slot and command.
2. Connect physical page lookup and backward body-flow resolution with existing paragraph and table undo, preserving page restart offsets and applying page assignments through the native layout and ODT paths.
3. Wire the Page Styles family in native order, reuse current-page selection state for Page Style, and verify native, ODT, and browser behavior with focused checks.

## Verify Steps

1. Run Writer page-pool, command, layout, table and ODT regression tests for physical selection, own and inherited assignments, page-number preservation and undo/redo.
2. Run the production build and targeted Chromium Writer sidebar scenarios for Page Styles, visible page geometry and focus.
3. Run source provenance, dependency, source tree, file-size and touched lint/format checks. Confirm clean tracked state after closure.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings

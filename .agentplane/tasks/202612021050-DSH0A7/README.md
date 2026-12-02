---
id: "202612021050-DSH0A7"
title: "Connect Calc View options for worksheet window and visual aids"
status: "DOING"
priority: "med"
owner: "CODER"
revision: 5
origin:
  system: "manual"
depends_on:
  - "202612021033-8JDYH4"
tags:
  - "code"
verify: []
plan_approval:
  state: "approved"
  updated_at: "2026-12-02T10:50:21.658Z"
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
    body: "Start: connect the worksheet window and visual aids groups to existing Calc options."
events:
  -
    type: "status"
    at: "2026-12-02T10:50:22.240Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: connect the worksheet window and visual aids groups to existing Calc options."
doc_version: 3
doc_updated_at: "2026-12-02T10:50:22.240Z"
doc_updated_by: "CODER"
description: "Extend the native Calc View page with existing sheet window and visual aide owners. Wire header, sheet tabs, outline, scrollbars, page breaks, pointer and grid modes to actual worksheet rendering, with native draft and persistence ownership."
sections:
  Summary: |-
    Connect Calc View options for worksheet window and visual aids

    Extend the native Calc View page with existing sheet window and visual aide owners. Wire header, sheet tabs, outline, scrollbars, page breaks, pointer and grid modes to actual worksheet rendering, with native draft and persistence ownership.
  Scope: |-
    - In scope: Extend the native Calc View page with existing sheet window and visual aide owners. Wire header, sheet tabs, outline, scrollbars, page breaks, pointer and grid modes to actual worksheet rendering, with native draft and persistence ownership.
    - Out of scope: unrelated refactors not required for "Connect Calc View options for worksheet window and visual aids".
  Plan: "Use ScTpViewItem and ScViewOptions for source Window and Visual Aids controls, cell surface CSS rendering, and native profile versus ODF property ownership. Extend Calc workflow/profile adapters and Worker record fields as needed. Port focused source-driven tests and register provenance for affected modules."
  Verify Steps: "Confirm native tpview groups, grid selector mapping, saved/accepted/reset lifecycle and layout flags. Mount Calc Options to exercise real grid mode, headers, tabs, outline, page breaks, scrollbars and pointer, and check native ODF view flags and profile fallback through Worker/session boundaries. Run only affected options, view/render and ODS tests plus office typecheck and scoped repository/registry checks."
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

Connect Calc View options for worksheet window and visual aids

Extend the native Calc View page with existing sheet window and visual aide owners. Wire header, sheet tabs, outline, scrollbars, page breaks, pointer and grid modes to actual worksheet rendering, with native draft and persistence ownership.

## Scope

- In scope: Extend the native Calc View page with existing sheet window and visual aide owners. Wire header, sheet tabs, outline, scrollbars, page breaks, pointer and grid modes to actual worksheet rendering, with native draft and persistence ownership.
- Out of scope: unrelated refactors not required for "Connect Calc View options for worksheet window and visual aids".

## Plan

Use ScTpViewItem and ScViewOptions for source Window and Visual Aids controls, cell surface CSS rendering, and native profile versus ODF property ownership. Extend Calc workflow/profile adapters and Worker record fields as needed. Port focused source-driven tests and register provenance for affected modules.

## Verify Steps

Confirm native tpview groups, grid selector mapping, saved/accepted/reset lifecycle and layout flags. Mount Calc Options to exercise real grid mode, headers, tabs, outline, page breaks, scrollbars and pointer, and check native ODF view flags and profile fallback through Worker/session boundaries. Run only affected options, view/render and ODS tests plus office typecheck and scoped repository/registry checks.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings

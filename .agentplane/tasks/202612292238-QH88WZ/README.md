---
id: "202612292238-QH88WZ"
title: "Align checkbox keyboard cancellation across table and cell dialogs"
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
  updated_at: "2026-12-29T22:39:42.117Z"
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
    body: "Start: Reproduce checkbox cancellation in Writer and Calc and share the verified behavior."
events:
  -
    type: "status"
    at: "2026-12-29T22:39:42.473Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Reproduce checkbox cancellation in Writer and Calc and share the verified behavior."
doc_version: 3
doc_updated_at: "2026-12-29T22:39:42.473Z"
doc_updated_by: "CODER"
description: "Audit existing Writer and Calc dialog checkbox press, cancellation and focus loss against pinned VCL. Share verified keyboard handling across connected table and cell dialogs and test it without adding commands."
sections:
  Summary: |-
    Align checkbox keyboard cancellation across table and cell dialogs

    Audit existing Writer and Calc dialog checkbox press, cancellation and focus loss against pinned VCL. Share verified keyboard handling across connected table and cell dialogs and test it without adding commands.
  Scope: |-
    - In scope: Audit existing Writer and Calc dialog checkbox press, cancellation and focus loss against pinned VCL. Share verified keyboard handling across connected table and cell dialogs and test it without adding commands.
    - Out of scope: unrelated refactors not required for "Align checkbox keyboard cancellation across table and cell dialogs".
  Plan: "Compare checkbox Space press and cancellation with pinned VCL. Reproduce in Writer Insert Table and Calc metric forms. Share behavior across the existing four handleDialogControls forms with checkboxes, preserving command and text handling."
  Verify Steps: "Check pinned CheckBox key and focus methods. Run targeted Writer and Calc dialog unit tests, Chrome insertion, metric and deletion scenarios, scoped ESLint, Prettier and git diff --check."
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

Align checkbox keyboard cancellation across table and cell dialogs

Audit existing Writer and Calc dialog checkbox press, cancellation and focus loss against pinned VCL. Share verified keyboard handling across connected table and cell dialogs and test it without adding commands.

## Scope

- In scope: Audit existing Writer and Calc dialog checkbox press, cancellation and focus loss against pinned VCL. Share verified keyboard handling across connected table and cell dialogs and test it without adding commands.
- Out of scope: unrelated refactors not required for "Align checkbox keyboard cancellation across table and cell dialogs".

## Plan

Compare checkbox Space press and cancellation with pinned VCL. Reproduce in Writer Insert Table and Calc metric forms. Share behavior across the existing four handleDialogControls forms with checkboxes, preserving command and text handling.

## Verify Steps

Check pinned CheckBox key and focus methods. Run targeted Writer and Calc dialog unit tests, Chrome insertion, metric and deletion scenarios, scoped ESLint, Prettier and git diff --check.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings

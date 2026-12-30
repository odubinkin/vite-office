---
id: "202612301036-TD6MF6"
title: "Keep Writer cursor and search matches clear of the Find and Replace dialog"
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
  updated_at: "2026-12-30T10:36:39.748Z"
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
    body: "Start: Compare pinned Writer CareChildWin and Scroll logic, reproduce obscured results, apply measured search panel bounds when revealing cursor points, test placement, focus and unchanged visible results, verify and commit."
events:
  -
    type: "status"
    at: "2026-12-30T10:36:40.112Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Compare pinned Writer CareChildWin and Scroll logic, reproduce obscured results, apply measured search panel bounds when revealing cursor points, test placement, focus and unchanged visible results, verify and commit."
doc_version: 3
doc_updated_at: "2026-12-30T10:36:40.112Z"
doc_updated_by: "CODER"
description: "Implement existing SwView::Scroll care dialog geometry on the paged Writer surface for Find and Replace; avoid unnecessary scrolling and preserve focus and search semantics."
sections:
  Summary: |-
    Keep Writer cursor and search matches clear of the Find and Replace dialog

    Implement existing SwView::Scroll care dialog geometry on the paged Writer surface for Find and Replace; avoid unnecessary scrolling and preserve focus and search semantics.
  Scope: |-
    - In scope: Implement existing SwView::Scroll care dialog geometry on the paged Writer surface for Find and Replace; avoid unnecessary scrolling and preserve focus and search semantics.
    - Out of scope: unrelated refactors not required for "Keep Writer cursor and search matches clear of the Find and Replace dialog".
  Plan: "Compare pinned Writer CareChildWin and Scroll logic, reproduce obscured results, apply measured search panel bounds when revealing cursor points, test placement, focus and unchanged visible results, verify and commit."
  Verify Steps: "Run focused Writer cursor geometry and search tests, Chrome search and viewport checks, build, scoped types, lint, formatting and diff checks. Confirm unobstructed results stay still and covered text scrolls clear."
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

Keep Writer cursor and search matches clear of the Find and Replace dialog

Implement existing SwView::Scroll care dialog geometry on the paged Writer surface for Find and Replace; avoid unnecessary scrolling and preserve focus and search semantics.

## Scope

- In scope: Implement existing SwView::Scroll care dialog geometry on the paged Writer surface for Find and Replace; avoid unnecessary scrolling and preserve focus and search semantics.
- Out of scope: unrelated refactors not required for "Keep Writer cursor and search matches clear of the Find and Replace dialog".

## Plan

Compare pinned Writer CareChildWin and Scroll logic, reproduce obscured results, apply measured search panel bounds when revealing cursor points, test placement, focus and unchanged visible results, verify and commit.

## Verify Steps

Run focused Writer cursor geometry and search tests, Chrome search and viewport checks, build, scoped types, lint, formatting and diff checks. Confirm unobstructed results stay still and covered text scrolls clear.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings

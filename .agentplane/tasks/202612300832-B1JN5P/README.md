---
id: "202612300832-B1JN5P"
title: "Reveal Writer hyperlink formatting on later pages"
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
  updated_at: "2026-12-30T08:32:54.789Z"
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
    body: "Start: Compare hyperlink commands with SwCursorShell EndAction and test late-page selection reveal."
events:
  -
    type: "status"
    at: "2026-12-30T08:32:55.198Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Compare hyperlink commands with SwCursorShell EndAction and test late-page selection reveal."
doc_version: 3
doc_updated_at: "2026-12-30T08:32:55.198Z"
doc_updated_by: "CODER"
description: "Audit existing hyperlink formatting and character history paths against SwCursorShell SCROLLWIN. Preserve active selection and document focus in body and table and leave cancellation without scrolling."
sections:
  Summary: |-
    Reveal Writer hyperlink formatting on later pages

    Audit existing hyperlink formatting and character history paths against SwCursorShell SCROLLWIN. Preserve active selection and document focus in body and table and leave cancellation without scrolling.
  Scope: |-
    - In scope: Audit existing hyperlink formatting and character history paths against SwCursorShell SCROLLWIN. Preserve active selection and document focus in body and table and leave cancellation without scrolling.
    - Out of scope: unrelated refactors not required for "Reveal Writer hyperlink formatting on later pages".
  Plan: "Reproduce stationary selection changes for Writer hyperlinks. Follow the active range on applied character actions and history without changing cancellation, focus ownership or locked table drags. Verify both document contexts."
  Verify Steps: "Compare SwTextShell and SwCursorShell with later-page hyperlink selection in body and table. Run targeted Writer hyperlink and viewport Chrome coverage, Writer shell tests, Vite build, scoped TypeScript, lint, formatting and diff checks."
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

Reveal Writer hyperlink formatting on later pages

Audit existing hyperlink formatting and character history paths against SwCursorShell SCROLLWIN. Preserve active selection and document focus in body and table and leave cancellation without scrolling.

## Scope

- In scope: Audit existing hyperlink formatting and character history paths against SwCursorShell SCROLLWIN. Preserve active selection and document focus in body and table and leave cancellation without scrolling.
- Out of scope: unrelated refactors not required for "Reveal Writer hyperlink formatting on later pages".

## Plan

Reproduce stationary selection changes for Writer hyperlinks. Follow the active range on applied character actions and history without changing cancellation, focus ownership or locked table drags. Verify both document contexts.

## Verify Steps

Compare SwTextShell and SwCursorShell with later-page hyperlink selection in body and table. Run targeted Writer hyperlink and viewport Chrome coverage, Writer shell tests, Vite build, scoped TypeScript, lint, formatting and diff checks.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings

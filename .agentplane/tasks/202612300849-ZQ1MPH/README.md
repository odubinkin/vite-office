---
id: "202612300849-ZQ1MPH"
title: "Keep active Writer and Calc dialog tabs visible through resize"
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
  updated_at: "2026-12-30T08:49:56.312Z"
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
    body: "Start: Reproduce selected tab clipping while resizing and compare focus and navigation with VCL."
events:
  -
    type: "status"
    at: "2026-12-30T08:49:56.706Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Reproduce selected tab clipping while resizing and compare focus and navigation with VCL."
doc_version: 3
doc_updated_at: "2026-12-30T08:49:56.706Z"
doc_updated_by: "CODER"
description: "Audit existing scrollable notebook strips. Preserve the current page and field focus across compact and desktop layouts and support vertical travel in displayed side tabs."
sections:
  Summary: |-
    Keep active Writer and Calc dialog tabs visible through resize

    Audit existing scrollable notebook strips. Preserve the current page and field focus across compact and desktop layouts and support vertical travel in displayed side tabs.
  Scope: |-
    - In scope: Audit existing scrollable notebook strips. Preserve the current page and field focus across compact and desktop layouts and support vertical travel in displayed side tabs.
    - Out of scope: unrelated refactors not required for "Keep active Writer and Calc dialog tabs visible through resize".
  Plan: "Exercise selected tabs in both axes during resizing. Extend shared strip visibility and orientation handling, apply to existing scrollable dialogs, preserve field focus and validate keyboard and pointer paths."
  Verify Steps: "Compare pinned VCL tab layout and arrow handling. Test compact and short Writer/Calc dialogs in Chrome, checking visible active tabs, keyboard travel and unchanged focus and drafts. Run build, scoped TypeScript, lint, formatting and diff checks."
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

Keep active Writer and Calc dialog tabs visible through resize

Audit existing scrollable notebook strips. Preserve the current page and field focus across compact and desktop layouts and support vertical travel in displayed side tabs.

## Scope

- In scope: Audit existing scrollable notebook strips. Preserve the current page and field focus across compact and desktop layouts and support vertical travel in displayed side tabs.
- Out of scope: unrelated refactors not required for "Keep active Writer and Calc dialog tabs visible through resize".

## Plan

Exercise selected tabs in both axes during resizing. Extend shared strip visibility and orientation handling, apply to existing scrollable dialogs, preserve field focus and validate keyboard and pointer paths.

## Verify Steps

Compare pinned VCL tab layout and arrow handling. Test compact and short Writer/Calc dialogs in Chrome, checking visible active tabs, keyboard travel and unchanged focus and drafts. Run build, scoped TypeScript, lint, formatting and diff checks.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings

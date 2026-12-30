---
id: "202612300200-1HDSGW"
title: "Audit Writer Tab travel and row insertion around merged table cells"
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
  updated_at: "2026-12-30T02:00:36.804Z"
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
    body: "Start: Audit Writer Tab and Shift Tab across merged and protected cells and row boundaries."
events:
  -
    type: "status"
    at: "2026-12-30T02:00:37.163Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Audit Writer Tab and Shift Tab across merged and protected cells and row boundaries."
doc_version: 3
doc_updated_at: "2026-12-30T02:00:37.163Z"
doc_updated_by: "CODER"
description: "Compare connected Writer Tab and Shift Tab across merged cells and row boundaries to upstream. Fix verified traversal or insertion errors without adding commands."
sections:
  Summary: |-
    Audit Writer Tab travel and row insertion around merged table cells

    Compare connected Writer Tab and Shift Tab across merged cells and row boundaries to upstream. Fix verified traversal or insertion errors without adding commands.
  Scope: |-
    - In scope: Compare connected Writer Tab and Shift Tab across merged cells and row boundaries to upstream. Fix verified traversal or insertion errors without adding commands.
    - Out of scope: unrelated refactors not required for "Audit Writer Tab travel and row insertion around merged table cells".
  Plan: "Trace Writer edit-window Tab through shell, cell traversal and row append. Exercise merged and protected boundary cases, fix confirmed mismatches and guard ordinary traversal and history."
  Verify Steps: "Compare pinned Writer table and cursor sources. Run targeted Writer table tests and Chrome navigation scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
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

Audit Writer Tab travel and row insertion around merged table cells

Compare connected Writer Tab and Shift Tab across merged cells and row boundaries to upstream. Fix verified traversal or insertion errors without adding commands.

## Scope

- In scope: Compare connected Writer Tab and Shift Tab across merged cells and row boundaries to upstream. Fix verified traversal or insertion errors without adding commands.
- Out of scope: unrelated refactors not required for "Audit Writer Tab travel and row insertion around merged table cells".

## Plan

Trace Writer edit-window Tab through shell, cell traversal and row append. Exercise merged and protected boundary cases, fix confirmed mismatches and guard ordinary traversal and history.

## Verify Steps

Compare pinned Writer table and cursor sources. Run targeted Writer table tests and Chrome navigation scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings

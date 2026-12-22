---
id: "202612220847-HGHF8C"
title: "Preserve physical Writer table headline during arrow travel"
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
  updated_at: "2026-12-22T08:47:58.753Z"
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
    body: "Start: compare Writer keyboard selection across repeated table cells with upstream."
events:
  -
    type: "status"
    at: "2026-12-22T08:47:59.115Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: compare Writer keyboard selection across repeated table cells with upstream."
doc_version: 3
doc_updated_at: "2026-12-22T08:47:59.115Z"
doc_updated_by: "CODER"
description: "Compare existing Writer keyboard navigation and selection across repeated table cells with upstream and repair page jumps."
sections:
  Summary: |-
    Preserve physical Writer table headline during arrow travel

    Compare existing Writer keyboard navigation and selection across repeated table cells with upstream and repair page jumps.
  Scope: |-
    - In scope: Compare existing Writer keyboard navigation and selection across repeated table cells with upstream and repair page jumps.
    - Out of scope: unrelated refactors not required for "Preserve physical Writer table headline during arrow travel".
  Plan: "Compare arrow traversal of repeated Writer table headings with upstream, reproduce mismatches, correct connected geometry and selection paths and exercise focused tests. Preserve existing commands, dialog and file behavior."
  Verify Steps: "Trace upstream cursor frame selection. Run targeted Writer keyboard tests and Chrome checks, lint, types and whitespace."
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

Preserve physical Writer table headline during arrow travel

Compare existing Writer keyboard navigation and selection across repeated table cells with upstream and repair page jumps.

## Scope

- In scope: Compare existing Writer keyboard navigation and selection across repeated table cells with upstream and repair page jumps.
- Out of scope: unrelated refactors not required for "Preserve physical Writer table headline during arrow travel".

## Plan

Compare arrow traversal of repeated Writer table headings with upstream, reproduce mismatches, correct connected geometry and selection paths and exercise focused tests. Preserve existing commands, dialog and file behavior.

## Verify Steps

Trace upstream cursor frame selection. Run targeted Writer keyboard tests and Chrome checks, lint, types and whitespace.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings

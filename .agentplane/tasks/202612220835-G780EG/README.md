---
id: "202612220835-G780EG"
title: "Audit Writer table Tab travel through merged cells"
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
  updated_at: "2026-12-22T08:35:31.078Z"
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
    body: "Start: compare Writer merged-cell movement and selection against upstream."
events:
  -
    type: "status"
    at: "2026-12-22T08:35:31.436Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: compare Writer merged-cell movement and selection against upstream."
doc_version: 3
doc_updated_at: "2026-12-22T08:35:31.436Z"
doc_updated_by: "CODER"
description: "Compare existing forward and backward table traversal with upstream for merges, row boundaries and selection."
sections:
  Summary: |-
    Audit Writer table Tab travel through merged cells

    Compare existing forward and backward table traversal with upstream for merges, row boundaries and selection.
  Scope: |-
    - In scope: Compare existing forward and backward table traversal with upstream for merges, row boundaries and selection.
    - Out of scope: unrelated refactors not required for "Audit Writer table Tab travel through merged cells".
  Plan: "Check Writer table Tab and Shift+Tab against upstream across merged cells and table boundaries. Reproduce and correct differences in existing movement and selection. Preserve dialog and file workflows."
  Verify Steps: "Trace native Writer table key routes. Run targeted Writer table cursor and Chrome checks, types, scoped lint and whitespace."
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

Audit Writer table Tab travel through merged cells

Compare existing forward and backward table traversal with upstream for merges, row boundaries and selection.

## Scope

- In scope: Compare existing forward and backward table traversal with upstream for merges, row boundaries and selection.
- Out of scope: unrelated refactors not required for "Audit Writer table Tab travel through merged cells".

## Plan

Check Writer table Tab and Shift+Tab against upstream across merged cells and table boundaries. Reproduce and correct differences in existing movement and selection. Preserve dialog and file workflows.

## Verify Steps

Trace native Writer table key routes. Run targeted Writer table cursor and Chrome checks, types, scoped lint and whitespace.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings

---
id: "202612291138-MXMAY2"
title: "Join adjacent Writer table selection outlines"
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
  updated_at: "2026-12-29T11:39:12.983Z"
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
    body: "Start: Reproduce and correct Writer table selection outlines at common edges."
events:
  -
    type: "status"
    at: "2026-12-29T11:39:13.441Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Reproduce and correct Writer table selection outlines at common edges."
doc_version: 3
doc_updated_at: "2026-12-29T11:39:13.441Z"
doc_updated_by: "CODER"
description: "Match the upstream outer outline for existing selected Writer table cells, including merged edges and independent table fragments. Keep authored borders, print and pointer behavior intact."
sections:
  Summary: |-
    Join adjacent Writer table selection outlines

    Match the upstream outer outline for existing selected Writer table cells, including merged edges and independent table fragments. Keep authored borders, print and pointer behavior intact.
  Scope: |-
    - In scope: Match the upstream outer outline for existing selected Writer table cells, including merged edges and independent table fragments. Keep authored borders, print and pointer behavior intact.
    - Out of scope: unrelated refactors not required for "Join adjacent Writer table selection outlines".
  Plan: "Compare Writer table selection outlines to pinned Writer, reproduce discrepancies in targeted tests, fix existing selection borders, run targeted checks and close."
  Verify Steps: |-
    1. Compare selection outlines with pinned Writer and drawing-layer source.
    2. Run targeted Writer selection tests including browser checks of shared edges and merged cells.
    3. Check changed code with ESLint, Prettier and git diff --check.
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

Join adjacent Writer table selection outlines

Match the upstream outer outline for existing selected Writer table cells, including merged edges and independent table fragments. Keep authored borders, print and pointer behavior intact.

## Scope

- In scope: Match the upstream outer outline for existing selected Writer table cells, including merged edges and independent table fragments. Keep authored borders, print and pointer behavior intact.
- Out of scope: unrelated refactors not required for "Join adjacent Writer table selection outlines".

## Plan

Compare Writer table selection outlines to pinned Writer, reproduce discrepancies in targeted tests, fix existing selection borders, run targeted checks and close.

## Verify Steps

1. Compare selection outlines with pinned Writer and drawing-layer source.
2. Run targeted Writer selection tests including browser checks of shared edges and merged cells.
3. Check changed code with ESLint, Prettier and git diff --check.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings

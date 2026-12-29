---
id: "202612291145-XWJBDH"
title: "Align Writer table selection geometry at different zoom levels"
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
  updated_at: "2026-12-29T11:46:15.068Z"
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
    body: "Start: Reproduce and correct Writer selection geometry at different zoom levels."
events:
  -
    type: "status"
    at: "2026-12-29T11:46:16.330Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Reproduce and correct Writer selection geometry at different zoom levels."
doc_version: 3
doc_updated_at: "2026-12-29T11:46:16.330Z"
doc_updated_by: "CODER"
description: "Verify existing Writer table selection placement and stroke thickness during zoom changes and scrolling. Correct mismatches against pinned Writer overlay behavior and check rendered bounds in Chrome."
sections:
  Summary: |-
    Align Writer table selection geometry at different zoom levels

    Verify existing Writer table selection placement and stroke thickness during zoom changes and scrolling. Correct mismatches against pinned Writer overlay behavior and check rendered bounds in Chrome.
  Scope: |-
    - In scope: Verify existing Writer table selection placement and stroke thickness during zoom changes and scrolling. Correct mismatches against pinned Writer overlay behavior and check rendered bounds in Chrome.
    - Out of scope: unrelated refactors not required for "Align Writer table selection geometry at different zoom levels".
  Plan: "Compare Writer selection zoom behavior to pinned Writer, reproduce discrepancies in targeted tests, fix existing table outline geometry, run targeted checks and close."
  Verify Steps: |-
    1. Compare table selection scale with pinned Writer and drawing-layer source.
    2. Run targeted Writer selection tests including a browser zoom regression.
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

Align Writer table selection geometry at different zoom levels

Verify existing Writer table selection placement and stroke thickness during zoom changes and scrolling. Correct mismatches against pinned Writer overlay behavior and check rendered bounds in Chrome.

## Scope

- In scope: Verify existing Writer table selection placement and stroke thickness during zoom changes and scrolling. Correct mismatches against pinned Writer overlay behavior and check rendered bounds in Chrome.
- Out of scope: unrelated refactors not required for "Align Writer table selection geometry at different zoom levels".

## Plan

Compare Writer selection zoom behavior to pinned Writer, reproduce discrepancies in targeted tests, fix existing table outline geometry, run targeted checks and close.

## Verify Steps

1. Compare table selection scale with pinned Writer and drawing-layer source.
2. Run targeted Writer selection tests including a browser zoom regression.
3. Check changed code with ESLint, Prettier and git diff --check.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings

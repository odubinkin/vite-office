---
id: "202612291803-YB43RG"
title: "Audit Writer travel from repeated headlines into table rows"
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
  updated_at: "2026-12-29T18:03:40.527Z"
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
    body: "Start: Reproduce and correct navigation in existing Writer repeated table headings."
events:
  -
    type: "status"
    at: "2026-12-29T18:03:40.891Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Reproduce and correct navigation in existing Writer repeated table headings."
doc_version: 3
doc_updated_at: "2026-12-29T18:03:40.891Z"
doc_updated_by: "CODER"
description: "Compare existing Writer arrow and Tab handling near repeated headings with pinned Writer and correct physical cursor and viewport discrepancies after table reflow."
sections:
  Summary: |-
    Audit Writer travel from repeated headlines into table rows

    Compare existing Writer arrow and Tab handling near repeated headings with pinned Writer and correct physical cursor and viewport discrepancies after table reflow.
  Scope: |-
    - In scope: Compare existing Writer arrow and Tab handling near repeated headings with pinned Writer and correct physical cursor and viewport discrepancies after table reflow.
    - Out of scope: unrelated refactors not required for "Audit Writer travel from repeated headlines into table rows".
  Plan: "Compare headline travel to pinned Writer, reproduce discrepancies in targeted tests, fix existing physical cursor travel, run targeted checks and close."
  Verify Steps: |-
    1. Compare repeated row navigation with pinned Writer cursor and layout source.
    2. Run targeted Writer tests including Chrome repeated headline travel checks.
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

Audit Writer travel from repeated headlines into table rows

Compare existing Writer arrow and Tab handling near repeated headings with pinned Writer and correct physical cursor and viewport discrepancies after table reflow.

## Scope

- In scope: Compare existing Writer arrow and Tab handling near repeated headings with pinned Writer and correct physical cursor and viewport discrepancies after table reflow.
- Out of scope: unrelated refactors not required for "Audit Writer travel from repeated headlines into table rows".

## Plan

Compare headline travel to pinned Writer, reproduce discrepancies in targeted tests, fix existing physical cursor travel, run targeted checks and close.

## Verify Steps

1. Compare repeated row navigation with pinned Writer cursor and layout source.
2. Run targeted Writer tests including Chrome repeated headline travel checks.
3. Check changed code with ESLint, Prettier and git diff --check.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings

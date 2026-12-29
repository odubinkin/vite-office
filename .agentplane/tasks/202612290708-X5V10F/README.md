---
id: "202612290708-X5V10F"
title: "Audit Writer table cursor travel across page fragments"
status: "DOING"
priority: "med"
owner: "CODER"
revision: 8
origin:
  system: "manual"
depends_on: []
tags:
  - "code"
verify: []
plan_approval:
  state: "approved"
  updated_at: "2026-12-29T07:09:13.707Z"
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
    body: "Start: Verify and repair Writer cursor coordinates across split table rows."
events:
  -
    type: "status"
    at: "2026-12-29T07:09:14.072Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Verify and repair Writer cursor coordinates across split table rows."
doc_version: 3
doc_updated_at: "2026-12-29T07:09:14.072Z"
doc_updated_by: "CODER"
description: "Check logical and physical keyboard movement within existing Writer tables split across pages. Repair demonstrated discrepancies and verify with focused tests."
sections:
  Summary: "Check Writer cursor movement across split tables."
  Scope: "Writer keyboard geometry, paragraph frame projection and focused tests for existing controls."
  Plan: "Trace the inline reference for cursor travel, reproduce drift with existing pagination and table controls in a table, align with native coordinates and verify."
  Verify Steps: "Compare pinned SwCursor and frame geometry, run targeted Writer unit and browser tests, scoped lint and git diff --check."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    <!-- END VERIFICATION RESULTS -->
  Rollback Plan: "Revert the scoped implementation commit and repeat targeted checks."
  Findings: ""
id_source: "generated"
---
## Summary

Check Writer cursor movement across split tables.

## Scope

Writer keyboard geometry, paragraph frame projection and focused tests for existing controls.

## Plan

Trace the inline reference for cursor travel, reproduce drift with existing pagination and table controls in a table, align with native coordinates and verify.

## Verify Steps

Compare pinned SwCursor and frame geometry, run targeted Writer unit and browser tests, scoped lint and git diff --check.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

Revert the scoped implementation commit and repeat targeted checks.

## Findings

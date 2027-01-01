---
id: "202701011442-WAG205"
title: "Audit Writer caret travel at inline field boundaries in table cells"
status: "DOING"
priority: "med"
owner: "CODER"
revision: 6
origin:
  system: "manual"
depends_on: []
tags:
  - "code"
verify: []
plan_approval:
  state: "approved"
  updated_at: "2027-01-01T14:43:10.175Z"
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
    body: "Start: Compare model markers with painted field caret coordinates, reproduce field travel errors in mounted Writer, fix and verify both scrolled and visible positions."
events:
  -
    type: "status"
    at: "2027-01-01T14:43:10.597Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Compare model markers with painted field caret coordinates, reproduce field travel errors in mounted Writer, fix and verify both scrolled and visible positions."
doc_version: 3
doc_updated_at: "2027-01-01T14:43:10.597Z"
doc_updated_by: "CODER"
description: "Check existing vertical cursor behavior around rendered fields in Writer tables inside and outside the viewport against pinned upstream, fixing demonstrated differences."
sections:
  Summary: |-
    Audit Writer caret travel at inline field boundaries in table cells

    Check existing vertical cursor behavior around rendered fields in Writer tables inside and outside the viewport against pinned upstream, fixing demonstrated differences.
  Scope: "Existing Writer insertion positions and vertical motion near inline fields in table paragraphs. No new UI, file or dialog changes."
  Plan: "Compare model markers with painted field caret coordinates, reproduce field travel errors in mounted Writer, fix and verify both scrolled and visible positions."
  Verify Steps: "Inspect native field and cursor sources. Run scoped Chrome table and Writer unit tests, TypeScript, lint, format, build and diff checks."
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

Audit Writer caret travel at inline field boundaries in table cells

Check existing vertical cursor behavior around rendered fields in Writer tables inside and outside the viewport against pinned upstream, fixing demonstrated differences.

## Scope

Existing Writer insertion positions and vertical motion near inline fields in table paragraphs. No new UI, file or dialog changes.

## Plan

Compare model markers with painted field caret coordinates, reproduce field travel errors in mounted Writer, fix and verify both scrolled and visible positions.

## Verify Steps

Inspect native field and cursor sources. Run scoped Chrome table and Writer unit tests, TypeScript, lint, format, build and diff checks.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings

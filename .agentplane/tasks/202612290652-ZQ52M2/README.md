---
id: "202612290652-ZQ52M2"
title: "Audit Writer table arrow travel and selection boundaries"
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
  updated_at: "2026-12-29T06:53:11.970Z"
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
    body: "Start: Compare Writer table cursor movement and selection boundaries with the pinned source."
events:
  -
    type: "status"
    at: "2026-12-29T06:53:12.363Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Compare Writer table cursor movement and selection boundaries with the pinned source."
doc_version: 3
doc_updated_at: "2026-12-29T06:53:12.363Z"
doc_updated_by: "CODER"
description: "Compare connected Writer table keyboard travel with pinned Writer cursor code and repair reproducible mismatches with focused coverage."
sections:
  Summary: "Check existing Writer arrow behavior at table and selection boundaries."
  Scope: "Writer keyboard travel, caret projection and related targeted tests only."
  Plan: "Inspect arrow paths at cell boundaries, reproduce discrepancies against native cursor rules, correct the affected travel and verify it in focused tests."
  Verify Steps: "Inspect pinned Writer cursor behavior, run targeted Writer unit and browser tests, scoped lint and git diff --check."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    <!-- END VERIFICATION RESULTS -->
  Rollback Plan: "Revert the scoped implementation commit and repeat the targeted checks."
  Findings: ""
id_source: "generated"
---
## Summary

Check existing Writer arrow behavior at table and selection boundaries.

## Scope

Writer keyboard travel, caret projection and related targeted tests only.

## Plan

Inspect arrow paths at cell boundaries, reproduce discrepancies against native cursor rules, correct the affected travel and verify it in focused tests.

## Verify Steps

Inspect pinned Writer cursor behavior, run targeted Writer unit and browser tests, scoped lint and git diff --check.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

Revert the scoped implementation commit and repeat the targeted checks.

## Findings

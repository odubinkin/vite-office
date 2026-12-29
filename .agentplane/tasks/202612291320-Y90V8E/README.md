---
id: "202612291320-Y90V8E"
title: "Audit remaining office dialog surfaces and compact layouts"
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
  updated_at: "2026-12-29T13:20:16.622Z"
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
    body: "Start: Reproduce and correct existing office dialog layout issues."
events:
  -
    type: "status"
    at: "2026-12-29T13:20:16.983Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Reproduce and correct existing office dialog layout issues."
doc_version: 3
doc_updated_at: "2026-12-29T13:20:16.983Z"
doc_updated_by: "CODER"
description: "Inspect existing Calc and Writer dialog styling, reproduce clipping or transparency in browser, fix confirmed problems and add targeted coverage."
sections:
  Summary: |-
    Audit remaining office dialog surfaces and compact layouts

    Inspect existing Calc and Writer dialog styling, reproduce clipping or transparency in browser, fix confirmed problems and add targeted coverage.
  Scope: |-
    - In scope: Inspect existing Calc and Writer dialog styling, reproduce clipping or transparency in browser, fix confirmed problems and add targeted coverage.
    - Out of scope: unrelated refactors not required for "Audit remaining office dialog surfaces and compact layouts".
  Plan: "Compare Calc and Writer dialog layouts to shared app styles, reproduce discrepancies in targeted tests, fix existing dialog surfaces and compact layout, run targeted checks and close."
  Verify Steps: |-
    1. Compare existing dialog surfaces and layout rules with shared office styles.
    2. Run targeted browser tests including compact dialog geometry.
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

Audit remaining office dialog surfaces and compact layouts

Inspect existing Calc and Writer dialog styling, reproduce clipping or transparency in browser, fix confirmed problems and add targeted coverage.

## Scope

- In scope: Inspect existing Calc and Writer dialog styling, reproduce clipping or transparency in browser, fix confirmed problems and add targeted coverage.
- Out of scope: unrelated refactors not required for "Audit remaining office dialog surfaces and compact layouts".

## Plan

Compare Calc and Writer dialog layouts to shared app styles, reproduce discrepancies in targeted tests, fix existing dialog surfaces and compact layout, run targeted checks and close.

## Verify Steps

1. Compare existing dialog surfaces and layout rules with shared office styles.
2. Run targeted browser tests including compact dialog geometry.
3. Check changed code with ESLint, Prettier and git diff --check.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings

---
id: "202612290622-Q1T99M"
title: "Keep the Calc grid usable on short screens"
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
  updated_at: "2026-12-29T06:22:30.973Z"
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
    body: "Start: correct the short-screen Calc worksheet in the connected UI audit."
events:
  -
    type: "status"
    at: "2026-12-29T06:22:31.333Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: correct the short-screen Calc worksheet in the connected UI audit."
doc_version: 3
doc_updated_at: "2026-12-29T06:22:31.333Z"
doc_updated_by: "CODER"
description: "Resolve the 640x360 hidden first row found while checking dialog layout. Preserve normal worksheet, dock and dialog behavior with targeted browser coverage."
sections:
  Summary: |-
    Keep the Calc grid usable on short screens

    Resolve the 640x360 hidden first row found while checking dialog layout. Preserve normal worksheet, dock and dialog behavior with targeted browser coverage.
  Scope: |-
    - In scope: Resolve the 640x360 hidden first row found while checking dialog layout. Preserve normal worksheet, dock and dialog behavior with targeted browser coverage.
    - Out of scope: unrelated refactors not required for "Keep the Calc grid usable on short screens".
  Plan: "Inspect the short-screen worksheet layout, keep first cells actionable without hiding commands, and check click and edit with targeted browser tests."
  Verify Steps: "Targeted Chromium checks for Calc grid interaction, dialog and sidebar layouts, production build, scoped lint and git diff --check."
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

Keep the Calc grid usable on short screens

Resolve the 640x360 hidden first row found while checking dialog layout. Preserve normal worksheet, dock and dialog behavior with targeted browser coverage.

## Scope

- In scope: Resolve the 640x360 hidden first row found while checking dialog layout. Preserve normal worksheet, dock and dialog behavior with targeted browser coverage.
- Out of scope: unrelated refactors not required for "Keep the Calc grid usable on short screens".

## Plan

Inspect the short-screen worksheet layout, keep first cells actionable without hiding commands, and check click and edit with targeted browser tests.

## Verify Steps

Targeted Chromium checks for Calc grid interaction, dialog and sidebar layouts, production build, scoped lint and git diff --check.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings

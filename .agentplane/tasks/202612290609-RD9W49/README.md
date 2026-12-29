---
id: "202612290609-RD9W49"
title: "Unify opaque dialog surfaces across Calc and Writer"
status: "DOING"
priority: "high"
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
  updated_at: "2026-12-29T06:10:10.727Z"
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
    body: "Start: repair existing dialog rendering and check consistent responsive presentation as requested."
events:
  -
    type: "status"
    at: "2026-12-29T06:10:11.103Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: repair existing dialog rendering and check consistent responsive presentation as requested."
doc_version: 3
doc_updated_at: "2026-12-29T06:10:11.103Z"
doc_updated_by: "CODER"
description: "Repair transparent or malformed dialogs including Delete Contents and Delete Sheet. Audit existing dialog styles and verify layout in Chromium without changing workflows."
sections:
  Summary: |-
    Unify opaque dialog surfaces across Calc and Writer

    Repair transparent or malformed dialogs including Delete Contents and Delete Sheet. Audit existing dialog styles and verify layout in Chromium without changing workflows.
  Scope: |-
    - In scope: Repair transparent or malformed dialogs including Delete Contents and Delete Sheet. Audit existing dialog styles and verify layout in Chromium without changing workflows.
    - Out of scope: unrelated refactors not required for "Unify opaque dialog surfaces across Calc and Writer".
  Plan: "Audit existing modal markup and CSS, fix shared and exceptional dialog surfaces, preserve commands, verify with targeted tests and screenshots."
  Verify Steps: "Run targeted Chromium tests for both Calc examples and representative shared dialogs at desktop and small sizes. Check computed background and geometry, lint edited sources, build and check whitespace."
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

Unify opaque dialog surfaces across Calc and Writer

Repair transparent or malformed dialogs including Delete Contents and Delete Sheet. Audit existing dialog styles and verify layout in Chromium without changing workflows.

## Scope

- In scope: Repair transparent or malformed dialogs including Delete Contents and Delete Sheet. Audit existing dialog styles and verify layout in Chromium without changing workflows.
- Out of scope: unrelated refactors not required for "Unify opaque dialog surfaces across Calc and Writer".

## Plan

Audit existing modal markup and CSS, fix shared and exceptional dialog surfaces, preserve commands, verify with targeted tests and screenshots.

## Verify Steps

Run targeted Chromium tests for both Calc examples and representative shared dialogs at desktop and small sizes. Check computed background and geometry, lint edited sources, build and check whitespace.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings

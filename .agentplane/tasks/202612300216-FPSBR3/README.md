---
id: "202612300216-FPSBR3"
title: "Audit remaining Office dialog surfaces and action layouts"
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
  updated_at: "2026-12-30T02:16:48.273Z"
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
    body: "Start: Inspect existing dialog surfaces and actions in Calc and Writer."
events:
  -
    type: "status"
    at: "2026-12-30T02:16:48.634Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Inspect existing dialog surfaces and actions in Calc and Writer."
doc_version: 3
doc_updated_at: "2026-12-30T02:16:48.634Z"
doc_updated_by: "CODER"
description: "Recheck connected Calc and Writer dialog backgrounds and controls against shared application styles, correct confirmed layout regressions and guard them in Chrome. Exclude open and save."
sections:
  Summary: |-
    Audit remaining Office dialog surfaces and action layouts

    Recheck connected Calc and Writer dialog backgrounds and controls against shared application styles, correct confirmed layout regressions and guard them in Chrome. Exclude open and save.
  Scope: |-
    - In scope: Recheck connected Calc and Writer dialog backgrounds and controls against shared application styles, correct confirmed layout regressions and guard them in Chrome. Exclude open and save.
    - Out of scope: unrelated refactors not required for "Audit remaining Office dialog surfaces and action layouts".
  Plan: "Trace shared dialog styling and response layout, reproduce defects at different viewport sizes and correct confirmed issues without expanding UI."
  Verify Steps: "Run targeted Calc and Writer Chrome layout scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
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

Audit remaining Office dialog surfaces and action layouts

Recheck connected Calc and Writer dialog backgrounds and controls against shared application styles, correct confirmed layout regressions and guard them in Chrome. Exclude open and save.

## Scope

- In scope: Recheck connected Calc and Writer dialog backgrounds and controls against shared application styles, correct confirmed layout regressions and guard them in Chrome. Exclude open and save.
- Out of scope: unrelated refactors not required for "Audit remaining Office dialog surfaces and action layouts".

## Plan

Trace shared dialog styling and response layout, reproduce defects at different viewport sizes and correct confirmed issues without expanding UI.

## Verify Steps

Run targeted Calc and Writer Chrome layout scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings

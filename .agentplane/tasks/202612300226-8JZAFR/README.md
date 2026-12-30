---
id: "202612300226-8JZAFR"
title: "Reveal selected dialog tabs on pointer activation and resize"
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
  updated_at: "2026-12-30T02:27:08.934Z"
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
    body: "Start: Inspect active formatting tabs during resize and pointer input in Calc and Writer."
events:
  -
    type: "status"
    at: "2026-12-30T02:27:09.294Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Inspect active formatting tabs during resize and pointer input in Calc and Writer."
doc_version: 3
doc_updated_at: "2026-12-30T02:27:09.294Z"
doc_updated_by: "CODER"
description: "Check visibility of existing Writer and Calc dialog tabs after mouse selection and viewport changes and correct clipping without moving focus out of fields."
sections:
  Summary: |-
    Reveal selected dialog tabs on pointer activation and resize

    Check visibility of existing Writer and Calc dialog tabs after mouse selection and viewport changes and correct clipping without moving focus out of fields.
  Scope: |-
    - In scope: Check visibility of existing Writer and Calc dialog tabs after mouse selection and viewport changes and correct clipping without moving focus out of fields.
    - Out of scope: unrelated refactors not required for "Reveal selected dialog tabs on pointer activation and resize".
  Plan: "Trace dialog tab selection on pointer activation and resize, reproduce defects at different viewport sizes and correct confirmed issues without expanding UI."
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

Reveal selected dialog tabs on pointer activation and resize

Check visibility of existing Writer and Calc dialog tabs after mouse selection and viewport changes and correct clipping without moving focus out of fields.

## Scope

- In scope: Check visibility of existing Writer and Calc dialog tabs after mouse selection and viewport changes and correct clipping without moving focus out of fields.
- Out of scope: unrelated refactors not required for "Reveal selected dialog tabs on pointer activation and resize".

## Plan

Trace dialog tab selection on pointer activation and resize, reproduce defects at different viewport sizes and correct confirmed issues without expanding UI.

## Verify Steps

Run targeted Calc and Writer Chrome layout scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings

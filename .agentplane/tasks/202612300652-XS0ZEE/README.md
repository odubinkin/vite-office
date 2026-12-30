---
id: "202612300652-XS0ZEE"
title: "Audit connected modal surfaces and repair remaining dialog layout and control drift"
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
  updated_at: "2026-12-30T06:53:49.382Z"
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
    body: "Start: Inspect modal panel styles and reproduce Writer Go to Page interaction gaps."
events:
  -
    type: "status"
    at: "2026-12-30T06:53:49.748Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Inspect modal panel styles and reproduce Writer Go to Page interaction gaps."
doc_version: 3
doc_updated_at: "2026-12-30T06:53:49.748Z"
doc_updated_by: "CODER"
description: "Inspect Writer and Calc dialog containers for inconsistent styling and compare affected controls with the pinned reference. Fix existing interactions only."
sections:
  Summary: |-
    Audit connected modal surfaces and repair remaining dialog layout and control drift

    Inspect Writer and Calc dialog containers for inconsistent styling and compare affected controls with the pinned reference. Fix existing interactions only.
  Scope: |-
    - In scope: Inspect Writer and Calc dialog containers for inconsistent styling and compare affected controls with the pinned reference. Fix existing interactions only.
    - Out of scope: unrelated refactors not required for "Audit connected modal surfaces and repair remaining dialog layout and control drift".
  Plan: "Inspect modal panel styles across Writer and Calc, then align the Writer Go to Page dialog with the shared responses, page boundaries, focus and compact layout using pinned VCL references. Cover real page travel."
  Verify Steps: "Compare pinned Writer sources. Run targeted Writer Go to Page tests and Chrome traversal scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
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

Audit connected modal surfaces and repair remaining dialog layout and control drift

Inspect Writer and Calc dialog containers for inconsistent styling and compare affected controls with the pinned reference. Fix existing interactions only.

## Scope

- In scope: Inspect Writer and Calc dialog containers for inconsistent styling and compare affected controls with the pinned reference. Fix existing interactions only.
- Out of scope: unrelated refactors not required for "Audit connected modal surfaces and repair remaining dialog layout and control drift".

## Plan

Inspect modal panel styles across Writer and Calc, then align the Writer Go to Page dialog with the shared responses, page boundaries, focus and compact layout using pinned VCL references. Cover real page travel.

## Verify Steps

Compare pinned Writer sources. Run targeted Writer Go to Page tests and Chrome traversal scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings

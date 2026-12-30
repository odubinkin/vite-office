---
id: "202612300837-70NJN9"
title: "Keep keyboard focus and response handling inside Writer Hyperlink"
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
  updated_at: "2026-12-30T08:37:59.072Z"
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
    body: "Start: Compare Writer hyperlink controls with the pinned Internet page and VCL key handlers."
events:
  -
    type: "status"
    at: "2026-12-30T08:37:59.442Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Compare Writer hyperlink controls with the pinned Internet page and VCL key handlers."
doc_version: 3
doc_updated_at: "2026-12-30T08:37:59.442Z"
doc_updated_by: "CODER"
description: "Align existing Writer hyperlink fields, keyboard access, cancellation and response buttons with VCL while preserving document selection and dialog scope."
sections:
  Summary: |-
    Keep keyboard focus and response handling inside Writer Hyperlink

    Align existing Writer hyperlink fields, keyboard access, cancellation and response buttons with VCL while preserving document selection and dialog scope.
  Scope: |-
    - In scope: Align existing Writer hyperlink fields, keyboard access, cancellation and response buttons with VCL while preserving document selection and dialog scope.
    - Out of scope: unrelated refactors not required for "Keep keyboard focus and response handling inside Writer Hyperlink".
  Plan: "Verify Writer hyperlink focus travel, restore shared keyboard handling and existing resource access keys, and test compact layout, document focus and link application without adding fields or changing persistence."
  Verify Steps: "Compare VCL dialog handling and Internet page resource keys. Exercise modal travel, disarming, selection replacement and cancellation in targeted Chrome and Writer tests. Run Vite build, scoped TypeScript, lint, formatting and diff checks."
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

Keep keyboard focus and response handling inside Writer Hyperlink

Align existing Writer hyperlink fields, keyboard access, cancellation and response buttons with VCL while preserving document selection and dialog scope.

## Scope

- In scope: Align existing Writer hyperlink fields, keyboard access, cancellation and response buttons with VCL while preserving document selection and dialog scope.
- Out of scope: unrelated refactors not required for "Keep keyboard focus and response handling inside Writer Hyperlink".

## Plan

Verify Writer hyperlink focus travel, restore shared keyboard handling and existing resource access keys, and test compact layout, document focus and link application without adding fields or changing persistence.

## Verify Steps

Compare VCL dialog handling and Internet page resource keys. Exercise modal travel, disarming, selection replacement and cancellation in targeted Chrome and Writer tests. Run Vite build, scoped TypeScript, lint, formatting and diff checks.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings

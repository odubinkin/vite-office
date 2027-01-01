---
id: "202701011054-MN0YJ6"
title: "Restore Calc Navigator local range name precedence"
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
  updated_at: "2027-01-01T10:54:41.948Z"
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
    body: "Start: Reproduce same-name scope collision through Navigator and Name Box, align existing Navigator dispatch with native SID_CURRENTCELL, verify local-first behavior and adjacent flows and commit."
events:
  -
    type: "status"
    at: "2027-01-01T10:54:42.310Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Reproduce same-name scope collision through Navigator and Name Box, align existing Navigator dispatch with native SID_CURRENTCELL, verify local-first behavior and adjacent flows and commit."
doc_version: 3
doc_updated_at: "2027-01-01T10:54:42.310Z"
doc_updated_by: "CODER"
description: "Use the existing SID_CURRENTCELL navigation semantics for Navigator entries, including local-first resolution, while preserving Name Box forced global resolution and link selection behavior."
sections:
  Summary: |-
    Restore Calc Navigator local range name precedence

    Use the existing SID_CURRENTCELL navigation semantics for Navigator entries, including local-first resolution, while preserving Name Box forced global resolution and link selection behavior.
  Scope: |-
    - In scope: Use the existing SID_CURRENTCELL navigation semantics for Navigator entries, including local-first resolution, while preserving Name Box forced global resolution and link selection behavior.
    - Out of scope: unrelated refactors not required for "Restore Calc Navigator local range name precedence".
  Plan: "Reproduce same-name scope collision through Navigator and Name Box, align existing Navigator dispatch with native SID_CURRENTCELL, verify local-first behavior and adjacent flows and commit."
  Verify Steps: "Run targeted Chrome Navigator and internal link tests plus Calc named range, links and controller tests, Vite build, scoped TypeScript, ESLint, Prettier and diff checks."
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

Restore Calc Navigator local range name precedence

Use the existing SID_CURRENTCELL navigation semantics for Navigator entries, including local-first resolution, while preserving Name Box forced global resolution and link selection behavior.

## Scope

- In scope: Use the existing SID_CURRENTCELL navigation semantics for Navigator entries, including local-first resolution, while preserving Name Box forced global resolution and link selection behavior.
- Out of scope: unrelated refactors not required for "Restore Calc Navigator local range name precedence".

## Plan

Reproduce same-name scope collision through Navigator and Name Box, align existing Navigator dispatch with native SID_CURRENTCELL, verify local-first behavior and adjacent flows and commit.

## Verify Steps

Run targeted Chrome Navigator and internal link tests plus Calc named range, links and controller tests, Vite build, scoped TypeScript, ESLint, Prettier and diff checks.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings

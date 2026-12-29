---
id: "202612291649-BFK2J0"
title: "Align Writer break commands at protected table positions"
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
  updated_at: "2026-12-29T16:50:03.931Z"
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
    body: "Start: Audit existing Writer break command surfaces, protected selections and keyboard navigation."
events:
  -
    type: "status"
    at: "2026-12-29T16:50:04.292Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Audit existing Writer break command surfaces, protected selections and keyboard navigation."
doc_version: 3
doc_updated_at: "2026-12-29T16:50:04.292Z"
doc_updated_by: "CODER"
description: "Audit connected break command enablement and keyboard handling in protected and editable Writer table text against pinned sources. Verify with targeted tests."
sections:
  Summary: |-
    Align Writer break commands at protected table positions

    Audit connected break command enablement and keyboard handling in protected and editable Writer table text against pinned sources. Verify with targeted tests.
  Scope: |-
    - In scope: Audit connected break command enablement and keyboard handling in protected and editable Writer table text against pinned sources. Verify with targeted tests.
    - Out of scope: unrelated refactors not required for "Align Writer break commands at protected table positions".
  Plan: "Inspect Writer break command rendering and keyboard handling, reproduce and fix discrepancies in the existing UI, validate in Chrome and close."
  Verify Steps: |-
    1. Compare Writer break command availability with pinned Writer protection flags.
    2. Run targeted browser scenarios for layout and keyboard travel.
    3. Check ESLint, Prettier and git diff --check.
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

Align Writer break commands at protected table positions

Audit connected break command enablement and keyboard handling in protected and editable Writer table text against pinned sources. Verify with targeted tests.

## Scope

- In scope: Audit connected break command enablement and keyboard handling in protected and editable Writer table text against pinned sources. Verify with targeted tests.
- Out of scope: unrelated refactors not required for "Align Writer break commands at protected table positions".

## Plan

Inspect Writer break command rendering and keyboard handling, reproduce and fix discrepancies in the existing UI, validate in Chrome and close.

## Verify Steps

1. Compare Writer break command availability with pinned Writer protection flags.
2. Run targeted browser scenarios for layout and keyboard travel.
3. Check ESLint, Prettier and git diff --check.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings

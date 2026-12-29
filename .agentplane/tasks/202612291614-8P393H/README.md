---
id: "202612291614-8P393H"
title: "Audit custom Writer and Calc dialog surfaces and correct compact layout defects"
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
  updated_at: "2026-12-29T16:14:24.130Z"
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
    body: "Start: Audit existing custom Writer and Calc dialog surfaces, compact layout and keyboard navigation."
events:
  -
    type: "status"
    at: "2026-12-29T16:14:24.488Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Audit existing custom Writer and Calc dialog surfaces, compact layout and keyboard navigation."
doc_version: 3
doc_updated_at: "2026-12-29T16:14:24.488Z"
doc_updated_by: "CODER"
description: "Identify existing dialog surface or control layout gaps, align affected panels with application conventions and verify in a browser."
sections:
  Summary: |-
    Audit custom Writer and Calc dialog surfaces and correct compact layout defects

    Identify existing dialog surface or control layout gaps, align affected panels with application conventions and verify in a browser.
  Scope: |-
    - In scope: Identify existing dialog surface or control layout gaps, align affected panels with application conventions and verify in a browser.
    - Out of scope: unrelated refactors not required for "Audit custom Writer and Calc dialog surfaces and correct compact layout defects".
  Plan: "Inspect custom Writer and Calc dialog rendering and keyboard handling, reproduce and fix discrepancies in the existing UI, validate in Chrome and close."
  Verify Steps: |-
    1. Compare custom dialog surfaces with shared UI and inspect existing commands.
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

Audit custom Writer and Calc dialog surfaces and correct compact layout defects

Identify existing dialog surface or control layout gaps, align affected panels with application conventions and verify in a browser.

## Scope

- In scope: Identify existing dialog surface or control layout gaps, align affected panels with application conventions and verify in a browser.
- Out of scope: unrelated refactors not required for "Audit custom Writer and Calc dialog surfaces and correct compact layout defects".

## Plan

Inspect custom Writer and Calc dialog rendering and keyboard handling, reproduce and fix discrepancies in the existing UI, validate in Chrome and close.

## Verify Steps

1. Compare custom dialog surfaces with shared UI and inspect existing commands.
2. Run targeted browser scenarios for layout and keyboard travel.
3. Check ESLint, Prettier and git diff --check.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings

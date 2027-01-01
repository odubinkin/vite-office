---
id: "202701010954-31BQFQ"
title: "Respect the Writer document height for PageDown"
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
  updated_at: "2027-01-01T09:54:16.561Z"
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
    body: "Start: Reproduce an unwanted PageDown movement when all content fits, compare SwView limits, correct Writer screen travel and verify focused scenarios."
events:
  -
    type: "status"
    at: "2027-01-01T09:54:16.924Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Reproduce an unwanted PageDown movement when all content fits, compare SwView limits, correct Writer screen travel and verify focused scenarios."
doc_version: 3
doc_updated_at: "2027-01-01T09:54:16.924Z"
doc_updated_by: "CODER"
description: "Check screen travel and selection when the entire document is visible and match SwView page movement limits."
sections:
  Summary: |-
    Respect the Writer document height for PageDown

    Check screen travel and selection when the entire document is visible and match SwView page movement limits.
  Scope: |-
    - In scope: Check screen travel and selection when the entire document is visible and match SwView page movement limits.
    - Out of scope: unrelated refactors not required for "Respect the Writer document height for PageDown".
  Plan: "Reproduce an unwanted PageDown movement when all content fits, compare SwView limits, correct Writer screen travel and verify focused scenarios."
  Verify Steps: "Run focused Writer page travel tests including a fully visible document and table selection, scoped TypeScript, lint, format, build and diff checks."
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

Respect the Writer document height for PageDown

Check screen travel and selection when the entire document is visible and match SwView page movement limits.

## Scope

- In scope: Check screen travel and selection when the entire document is visible and match SwView page movement limits.
- Out of scope: unrelated refactors not required for "Respect the Writer document height for PageDown".

## Plan

Reproduce an unwanted PageDown movement when all content fits, compare SwView limits, correct Writer screen travel and verify focused scenarios.

## Verify Steps

Run focused Writer page travel tests including a fully visible document and table selection, scoped TypeScript, lint, format, build and diff checks.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings

---
id: "202612291828-FFNVQP"
title: "Align Writer Navigator selection at table boundaries"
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
  updated_at: "2026-12-29T18:30:04.177Z"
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
    body: "Start: Verify behavior at a leading table and normal paragraph boundaries. Match Writer cursor ownership and prevent invalid browser text selection on existing Navigator commands."
events:
  -
    type: "status"
    at: "2026-12-29T18:30:04.535Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Verify behavior at a leading table and normal paragraph boundaries. Match Writer cursor ownership and prevent invalid browser text selection on existing Navigator commands."
doc_version: 3
doc_updated_at: "2026-12-29T18:30:04.535Z"
doc_updated_by: "CODER"
description: "Compare existing Shift activation of table entries with pinned Writer, verify document and table boundaries and correct confirmed selection mismatches."
sections:
  Summary: |-
    Align Writer Navigator selection at table boundaries

    Compare existing Shift activation of table entries with pinned Writer, verify document and table boundaries and correct confirmed selection mismatches.
  Scope: |-
    - In scope: Compare existing Shift activation of table entries with pinned Writer, verify document and table boundaries and correct confirmed selection mismatches.
    - Out of scope: unrelated refactors not required for "Align Writer Navigator selection at table boundaries".
  Plan: "Verify behavior at a leading table and normal paragraph boundaries. Match Writer cursor ownership and prevent invalid browser text selection on existing Navigator commands."
  Verify Steps: "Compare pinned GotoContent, UpdateCursor and table selection logic. Run targeted Writer model and browser tests including Shift activation, ESLint, Prettier and git diff --check."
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

Align Writer Navigator selection at table boundaries

Compare existing Shift activation of table entries with pinned Writer, verify document and table boundaries and correct confirmed selection mismatches.

## Scope

- In scope: Compare existing Shift activation of table entries with pinned Writer, verify document and table boundaries and correct confirmed selection mismatches.
- Out of scope: unrelated refactors not required for "Align Writer Navigator selection at table boundaries".

## Plan

Verify behavior at a leading table and normal paragraph boundaries. Match Writer cursor ownership and prevent invalid browser text selection on existing Navigator commands.

## Verify Steps

Compare pinned GotoContent, UpdateCursor and table selection logic. Run targeted Writer model and browser tests including Shift activation, ESLint, Prettier and git diff --check.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings

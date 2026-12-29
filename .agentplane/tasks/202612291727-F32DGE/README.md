---
id: "202612291727-F32DGE"
title: "Restore Calc filter reference input keyboard and focus behavior"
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
  updated_at: "2026-12-29T17:27:31.982Z"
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
    body: "Start: Reproduce and correct Calc filter reference picking."
events:
  -
    type: "status"
    at: "2026-12-29T17:27:32.346Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Reproduce and correct Calc filter reference picking."
doc_version: 3
doc_updated_at: "2026-12-29T17:27:32.346Z"
doc_updated_by: "CODER"
description: "Align connected Standard Filter and Advanced Filter range picking with pinned LibreOffice, preserving drafts, selection and keyboard focus."
sections:
  Summary: |-
    Restore Calc filter reference input keyboard and focus behavior

    Align connected Standard Filter and Advanced Filter range picking with pinned LibreOffice, preserving drafts, selection and keyboard focus.
  Scope: |-
    - In scope: Align connected Standard Filter and Advanced Filter range picking with pinned LibreOffice, preserving drafts, selection and keyboard focus.
    - Out of scope: unrelated refactors not required for "Restore Calc filter reference input keyboard and focus behavior".
  Plan: "Compare Calc filter reference behavior to upstream, reproduce incorrect focus or keyboard handling, correct existing controls, test and close."
  Verify Steps: |-
    1. Compare filter range picking with pinned Calc source.
    2. Run targeted Calc unit and browser tests including filter picker focus and keyboard.
    3. Check changed code with ESLint, Prettier and git diff --check.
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

Restore Calc filter reference input keyboard and focus behavior

Align connected Standard Filter and Advanced Filter range picking with pinned LibreOffice, preserving drafts, selection and keyboard focus.

## Scope

- In scope: Align connected Standard Filter and Advanced Filter range picking with pinned LibreOffice, preserving drafts, selection and keyboard focus.
- Out of scope: unrelated refactors not required for "Restore Calc filter reference input keyboard and focus behavior".

## Plan

Compare Calc filter reference behavior to upstream, reproduce incorrect focus or keyboard handling, correct existing controls, test and close.

## Verify Steps

1. Compare filter range picking with pinned Calc source.
2. Run targeted Calc unit and browser tests including filter picker focus and keyboard.
3. Check changed code with ESLint, Prettier and git diff --check.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings

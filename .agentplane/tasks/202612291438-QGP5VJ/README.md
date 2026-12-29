---
id: "202612291438-QGP5VJ"
title: "Align Writer paragraph and table dialog tab behavior"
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
  updated_at: "2026-12-29T14:38:39.865Z"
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
    body: "Start: Trace Writer paragraph and table page focus and shortcuts through existing property dialogs."
events:
  -
    type: "status"
    at: "2026-12-29T14:38:40.227Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Trace Writer paragraph and table page focus and shortcuts through existing property dialogs."
doc_version: 3
doc_updated_at: "2026-12-29T14:38:40.227Z"
doc_updated_by: "CODER"
description: "Verify and repair existing Writer paragraph and table property notebooks, including shortcut routing, retained controls and compact geometry."
sections:
  Summary: |-
    Align Writer paragraph and table dialog tab behavior

    Verify and repair existing Writer paragraph and table property notebooks, including shortcut routing, retained controls and compact geometry.
  Scope: |-
    - In scope: Verify and repair existing Writer paragraph and table property notebooks, including shortcut routing, retained controls and compact geometry.
    - Out of scope: unrelated refactors not required for "Align Writer paragraph and table dialog tab behavior".
  Plan: "Compare Writer paragraph and table property dialogs with pinned VCL. Repair tab handling and page scrolling where required and check retained edits at compact sizes."
  Verify Steps: |-
    1. Inspect upstream keyboard handling and current page ownership.
    2. Run targeted Writer dialog tests and browser scenarios.
    3. Run ESLint, Prettier and git diff --check on touched files.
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

Align Writer paragraph and table dialog tab behavior

Verify and repair existing Writer paragraph and table property notebooks, including shortcut routing, retained controls and compact geometry.

## Scope

- In scope: Verify and repair existing Writer paragraph and table property notebooks, including shortcut routing, retained controls and compact geometry.
- Out of scope: unrelated refactors not required for "Align Writer paragraph and table dialog tab behavior".

## Plan

Compare Writer paragraph and table property dialogs with pinned VCL. Repair tab handling and page scrolling where required and check retained edits at compact sizes.

## Verify Steps

1. Inspect upstream keyboard handling and current page ownership.
2. Run targeted Writer dialog tests and browser scenarios.
3. Run ESLint, Prettier and git diff --check on touched files.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings

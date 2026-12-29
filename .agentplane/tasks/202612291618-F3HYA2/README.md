---
id: "202612291618-F3HYA2"
title: "Keep Writer Navigator controls and keyboard selection accessible"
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
  updated_at: "2026-12-29T16:18:19.175Z"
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
    body: "Start: Audit existing Writer Navigator surfaces, compact layout and keyboard navigation."
events:
  -
    type: "status"
    at: "2026-12-29T16:18:19.536Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Audit existing Writer Navigator surfaces, compact layout and keyboard navigation."
doc_version: 3
doc_updated_at: "2026-12-29T16:18:19.536Z"
doc_updated_by: "CODER"
description: "Audit current modeless Navigator against pinned Writer and shared dialog styles. Fix visible layout and keyboard travel defects with targeted coverage."
sections:
  Summary: |-
    Keep Writer Navigator controls and keyboard selection accessible

    Audit current modeless Navigator against pinned Writer and shared dialog styles. Fix visible layout and keyboard travel defects with targeted coverage.
  Scope: |-
    - In scope: Audit current modeless Navigator against pinned Writer and shared dialog styles. Fix visible layout and keyboard travel defects with targeted coverage.
    - Out of scope: unrelated refactors not required for "Keep Writer Navigator controls and keyboard selection accessible".
  Plan: "Inspect Writer Navigator rendering and keyboard handling, reproduce and fix discrepancies in the existing UI, validate in Chrome and close."
  Verify Steps: |-
    1. Compare Writer Navigator dialog with shared UI and pinned Writer navigation.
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

Keep Writer Navigator controls and keyboard selection accessible

Audit current modeless Navigator against pinned Writer and shared dialog styles. Fix visible layout and keyboard travel defects with targeted coverage.

## Scope

- In scope: Audit current modeless Navigator against pinned Writer and shared dialog styles. Fix visible layout and keyboard travel defects with targeted coverage.
- Out of scope: unrelated refactors not required for "Keep Writer Navigator controls and keyboard selection accessible".

## Plan

Inspect Writer Navigator rendering and keyboard handling, reproduce and fix discrepancies in the existing UI, validate in Chrome and close.

## Verify Steps

1. Compare Writer Navigator dialog with shared UI and pinned Writer navigation.
2. Run targeted browser scenarios for layout and keyboard travel.
3. Check ESLint, Prettier and git diff --check.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings

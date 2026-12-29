---
id: "202612291444-XKEQ0D"
title: "Align Writer page and list style notebook navigation"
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
  updated_at: "2026-12-29T14:44:45.155Z"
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
    body: "Start: Inspect keyboard routing and retained page state for both Writer style dialogs."
events:
  -
    type: "status"
    at: "2026-12-29T14:44:45.584Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Inspect keyboard routing and retained page state for both Writer style dialogs."
doc_version: 3
doc_updated_at: "2026-12-29T14:44:45.584Z"
doc_updated_by: "CODER"
description: "Audit existing page and list style controls, repair shortcut routing and page scrolling, and verify compact dialogs and draft retention."
sections:
  Summary: |-
    Align Writer page and list style notebook navigation

    Audit existing page and list style controls, repair shortcut routing and page scrolling, and verify compact dialogs and draft retention.
  Scope: |-
    - In scope: Audit existing page and list style controls, repair shortcut routing and page scrolling, and verify compact dialogs and draft retention.
    - Out of scope: unrelated refactors not required for "Align Writer page and list style notebook navigation".
  Plan: "Compare page and list style tab ownership and keyboard handling with VCL. Retain focus, validation and pending settings while correcting navigation and scrolling at compact widths."
  Verify Steps: |-
    1. Check pinned VCL keyboard handling and both Writer style dialogs.
    2. Run targeted Writer tests and browser scenarios at narrow and desktop widths.
    3. Run ESLint, Prettier and git diff --check.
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

Align Writer page and list style notebook navigation

Audit existing page and list style controls, repair shortcut routing and page scrolling, and verify compact dialogs and draft retention.

## Scope

- In scope: Audit existing page and list style controls, repair shortcut routing and page scrolling, and verify compact dialogs and draft retention.
- Out of scope: unrelated refactors not required for "Align Writer page and list style notebook navigation".

## Plan

Compare page and list style tab ownership and keyboard handling with VCL. Retain focus, validation and pending settings while correcting navigation and scrolling at compact widths.

## Verify Steps

1. Check pinned VCL keyboard handling and both Writer style dialogs.
2. Run targeted Writer tests and browser scenarios at narrow and desktop widths.
3. Run ESLint, Prettier and git diff --check.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings

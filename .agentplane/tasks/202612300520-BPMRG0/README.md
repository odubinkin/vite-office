---
id: "202612300520-BPMRG0"
title: "Align Calc Options tree disclosure and keyboard navigation with VCL"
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
  updated_at: "2026-12-30T05:21:41.930Z"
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
    body: "Start: restore navigation and disclosure for the connected Calc Options category and pages, preserving invalid drafts and page transitions."
events:
  -
    type: "status"
    at: "2026-12-30T05:21:42.290Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: restore navigation and disclosure for the connected Calc Options category and pages, preserving invalid drafts and page transitions."
doc_version: 3
doc_updated_at: "2026-12-30T05:21:42.290Z"
doc_updated_by: "CODER"
description: "Inspect the connected options tree and restore its native expanders, focus and navigation using existing sections only."
sections:
  Summary: |-
    Align Calc Options tree disclosure and keyboard navigation with VCL

    Inspect the connected options tree and restore its native expanders, focus and navigation using existing sections only.
  Scope: |-
    - In scope: Inspect the connected options tree and restore its native expanders, focus and navigation using existing sections only.
    - Out of scope: unrelated refactors not required for "Align Calc Options tree disclosure and keyboard navigation with VCL".
  Plan: "1. CODER compare Options category and page selection with VCL. 2. Restore tree disclosure images, focus, arrow and boundary keys, reusing existing page validation and draft handling. 3. Verify in Chrome and targeted tests without expanding the available pages."
  Verify Steps: "Compare pinned treeopt and VCL sources. Check targeted Calc options and sort list tests, Chrome options and view scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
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

Align Calc Options tree disclosure and keyboard navigation with VCL

Inspect the connected options tree and restore its native expanders, focus and navigation using existing sections only.

## Scope

- In scope: Inspect the connected options tree and restore its native expanders, focus and navigation using existing sections only.
- Out of scope: unrelated refactors not required for "Align Calc Options tree disclosure and keyboard navigation with VCL".

## Plan

1. CODER compare Options category and page selection with VCL. 2. Restore tree disclosure images, focus, arrow and boundary keys, reusing existing page validation and draft handling. 3. Verify in Chrome and targeted tests without expanding the available pages.

## Verify Steps

Compare pinned treeopt and VCL sources. Check targeted Calc options and sort list tests, Chrome options and view scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings

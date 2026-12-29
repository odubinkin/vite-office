---
id: "202612292020-Y3ERNN"
title: "Align Writer table dimension dialog controls and viewport behavior"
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
  updated_at: "2026-12-29T20:21:51.575Z"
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
    body: "Start: Align existing Writer dimension dialogs with native keyboard and spin behavior using shared controls. Verify accepted changes, cancellation, focus, compact layout and viewport restoration on later pages. Correct verified differences without adding commands."
events:
  -
    type: "status"
    at: "2026-12-29T20:21:51.928Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Align existing Writer dimension dialogs with native keyboard and spin behavior using shared controls. Verify accepted changes, cancellation, focus, compact layout and viewport restoration on later pages. Correct verified differences without adding commands."
doc_version: 3
doc_updated_at: "2026-12-29T20:21:51.928Z"
doc_updated_by: "CODER"
description: "Compare existing Writer row height and column width dialogs to pinned LibreOffice. Repair confirmed numeric, focus, keyboard and layout deviations and verify document position with targeted tests."
sections:
  Summary: |-
    Align Writer table dimension dialog controls and viewport behavior

    Compare existing Writer row height and column width dialogs to pinned LibreOffice. Repair confirmed numeric, focus, keyboard and layout deviations and verify document position with targeted tests.
  Scope: |-
    - In scope: Compare existing Writer row height and column width dialogs to pinned LibreOffice. Repair confirmed numeric, focus, keyboard and layout deviations and verify document position with targeted tests.
    - Out of scope: unrelated refactors not required for "Align Writer table dimension dialog controls and viewport behavior".
  Plan: "Align existing Writer dimension dialogs with native keyboard and spin behavior using shared controls. Verify accepted changes, cancellation, focus, compact layout and viewport restoration on later pages. Correct verified differences without adding commands."
  Verify Steps: "Compare Writer columnwidth.ui, rowheight.ui, colwd, rowht and VCL spin behavior. Run focused Writer unit and Chrome tests on dimension controls, history, keyboard travel, compact screens and later page visibility, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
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

Align Writer table dimension dialog controls and viewport behavior

Compare existing Writer row height and column width dialogs to pinned LibreOffice. Repair confirmed numeric, focus, keyboard and layout deviations and verify document position with targeted tests.

## Scope

- In scope: Compare existing Writer row height and column width dialogs to pinned LibreOffice. Repair confirmed numeric, focus, keyboard and layout deviations and verify document position with targeted tests.
- Out of scope: unrelated refactors not required for "Align Writer table dimension dialog controls and viewport behavior".

## Plan

Align existing Writer dimension dialogs with native keyboard and spin behavior using shared controls. Verify accepted changes, cancellation, focus, compact layout and viewport restoration on later pages. Correct verified differences without adding commands.

## Verify Steps

Compare Writer columnwidth.ui, rowheight.ui, colwd, rowht and VCL spin behavior. Run focused Writer unit and Chrome tests on dimension controls, history, keyboard travel, compact screens and later page visibility, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings

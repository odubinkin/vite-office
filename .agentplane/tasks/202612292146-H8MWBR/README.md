---
id: "202612292146-H8MWBR"
title: "Audit Writer viewport stability during editing in long documents"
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
  updated_at: "2026-12-29T21:48:15.399Z"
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
    body: "Start: align Writer comment scrolling and history caret restoration."
events:
  -
    type: "status"
    at: "2026-12-29T21:48:15.785Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: align Writer comment scrolling and history caret restoration."
doc_version: 3
doc_updated_at: "2026-12-29T21:48:15.785Z"
doc_updated_by: "CODER"
description: "Compare connected Writer edit and focus paths to pinned LibreOffice and correct confirmed viewport or caret jumps in multipage documents. Verify with focused regressions."
sections:
  Summary: |-
    Audit Writer viewport stability during editing in long documents

    Compare connected Writer edit and focus paths to pinned LibreOffice and correct confirmed viewport or caret jumps in multipage documents. Verify with focused regressions.
  Scope: |-
    - In scope: Compare connected Writer edit and focus paths to pinned LibreOffice and correct confirmed viewport or caret jumps in multipage documents. Verify with focused regressions.
    - Out of scope: unrelated refactors not required for "Audit Writer viewport stability during editing in long documents".
  Plan: "Compare pinned Writer annotation and EditEngine cursor behavior, reproduce comment caret jumps in Chrome, correct the connected Writer comment editing and history, verify caret visibility, focus, and continued typing on later pages. No additional commands."
  Verify Steps: "Compare PostItMgr.cxx, impedit.cxx and editundo.cxx. Run targeted Writer comment unit and Chrome document scenarios with a Vite build. Check ESLint, Prettier, scoped TypeScript diagnostics and git diff --check."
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

Audit Writer viewport stability during editing in long documents

Compare connected Writer edit and focus paths to pinned LibreOffice and correct confirmed viewport or caret jumps in multipage documents. Verify with focused regressions.

## Scope

- In scope: Compare connected Writer edit and focus paths to pinned LibreOffice and correct confirmed viewport or caret jumps in multipage documents. Verify with focused regressions.
- Out of scope: unrelated refactors not required for "Audit Writer viewport stability during editing in long documents".

## Plan

Compare pinned Writer annotation and EditEngine cursor behavior, reproduce comment caret jumps in Chrome, correct the connected Writer comment editing and history, verify caret visibility, focus, and continued typing on later pages. No additional commands.

## Verify Steps

Compare PostItMgr.cxx, impedit.cxx and editundo.cxx. Run targeted Writer comment unit and Chrome document scenarios with a Vite build. Check ESLint, Prettier, scoped TypeScript diagnostics and git diff --check.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings

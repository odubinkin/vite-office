---
id: "202612220746-H1RFP2"
title: "Align Writer font and color commands on empty selected cells"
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
  updated_at: "2026-12-22T07:46:33.730Z"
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
    body: "Start: compare formatting of selected empty Writer table cells with upstream."
events:
  -
    type: "status"
    at: "2026-12-22T07:46:34.091Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: compare formatting of selected empty Writer table cells with upstream."
doc_version: 3
doc_updated_at: "2026-12-22T07:46:34.091Z"
doc_updated_by: "CODER"
description: "Review connected Writer font family, height, foreground and highlight for empty and mixed selections against upstream, including subsequent typing and history."
sections:
  Summary: |-
    Align Writer font and color commands on empty selected cells

    Review connected Writer font family, height, foreground and highlight for empty and mixed selections against upstream, including subsequent typing and history.
  Scope: |-
    - In scope: Review connected Writer font family, height, foreground and highlight for empty and mixed selections against upstream, including subsequent typing and history.
    - Out of scope: unrelated refactors not required for "Align Writer font and color commands on empty selected cells".
  Plan: "Compare font, size, text color and highlight across empty and mixed Writer cells with native commands. Correct proven differences while preserving caret typing, ordinary selections and undo. Do not expand the UI or change dialogs or file workflows."
  Verify Steps: "Trace native font and color item application and state. Exercise focused Writer tests and Chrome for selected table cells, typing, history and existing controls. Check lint, types and whitespace."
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

Align Writer font and color commands on empty selected cells

Review connected Writer font family, height, foreground and highlight for empty and mixed selections against upstream, including subsequent typing and history.

## Scope

- In scope: Review connected Writer font family, height, foreground and highlight for empty and mixed selections against upstream, including subsequent typing and history.
- Out of scope: unrelated refactors not required for "Align Writer font and color commands on empty selected cells".

## Plan

Compare font, size, text color and highlight across empty and mixed Writer cells with native commands. Correct proven differences while preserving caret typing, ordinary selections and undo. Do not expand the UI or change dialogs or file workflows.

## Verify Steps

Trace native font and color item application and state. Exercise focused Writer tests and Chrome for selected table cells, typing, history and existing controls. Check lint, types and whitespace.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings

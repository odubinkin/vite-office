---
id: "202612292330-3FEG9D"
title: "Align Calc page navigation while editing text"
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
  updated_at: "2026-12-29T23:31:19.965Z"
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
    body: "Start: Reproduce Calc page travel in both edit surfaces."
events:
  -
    type: "status"
    at: "2026-12-29T23:31:20.328Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Reproduce Calc page travel in both edit surfaces."
doc_version: 3
doc_updated_at: "2026-12-29T23:31:20.328Z"
doc_updated_by: "CODER"
description: "Audit existing Page Up and Page Down behavior in Calc cell and input line editing against pinned Calc and EditEngine. Preserve grid navigation, test modifiers and selection."
sections:
  Summary: |-
    Align Calc page navigation while editing text

    Audit existing Page Up and Page Down behavior in Calc cell and input line editing against pinned Calc and EditEngine. Preserve grid navigation, test modifiers and selection.
  Scope: |-
    - In scope: Audit existing Page Up and Page Down behavior in Calc cell and input line editing against pinned Calc and EditEngine. Preserve grid navigation, test modifiers and selection.
    - Out of scope: unrelated refactors not required for "Align Calc page navigation while editing text".
  Plan: "Compare existing Calc draft PageUp and PageDown with pinned ImpEditEngine. Match the visible editor height, caret geometry, selection and Ctrl document limits. Preserve grid and IME handling. Cover cell and formula-line edits."
  Verify Steps: "Inspect pinned EditEngine page travel and Calc routing. Run targeted Calc input unit tests and Chrome cell and formula-line scenarios, scoped ESLint, Prettier and git diff --check."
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

Align Calc page navigation while editing text

Audit existing Page Up and Page Down behavior in Calc cell and input line editing against pinned Calc and EditEngine. Preserve grid navigation, test modifiers and selection.

## Scope

- In scope: Audit existing Page Up and Page Down behavior in Calc cell and input line editing against pinned Calc and EditEngine. Preserve grid navigation, test modifiers and selection.
- Out of scope: unrelated refactors not required for "Align Calc page navigation while editing text".

## Plan

Compare existing Calc draft PageUp and PageDown with pinned ImpEditEngine. Match the visible editor height, caret geometry, selection and Ctrl document limits. Preserve grid and IME handling. Cover cell and formula-line edits.

## Verify Steps

Inspect pinned EditEngine page travel and Calc routing. Run targeted Calc input unit tests and Chrome cell and formula-line scenarios, scoped ESLint, Prettier and git diff --check.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings

---
id: "202612300041-KWGD7Q"
title: "Align Calc dialog radio navigation with VCL"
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
  updated_at: "2026-12-30T00:41:59.509Z"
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
    body: "Start: Correct the existing radio group navigation and verify it against pinned resources."
events:
  -
    type: "status"
    at: "2026-12-30T00:41:59.865Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Correct the existing radio group navigation and verify it against pinned resources."
doc_version: 3
doc_updated_at: "2026-12-30T00:41:59.865Z"
doc_updated_by: "CODER"
description: "Audit radio groups in existing Calc dialogs, including structural cell edits. Correct confirmed keyboard selection, wrap and disabled-state mismatches. Verify real sheet changes and modal focus."
sections:
  Summary: |-
    Align Calc dialog radio navigation with VCL

    Audit radio groups in existing Calc dialogs, including structural cell edits. Correct confirmed keyboard selection, wrap and disabled-state mismatches. Verify real sheet changes and modal focus.
  Scope: |-
    - In scope: Audit radio groups in existing Calc dialogs, including structural cell edits. Correct confirmed keyboard selection, wrap and disabled-state mismatches. Verify real sheet changes and modal focus.
    - Out of scope: unrelated refactors not required for "Align Calc dialog radio navigation with VCL".
  Plan: "Compare named radio keyboard travel with VCL nextInGroup and ImplControlFocus. Restore cycling through enabled options on modified arrows while preserving group isolation, Tab, focus and sheet commands. Test real insertion, undo and disjoint selection."
  Verify Steps: "Compare pinned VCL dlgctrl.cxx, insertcells.ui and deletecells.ui. Run targeted Calc structural dialog unit and Chrome scenarios, scoped TypeScript, ESLint, Prettier and git diff --check."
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

Align Calc dialog radio navigation with VCL

Audit radio groups in existing Calc dialogs, including structural cell edits. Correct confirmed keyboard selection, wrap and disabled-state mismatches. Verify real sheet changes and modal focus.

## Scope

- In scope: Audit radio groups in existing Calc dialogs, including structural cell edits. Correct confirmed keyboard selection, wrap and disabled-state mismatches. Verify real sheet changes and modal focus.
- Out of scope: unrelated refactors not required for "Align Calc dialog radio navigation with VCL".

## Plan

Compare named radio keyboard travel with VCL nextInGroup and ImplControlFocus. Restore cycling through enabled options on modified arrows while preserving group isolation, Tab, focus and sheet commands. Test real insertion, undo and disjoint selection.

## Verify Steps

Compare pinned VCL dlgctrl.cxx, insertcells.ui and deletecells.ui. Run targeted Calc structural dialog unit and Chrome scenarios, scoped TypeScript, ESLint, Prettier and git diff --check.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings

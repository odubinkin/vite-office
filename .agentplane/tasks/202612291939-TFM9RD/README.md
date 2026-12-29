---
id: "202612291939-TFM9RD"
title: "Audit Calc deletion dialogs and keyboard interaction"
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
  updated_at: "2026-12-29T19:40:33.221Z"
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
    body: "Start: Keep Delete Contents options in the upstream two-column order where space permits, with a single column on narrow panels. Ensure keyboard navigation reveals the complete focused option. Check Delete Sheet alongside the shared surface."
events:
  -
    type: "status"
    at: "2026-12-29T19:40:33.577Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Keep Delete Contents options in the upstream two-column order where space permits, with a single column on narrow panels. Ensure keyboard navigation reveals the complete focused option. Check Delete Sheet alongside the shared surface."
doc_version: 3
doc_updated_at: "2026-12-29T19:40:33.577Z"
doc_updated_by: "CODER"
description: "Check existing Calc Delete Contents and Delete Sheet dialogs against pinned resources, including compact layout, keyboard focus and state. Correct verified gaps without adding UI."
sections:
  Summary: |-
    Audit Calc deletion dialogs and keyboard interaction

    Check existing Calc Delete Contents and Delete Sheet dialogs against pinned resources, including compact layout, keyboard focus and state. Correct verified gaps without adding UI.
  Scope: |-
    - In scope: Check existing Calc Delete Contents and Delete Sheet dialogs against pinned resources, including compact layout, keyboard focus and state. Correct verified gaps without adding UI.
    - Out of scope: unrelated refactors not required for "Audit Calc deletion dialogs and keyboard interaction".
  Plan: "Keep Delete Contents options in the upstream two-column order where space permits, with a single column on narrow panels. Ensure keyboard navigation reveals the complete focused option. Check Delete Sheet alongside the shared surface."
  Verify Steps: "Compare pinned deletecontents.ui and delcodlg.cxx with the existing controls. Verify column placement, opaque surfaces, compact and enlarged layouts, keyboard focus and accepted choices in Chrome. Run targeted Calc deletion tests, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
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

Audit Calc deletion dialogs and keyboard interaction

Check existing Calc Delete Contents and Delete Sheet dialogs against pinned resources, including compact layout, keyboard focus and state. Correct verified gaps without adding UI.

## Scope

- In scope: Check existing Calc Delete Contents and Delete Sheet dialogs against pinned resources, including compact layout, keyboard focus and state. Correct verified gaps without adding UI.
- Out of scope: unrelated refactors not required for "Audit Calc deletion dialogs and keyboard interaction".

## Plan

Keep Delete Contents options in the upstream two-column order where space permits, with a single column on narrow panels. Ensure keyboard navigation reveals the complete focused option. Check Delete Sheet alongside the shared surface.

## Verify Steps

Compare pinned deletecontents.ui and delcodlg.cxx with the existing controls. Verify column placement, opaque surfaces, compact and enlarged layouts, keyboard focus and accepted choices in Chrome. Run targeted Calc deletion tests, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings

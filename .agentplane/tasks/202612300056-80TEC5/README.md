---
id: "202612300056-80TEC5"
title: "Align Calc Paste Special dialog controls with upstream"
status: "DOING"
priority: "med"
owner: "CODER"
revision: 6
origin:
  system: "manual"
depends_on: []
tags:
  - "code"
verify: []
plan_approval:
  state: "approved"
  updated_at: "2026-12-30T00:57:15.219Z"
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
    body: "Start: Compare Paste Special controls to source, restore keyboard travel and verify clipboard behavior."
events:
  -
    type: "status"
    at: "2026-12-30T00:57:15.581Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Compare Paste Special controls to source, restore keyboard travel and verify clipboard behavior."
doc_version: 3
doc_updated_at: "2026-12-30T00:57:15.581Z"
doc_updated_by: "CODER"
description: "Audit the existing Calc Paste Special modal, its keyboard navigation, control states and layout against pinned resources. Verify actual paste and focus in Chrome."
sections:
  Summary: |-
    Align Calc Paste Special dialog controls with upstream

    Audit the existing Calc Paste Special modal, its keyboard navigation, control states and layout against pinned resources. Verify actual paste and focus in Chrome.
  Scope: "Calc ScInsertContentsDlg and existing preset state, shared dialog keyboard navigation and targeted Calc browser tests. Keep current clipboard admission and document I/O unchanged."
  Plan: "Focus All, route preset and choice groups through shared VCL travel, preserve deferred preset and disabled content states, keep controls readable on small screens. Verify a real paste, undo and focus."
  Verify Steps: "Compare pinned pastespecial.ui, inscodlg.cxx and VCL dialog travel. Run targeted Calc Chrome scenarios, clipboard and Fill Sheets units, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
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

Align Calc Paste Special dialog controls with upstream

Audit the existing Calc Paste Special modal, its keyboard navigation, control states and layout against pinned resources. Verify actual paste and focus in Chrome.

## Scope

Calc ScInsertContentsDlg and existing preset state, shared dialog keyboard navigation and targeted Calc browser tests. Keep current clipboard admission and document I/O unchanged.

## Plan

Focus All, route preset and choice groups through shared VCL travel, preserve deferred preset and disabled content states, keep controls readable on small screens. Verify a real paste, undo and focus.

## Verify Steps

Compare pinned pastespecial.ui, inscodlg.cxx and VCL dialog travel. Run targeted Calc Chrome scenarios, clipboard and Fill Sheets units, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings

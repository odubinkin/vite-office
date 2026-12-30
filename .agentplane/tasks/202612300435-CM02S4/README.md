---
id: "202612300435-CM02S4"
title: "Clear stale checks on disabled office menu commands"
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
  updated_at: "2026-12-30T04:35:14.623Z"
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
    body: "Start: Check disabled menu checkmarks and state restoration."
events:
  -
    type: "status"
    at: "2026-12-30T04:35:14.996Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Check disabled menu checkmarks and state restoration."
doc_version: 3
doc_updated_at: "2026-12-30T04:35:14.996Z"
doc_updated_by: "CODER"
description: "Compare upstream disabled menu checkmarks, test Writer row splitting and shared menus, and align confirmed mismatches while preserving command state."
sections:
  Summary: |-
    Clear stale checks on disabled office menu commands

    Compare upstream disabled menu checkmarks, test Writer row splitting and shared menus, and align confirmed mismatches while preserving command state.
  Scope: |-
    - In scope: Compare upstream disabled menu checkmarks, test Writer row splitting and shared menus, and align confirmed mismatches while preserving command state.
    - Out of scope: unrelated refactors not required for "Clear stale checks on disabled office menu commands".
  Plan: "Compare disabled and mixed checkmarks in the shared command menus with LibreOffice. Verify Writer row split transitions and fix confirmed presentation mismatches with regression coverage."
  Verify Steps: "Compare pinned Writer sources. Run targeted menu tests and Chrome Writer menu scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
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

Clear stale checks on disabled office menu commands

Compare upstream disabled menu checkmarks, test Writer row splitting and shared menus, and align confirmed mismatches while preserving command state.

## Scope

- In scope: Compare upstream disabled menu checkmarks, test Writer row splitting and shared menus, and align confirmed mismatches while preserving command state.
- Out of scope: unrelated refactors not required for "Clear stale checks on disabled office menu commands".

## Plan

Compare disabled and mixed checkmarks in the shared command menus with LibreOffice. Verify Writer row split transitions and fix confirmed presentation mismatches with regression coverage.

## Verify Steps

Compare pinned Writer sources. Run targeted menu tests and Chrome Writer menu scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings

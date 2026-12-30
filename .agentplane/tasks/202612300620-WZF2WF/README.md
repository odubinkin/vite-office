---
id: "202612300620-WZF2WF"
title: "Align connected Writer dialog layout and keyboard responses with native controls"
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
  updated_at: "2026-12-30T06:22:05.036Z"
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
    body: "Start: align Writer split cell and row and column insertion dialogs with pinned controls."
events:
  -
    type: "status"
    at: "2026-12-30T06:22:05.403Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: align Writer split cell and row and column insertion dialogs with pinned controls."
doc_version: 3
doc_updated_at: "2026-12-30T06:22:05.403Z"
doc_updated_by: "CODER"
description: "Inspect existing Writer dialogs, prioritizing table interactions and warnings, and correct confirmed visual and keyboard discrepancies against pinned sources. Exclude document open and save."
sections:
  Summary: |-
    Align connected Writer dialog layout and keyboard responses with native controls

    Inspect existing Writer dialogs, prioritizing table interactions and warnings, and correct confirmed visual and keyboard discrepancies against pinned sources. Exclude document open and save.
  Scope: |-
    - In scope: Inspect existing Writer dialogs, prioritizing table interactions and warnings, and correct confirmed visual and keyboard discrepancies against pinned sources. Exclude document open and save.
    - Out of scope: unrelated refactors not required for "Align connected Writer dialog layout and keyboard responses with native controls".
  Plan: "1. CODER check split cell and insert row or column dialogs against CUI and Writer sources. 2. Restore missing direction icons and option order, compact layout, modal keyboard navigation and mnemonics including split information. 3. Verify targeted browser and component tests, assets and static checks."
  Verify Steps: "Compare CUI resources and split handling to pinned code and SVGs. Run targeted Writer split and insertion tests, Chrome keyboard and layout checks, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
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

Align connected Writer dialog layout and keyboard responses with native controls

Inspect existing Writer dialogs, prioritizing table interactions and warnings, and correct confirmed visual and keyboard discrepancies against pinned sources. Exclude document open and save.

## Scope

- In scope: Inspect existing Writer dialogs, prioritizing table interactions and warnings, and correct confirmed visual and keyboard discrepancies against pinned sources. Exclude document open and save.
- Out of scope: unrelated refactors not required for "Align connected Writer dialog layout and keyboard responses with native controls".

## Plan

1. CODER check split cell and insert row or column dialogs against CUI and Writer sources. 2. Restore missing direction icons and option order, compact layout, modal keyboard navigation and mnemonics including split information. 3. Verify targeted browser and component tests, assets and static checks.

## Verify Steps

Compare CUI resources and split handling to pinned code and SVGs. Run targeted Writer split and insertion tests, Chrome keyboard and layout checks, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings

---
id: "202612301011-CDX1G7"
title: "Restore line style samples in connected Writer and Calc border pages"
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
  updated_at: "2026-12-30T10:13:18.436Z"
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
    body: "Start: Check line style previews and selection in both applications."
events:
  -
    type: "status"
    at: "2026-12-30T10:13:18.798Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Check line style previews and selection in both applications."
doc_version: 3
doc_updated_at: "2026-12-30T10:13:18.798Z"
doc_updated_by: "CODER"
description: "Compare the existing line style selector to native CUI and SVTools. Correct sample rendering and interactions for available styles without changing the command set."
sections:
  Summary: |-
    Restore line style samples in connected Writer and Calc border pages

    Compare the existing line style selector to native CUI and SVTools. Correct sample rendering and interactions for available styles without changing the command set.
  Scope: |-
    - In scope: Compare the existing line style selector to native CUI and SVTools. Correct sample rendering and interactions for available styles without changing the command set.
    - Out of scope: unrelated refactors not required for "Restore line style samples in connected Writer and Calc border pages".
  Plan: "Compare SvtLineListBox and CUI resources. Restore selected and per-row samples for existing styles with native widths, dash patterns, colors and accessible names. Check keyboard and pointer handling."
  Verify Steps: "Compare pinned CUI and SVTools sources. Run targeted shared, Writer and Calc border tests and Chrome dialog scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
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

Restore line style samples in connected Writer and Calc border pages

Compare the existing line style selector to native CUI and SVTools. Correct sample rendering and interactions for available styles without changing the command set.

## Scope

- In scope: Compare the existing line style selector to native CUI and SVTools. Correct sample rendering and interactions for available styles without changing the command set.
- Out of scope: unrelated refactors not required for "Restore line style samples in connected Writer and Calc border pages".

## Plan

Compare SvtLineListBox and CUI resources. Restore selected and per-row samples for existing styles with native widths, dash patterns, colors and accessible names. Check keyboard and pointer handling.

## Verify Steps

Compare pinned CUI and SVTools sources. Run targeted shared, Writer and Calc border tests and Chrome dialog scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings

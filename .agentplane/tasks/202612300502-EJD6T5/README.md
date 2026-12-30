---
id: "202612300502-EJD6T5"
title: "Align Calc AutoFilter keyboard navigation and submenu focus"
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
  updated_at: "2026-12-30T05:02:11.248Z"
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
    body: "Start: Check Calc AutoFilter keyboard navigation and focus."
events:
  -
    type: "status"
    at: "2026-12-30T05:02:11.623Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Check Calc AutoFilter keyboard navigation and focus."
doc_version: 3
doc_updated_at: "2026-12-30T05:02:11.623Z"
doc_updated_by: "CODER"
description: "Compare keyboard movement and focus in existing AutoFilter conditions and colors with pinned Calc. Fix confirmed discrepancies and verify filtered grid arrow travel and popup dismissal."
sections:
  Summary: |-
    Align Calc AutoFilter keyboard navigation and submenu focus

    Compare keyboard movement and focus in existing AutoFilter conditions and colors with pinned Calc. Fix confirmed discrepancies and verify filtered grid arrow travel and popup dismissal.
  Scope: |-
    - In scope: Compare keyboard movement and focus in existing AutoFilter conditions and colors with pinned Calc. Fix confirmed discrepancies and verify filtered grid arrow travel and popup dismissal.
    - Out of scope: unrelated refactors not required for "Align Calc AutoFilter keyboard navigation and submenu focus".
  Plan: "Compare AutoFilter menu key handling and focus with pinned sources. Correct condition and color navigation and test selection, dismissal and filtered sheet travel."
  Verify Steps: "Compare pinned Calc sources. Run targeted Calc filter tests, Chrome AutoFilter and arrow traversal scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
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

Align Calc AutoFilter keyboard navigation and submenu focus

Compare keyboard movement and focus in existing AutoFilter conditions and colors with pinned Calc. Fix confirmed discrepancies and verify filtered grid arrow travel and popup dismissal.

## Scope

- In scope: Compare keyboard movement and focus in existing AutoFilter conditions and colors with pinned Calc. Fix confirmed discrepancies and verify filtered grid arrow travel and popup dismissal.
- Out of scope: unrelated refactors not required for "Align Calc AutoFilter keyboard navigation and submenu focus".

## Plan

Compare AutoFilter menu key handling and focus with pinned sources. Correct condition and color navigation and test selection, dismissal and filtered sheet travel.

## Verify Steps

Compare pinned Calc sources. Run targeted Calc filter tests, Chrome AutoFilter and arrow traversal scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings

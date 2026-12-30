---
id: "202612300508-6Q498T"
title: "Align Calc AutoFilter date group checks and current-item actions"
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
  updated_at: "2026-12-30T05:08:23.350Z"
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
    body: "Start: Check Calc AutoFilter date group selection and search."
events:
  -
    type: "status"
    at: "2026-12-30T05:08:23.719Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Check Calc AutoFilter date group selection and search."
doc_version: 3
doc_updated_at: "2026-12-30T05:08:23.719Z"
doc_updated_by: "CODER"
description: "Compare native date tree checks, initial cursor and actions on partial groups after search. Correct connected date checklist behavior and verify filtering, keyboard, and scalar search regressions."
sections:
  Summary: |-
    Align Calc AutoFilter date group checks and current-item actions

    Compare native date tree checks, initial cursor and actions on partial groups after search. Correct connected date checklist behavior and verify filtering, keyboard, and scalar search regressions.
  Scope: |-
    - In scope: Compare native date tree checks, initial cursor and actions on partial groups after search. Correct connected date checklist behavior and verify filtering, keyboard, and scalar search regressions.
    - Out of scope: unrelated refactors not required for "Align Calc AutoFilter date group checks and current-item actions".
  Plan: "Trace date group checks, search and initial checklist cursor in pinned Calc. Align date group actions with native checks and verify visible results, locks and keyboard navigation."
  Verify Steps: "Compare pinned Calc sources. Run targeted Calc AutoFilter tests, Chrome filter scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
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

Align Calc AutoFilter date group checks and current-item actions

Compare native date tree checks, initial cursor and actions on partial groups after search. Correct connected date checklist behavior and verify filtering, keyboard, and scalar search regressions.

## Scope

- In scope: Compare native date tree checks, initial cursor and actions on partial groups after search. Correct connected date checklist behavior and verify filtering, keyboard, and scalar search regressions.
- Out of scope: unrelated refactors not required for "Align Calc AutoFilter date group checks and current-item actions".

## Plan

Trace date group checks, search and initial checklist cursor in pinned Calc. Align date group actions with native checks and verify visible results, locks and keyboard navigation.

## Verify Steps

Compare pinned Calc sources. Run targeted Calc AutoFilter tests, Chrome filter scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings

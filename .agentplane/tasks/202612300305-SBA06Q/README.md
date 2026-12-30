---
id: "202612300305-SBA06Q"
title: "Audit Calc deletion dialog presentation and keyboard interaction"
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
  updated_at: "2026-12-30T03:06:11.344Z"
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
    body: "Start: Check Calc deletion dialogs and keyboard focus."
events:
  -
    type: "status"
    at: "2026-12-30T03:06:11.705Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Check Calc deletion dialogs and keyboard focus."
doc_version: 3
doc_updated_at: "2026-12-30T03:06:11.705Z"
doc_updated_by: "CODER"
description: "Compare connected Delete Contents and Delete Sheet dialogs to pinned Calc. Correct confirmed presentation, focus or keyboard discrepancies and verify with targeted tests."
sections:
  Summary: |-
    Audit Calc deletion dialog presentation and keyboard interaction

    Compare connected Delete Contents and Delete Sheet dialogs to pinned Calc. Correct confirmed presentation, focus or keyboard discrepancies and verify with targeted tests.
  Scope: |-
    - In scope: Compare connected Delete Contents and Delete Sheet dialogs to pinned Calc. Correct confirmed presentation, focus or keyboard discrepancies and verify with targeted tests.
    - Out of scope: unrelated refactors not required for "Audit Calc deletion dialog presentation and keyboard interaction".
  Plan: "Inspect Delete Contents and Delete Sheet dialogs for responsive layout, keyboard and focus issues. Fix confirmed discrepancies. Exercise dismissal and confirmation in Calc."
  Verify Steps: "Compare pinned Calc sources. Run targeted Calc deletion unit tests and Chrome dialog scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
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

Audit Calc deletion dialog presentation and keyboard interaction

Compare connected Delete Contents and Delete Sheet dialogs to pinned Calc. Correct confirmed presentation, focus or keyboard discrepancies and verify with targeted tests.

## Scope

- In scope: Compare connected Delete Contents and Delete Sheet dialogs to pinned Calc. Correct confirmed presentation, focus or keyboard discrepancies and verify with targeted tests.
- Out of scope: unrelated refactors not required for "Audit Calc deletion dialog presentation and keyboard interaction".

## Plan

Inspect Delete Contents and Delete Sheet dialogs for responsive layout, keyboard and focus issues. Fix confirmed discrepancies. Exercise dismissal and confirmation in Calc.

## Verify Steps

Compare pinned Calc sources. Run targeted Calc deletion unit tests and Chrome dialog scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings

---
id: "202612300311-99XR4X"
title: "Keep long object names readable in Calc confirmations"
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
  updated_at: "2026-12-30T03:11:33.723Z"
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
    body: "Start: Check Calc confirmations with long names."
events:
  -
    type: "status"
    at: "2026-12-30T03:11:34.087Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Check Calc confirmations with long names."
doc_version: 3
doc_updated_at: "2026-12-30T03:11:34.087Z"
doc_updated_by: "CODER"
description: "Audit connected Calc range and scenario questions for clipped names, message fidelity and focus return. Correct confirmed defects with targeted coverage."
sections:
  Summary: |-
    Keep long object names readable in Calc confirmations

    Audit connected Calc range and scenario questions for clipped names, message fidelity and focus return. Correct confirmed defects with targeted coverage.
  Scope: |-
    - In scope: Audit connected Calc range and scenario questions for clipped names, message fidelity and focus return. Correct confirmed defects with targeted coverage.
    - Out of scope: unrelated refactors not required for "Keep long object names readable in Calc confirmations".
  Plan: "Compare range and scenario prompts with Calc. Reproduce and fix long-name clipping and related focus issues on connected confirmations."
  Verify Steps: "Compare pinned Calc sources. Run targeted Calc dialog unit tests and Chrome confirmation scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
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

Keep long object names readable in Calc confirmations

Audit connected Calc range and scenario questions for clipped names, message fidelity and focus return. Correct confirmed defects with targeted coverage.

## Scope

- In scope: Audit connected Calc range and scenario questions for clipped names, message fidelity and focus return. Correct confirmed defects with targeted coverage.
- Out of scope: unrelated refactors not required for "Keep long object names readable in Calc confirmations".

## Plan

Compare range and scenario prompts with Calc. Reproduce and fix long-name clipping and related focus issues on connected confirmations.

## Verify Steps

Compare pinned Calc sources. Run targeted Calc dialog unit tests and Chrome confirmation scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings

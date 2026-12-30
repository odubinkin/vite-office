---
id: "202612300923-CNSGY4"
title: "Audit connected toolbar visuals in Writer and Calc"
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
  updated_at: "2026-12-30T09:23:48.166Z"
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
    body: "Start: Check toolbar visuals and compact button behavior."
events:
  -
    type: "status"
    at: "2026-12-30T09:23:48.531Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Check toolbar visuals and compact button behavior."
doc_version: 3
doc_updated_at: "2026-12-30T09:23:48.531Z"
doc_updated_by: "CODER"
description: "Inspect existing toolbar and dialog button visuals against pinned UI resources. Correct confirmed text substitutes and compact layout problems with existing application icons and focused browser tests."
sections:
  Summary: |-
    Audit connected toolbar visuals in Writer and Calc

    Inspect existing toolbar and dialog button visuals against pinned UI resources. Correct confirmed text substitutes and compact layout problems with existing application icons and focused browser tests.
  Scope: |-
    - In scope: Inspect existing toolbar and dialog button visuals against pinned UI resources. Correct confirmed text substitutes and compact layout problems with existing application icons and focused browser tests.
    - Out of scope: unrelated refactors not required for "Audit connected toolbar visuals in Writer and Calc".
  Plan: "Inspect toolbar buttons and compact dialog controls in Writer and Calc, compare native UI resources, fix confirmed icon and layout mismatches and validate interaction."
  Verify Steps: "Compare pinned upstream UI and icon sources. Run targeted Chrome checks of affected buttons and actions, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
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

Audit connected toolbar visuals in Writer and Calc

Inspect existing toolbar and dialog button visuals against pinned UI resources. Correct confirmed text substitutes and compact layout problems with existing application icons and focused browser tests.

## Scope

- In scope: Inspect existing toolbar and dialog button visuals against pinned UI resources. Correct confirmed text substitutes and compact layout problems with existing application icons and focused browser tests.
- Out of scope: unrelated refactors not required for "Audit connected toolbar visuals in Writer and Calc".

## Plan

Inspect toolbar buttons and compact dialog controls in Writer and Calc, compare native UI resources, fix confirmed icon and layout mismatches and validate interaction.

## Verify Steps

Compare pinned upstream UI and icon sources. Run targeted Chrome checks of affected buttons and actions, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings

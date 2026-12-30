---
id: "202612300930-Y4KW4V"
title: "Align shared border shadow controls with native icon views"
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
  updated_at: "2026-12-30T09:31:14.387Z"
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
    body: "Start: Check shadow icon controls in Writer and Calc."
events:
  -
    type: "status"
    at: "2026-12-30T09:31:14.753Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Check shadow icon controls in Writer and Calc."
doc_version: 3
doc_updated_at: "2026-12-30T09:31:14.753Z"
doc_updated_by: "CODER"
description: "Audit connected Writer and Calc shadow position controls against pinned CUI. Share existing border icon navigation, use native Colibre assets, preserve mixed states, focus and draft semantics. Cover affected consumers with targeted checks."
sections:
  Summary: |-
    Align shared border shadow controls with native icon views

    Audit connected Writer and Calc shadow position controls against pinned CUI. Share existing border icon navigation, use native Colibre assets, preserve mixed states, focus and draft semantics. Cover affected consumers with targeted checks.
  Scope: |-
    - In scope: Audit connected Writer and Calc shadow position controls against pinned CUI. Share existing border icon navigation, use native Colibre assets, preserve mixed states, focus and draft semantics. Cover affected consumers with targeted checks.
    - Out of scope: unrelated refactors not required for "Align shared border shadow controls with native icon views".
  Plan: "Compare shared Writer and Calc border shadow controls with native CUI. Reuse icon navigation, bind the five native shadow images, validate mixed input, enabled state, draft edits and focus."
  Verify Steps: "Compare pinned CUI sources. Run affected Writer and Calc border tests and targeted Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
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

Align shared border shadow controls with native icon views

Audit connected Writer and Calc shadow position controls against pinned CUI. Share existing border icon navigation, use native Colibre assets, preserve mixed states, focus and draft semantics. Cover affected consumers with targeted checks.

## Scope

- In scope: Audit connected Writer and Calc shadow position controls against pinned CUI. Share existing border icon navigation, use native Colibre assets, preserve mixed states, focus and draft semantics. Cover affected consumers with targeted checks.
- Out of scope: unrelated refactors not required for "Align shared border shadow controls with native icon views".

## Plan

Compare shared Writer and Calc border shadow controls with native CUI. Reuse icon navigation, bind the five native shadow images, validate mixed input, enabled state, draft edits and focus.

## Verify Steps

Compare pinned CUI sources. Run affected Writer and Calc border tests and targeted Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings

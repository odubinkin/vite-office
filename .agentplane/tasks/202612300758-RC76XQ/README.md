---
id: "202612300758-RC76XQ"
title: "Match Calc dialog response highlighting to keyboard focus"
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
  updated_at: "2026-12-30T07:58:20.239Z"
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
    body: "Start: Verify focused Calc response colors and align shared action rows with VCL without changing command bindings."
events:
  -
    type: "status"
    at: "2026-12-30T07:58:20.790Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Verify focused Calc response colors and align shared action rows with VCL without changing command bindings."
doc_version: 3
doc_updated_at: "2026-12-30T07:58:20.790Z"
doc_updated_by: "CODER"
description: "Audit connected Calc dialog action rows against VCL default button updates, including Delete Contents, and test focus transitions without changing commands."
sections:
  Summary: |-
    Match Calc dialog response highlighting to keyboard focus

    Audit connected Calc dialog action rows against VCL default button updates, including Delete Contents, and test focus transitions without changing commands.
  Scope: |-
    - In scope: Audit connected Calc dialog action rows against VCL default button updates, including Delete Contents, and test focus transitions without changing commands.
    - Out of scope: unrelated refactors not required for "Match Calc dialog response highlighting to keyboard focus".
  Plan: "Use shared office dialog action styling to reflect the focused push button when a default exists. Preserve the original default outside the row and avoid overriding danger buttons. Confirm response behavior and rendering in targeted Calc Chrome scenarios."
  Verify Steps: "Compare ImplDlgCtrlUpdateDefButton against computed button colors in Chrome. Run focused Calc dialog tests on compact and desktop viewports, Vite build, scoped lint, TypeScript, formatting and git diff checks."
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

Match Calc dialog response highlighting to keyboard focus

Audit connected Calc dialog action rows against VCL default button updates, including Delete Contents, and test focus transitions without changing commands.

## Scope

- In scope: Audit connected Calc dialog action rows against VCL default button updates, including Delete Contents, and test focus transitions without changing commands.
- Out of scope: unrelated refactors not required for "Match Calc dialog response highlighting to keyboard focus".

## Plan

Use shared office dialog action styling to reflect the focused push button when a default exists. Preserve the original default outside the row and avoid overriding danger buttons. Confirm response behavior and rendering in targeted Calc Chrome scenarios.

## Verify Steps

Compare ImplDlgCtrlUpdateDefButton against computed button colors in Chrome. Run focused Calc dialog tests on compact and desktop viewports, Vite build, scoped lint, TypeScript, formatting and git diff checks.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings

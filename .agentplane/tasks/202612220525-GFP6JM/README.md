---
id: "202612220525-GFP6JM"
title: "Check Space handling in Writer and Calc menus"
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
  updated_at: "2026-12-22T05:26:05.998Z"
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
    body: "Start: compare Space activation in Writer and Calc menus with upstream VCL."
events:
  -
    type: "status"
    at: "2026-12-22T05:26:06.384Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: compare Space activation in Writer and Calc menus with upstream VCL."
doc_version: 3
doc_updated_at: "2026-12-22T05:26:06.384Z"
doc_updated_by: "CODER"
description: "Compare VCL menu keyboard handling with top-level triggers and open menus, including browser click synthesis."
sections:
  Summary: |-
    Check Space handling in Writer and Calc menus

    Compare VCL menu keyboard handling with top-level triggers and open menus, including browser click synthesis.
  Scope: |-
    - In scope: Compare VCL menu keyboard handling with top-level triggers and open menus, including browser click synthesis.
    - Out of scope: unrelated refactors not required for "Check Space handling in Writer and Calc menus".
  Plan: "Compare Space with upstream menu bar and floating menu handling, reproduce mismatches, correct connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior."
  Verify Steps: "Trace VCL Space and Return handling. Run targeted menu tests and Chrome checks in both editors, scoped lint, types and whitespace."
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

Check Space handling in Writer and Calc menus

Compare VCL menu keyboard handling with top-level triggers and open menus, including browser click synthesis.

## Scope

- In scope: Compare VCL menu keyboard handling with top-level triggers and open menus, including browser click synthesis.
- Out of scope: unrelated refactors not required for "Check Space handling in Writer and Calc menus".

## Plan

Compare Space with upstream menu bar and floating menu handling, reproduce mismatches, correct connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior.

## Verify Steps

Trace VCL Space and Return handling. Run targeted menu tests and Chrome checks in both editors, scoped lint, types and whitespace.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings

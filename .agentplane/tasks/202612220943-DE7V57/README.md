---
id: "202612220943-DE7V57"
title: "Audit Calc hidden row and column cursor travel"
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
  updated_at: "2026-12-22T09:43:24.987Z"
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
    body: "Start: compare hidden-axis travel and selection with ScTabView."
events:
  -
    type: "status"
    at: "2026-12-22T09:43:25.346Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: compare hidden-axis travel and selection with ScTabView."
doc_version: 3
doc_updated_at: "2026-12-22T09:43:25.346Z"
doc_updated_by: "CODER"
description: "Trace Calc movement and selection with hidden dimensions and merged cells against ScTabView. Correct connected navigation only."
sections:
  Summary: |-
    Audit Calc hidden row and column cursor travel

    Trace Calc movement and selection with hidden dimensions and merged cells against ScTabView. Correct connected navigation only.
  Scope: |-
    - In scope: Trace Calc movement and selection with hidden dimensions and merged cells against ScTabView. Correct connected navigation only.
    - Out of scope: unrelated refactors not required for "Audit Calc hidden row and column cursor travel".
  Plan: "Compare hidden-axis travel and selection with ScTabView, reproduce differences, fix connected behavior and verify using focused regressions. Preserve dialog, open and save behavior."
  Verify Steps: "Trace native ScTabView movement. Run targeted Calc tests and Chrome checks, scoped lint, types and whitespace."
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

Audit Calc hidden row and column cursor travel

Trace Calc movement and selection with hidden dimensions and merged cells against ScTabView. Correct connected navigation only.

## Scope

- In scope: Trace Calc movement and selection with hidden dimensions and merged cells against ScTabView. Correct connected navigation only.
- Out of scope: unrelated refactors not required for "Audit Calc hidden row and column cursor travel".

## Plan

Compare hidden-axis travel and selection with ScTabView, reproduce differences, fix connected behavior and verify using focused regressions. Preserve dialog, open and save behavior.

## Verify Steps

Trace native ScTabView movement. Run targeted Calc tests and Chrome checks, scoped lint, types and whitespace.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings

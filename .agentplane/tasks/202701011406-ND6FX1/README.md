---
id: "202701011406-ND6FX1"
title: "Audit Calc context menu targeting on merged cells"
status: "DOING"
priority: "med"
owner: "CODER"
revision: 6
origin:
  system: "manual"
depends_on: []
tags:
  - "code"
verify: []
plan_approval:
  state: "approved"
  updated_at: "2027-01-01T14:07:07.962Z"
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
    body: "Start: Verify preserved marks, cursor changes and draft commitment over merged cells. Fix proven differences and check focused regression cases."
events:
  -
    type: "status"
    at: "2027-01-01T14:07:08.325Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Verify preserved marks, cursor changes and draft commitment over merged cells. Fix proven differences and check focused regression cases."
doc_version: 3
doc_updated_at: "2027-01-01T14:07:08.325Z"
doc_updated_by: "CODER"
description: "Compare right clicks on merged cells within and outside selections against pinned Calc, including scrolled panes. Correct demonstrated targeting or selection mismatches."
sections:
  Summary: |-
    Audit Calc context menu targeting on merged cells

    Compare right clicks on merged cells within and outside selections against pinned Calc, including scrolled panes. Correct demonstrated targeting or selection mismatches.
  Scope: "Existing Calc context menu selection, merged cell hit testing and ending edits when right clicking outside the active editor."
  Plan: "Verify preserved marks, cursor changes and draft commitment over merged cells. Fix proven differences and check focused regression cases."
  Verify Steps: "Compare native ScGridWindow::SelectForContextMenu. Focused Chrome, Calc Vitest, build, scoped TypeScript, lint, format and diff checks."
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

Audit Calc context menu targeting on merged cells

Compare right clicks on merged cells within and outside selections against pinned Calc, including scrolled panes. Correct demonstrated targeting or selection mismatches.

## Scope

Existing Calc context menu selection, merged cell hit testing and ending edits when right clicking outside the active editor.

## Plan

Verify preserved marks, cursor changes and draft commitment over merged cells. Fix proven differences and check focused regression cases.

## Verify Steps

Compare native ScGridWindow::SelectForContextMenu. Focused Chrome, Calc Vitest, build, scoped TypeScript, lint, format and diff checks.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings

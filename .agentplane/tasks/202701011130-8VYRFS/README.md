---
id: "202701011130-8VYRFS"
title: "Check Writer table keyboard travel during and after composition"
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
  updated_at: "2027-01-01T11:30:44.237Z"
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
    body: "Start: Compare keyboard travel across Writer table composition boundaries and verify with focused tests."
events:
  -
    type: "status"
    at: "2027-01-01T11:30:44.599Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Compare keyboard travel across Writer table composition boundaries and verify with focused tests."
doc_version: 3
doc_updated_at: "2027-01-01T11:30:44.599Z"
doc_updated_by: "CODER"
description: "Compare active IME key handling against native Writer, test arrow and selection ownership in existing table editing and correct verified drift."
sections:
  Summary: |-
    Check Writer table keyboard travel during and after composition

    Compare active IME key handling against native Writer, test arrow and selection ownership in existing table editing and correct verified drift.
  Scope: "Writer browser editor keyboard handling and targeted Writer viewport regression coverage. No new commands."
  Plan: "Inspect native keyboard and extended input ownership, reproduce candidate and post-commit travel in table cells, correct verified discrepancies, run targeted checks and record results."
  Verify Steps: "Compare pinned Writer extended input and keyboard routing. Build Office with Vite, run focused Chrome Writer IME and selection checks and targeted Writer unit suites. Check scoped TypeScript, ESLint, Prettier and git diff --check."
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

Check Writer table keyboard travel during and after composition

Compare active IME key handling against native Writer, test arrow and selection ownership in existing table editing and correct verified drift.

## Scope

Writer browser editor keyboard handling and targeted Writer viewport regression coverage. No new commands.

## Plan

Inspect native keyboard and extended input ownership, reproduce candidate and post-commit travel in table cells, correct verified discrepancies, run targeted checks and record results.

## Verify Steps

Compare pinned Writer extended input and keyboard routing. Build Office with Vite, run focused Chrome Writer IME and selection checks and targeted Writer unit suites. Check scoped TypeScript, ESLint, Prettier and git diff --check.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings

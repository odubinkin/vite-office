---
id: "202612221017-V122QW"
title: "Run complete office test suite and repair failures"
status: "DOING"
priority: "high"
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
  updated_at: "2026-12-22T10:17:51.509Z"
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
    body: "Start: run all four suite stages and repair failures."
events:
  -
    type: "status"
    at: "2026-12-22T10:17:51.892Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: run all four suite stages and repair failures."
doc_version: 3
doc_updated_at: "2026-12-22T10:17:51.892Z"
doc_updated_by: "CODER"
description: "Run all application, inventory, tooling and browser suites after UI parity changes. Fix failures, verify repairs and report remaining evidence."
sections:
  Summary: |-
    Run complete office test suite and repair failures

    Run all application, inventory, tooling and browser suites after UI parity changes. Fix failures, verify repairs and report remaining evidence.
  Scope: |-
    - In scope: Run all application, inventory, tooling and browser suites after UI parity changes. Fix failures, verify repairs and report remaining evidence.
    - Out of scope: unrelated refactors not required for "Run complete office test suite and repair failures".
  Plan: "User requests complete test execution and fixes before pausing goal. Run all application coverage, inventory, tooling and browser tests, reproduce failures, repair root causes and rerun affected checks. Retain all coverage gates and intended dialog and file behavior."
  Verify Steps: "Run npm run test:all, run any skipped stages individually, diagnose failures, verify fixes against affected suites and recheck the full results. Check types, scoped lint and whitespace for changes."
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

Run complete office test suite and repair failures

Run all application, inventory, tooling and browser suites after UI parity changes. Fix failures, verify repairs and report remaining evidence.

## Scope

- In scope: Run all application, inventory, tooling and browser suites after UI parity changes. Fix failures, verify repairs and report remaining evidence.
- Out of scope: unrelated refactors not required for "Run complete office test suite and repair failures".

## Plan

User requests complete test execution and fixes before pausing goal. Run all application coverage, inventory, tooling and browser tests, reproduce failures, repair root causes and rerun affected checks. Retain all coverage gates and intended dialog and file behavior.

## Verify Steps

Run npm run test:all, run any skipped stages individually, diagnose failures, verify fixes against affected suites and recheck the full results. Check types, scoped lint and whitespace for changes.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings

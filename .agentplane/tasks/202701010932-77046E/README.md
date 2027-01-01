---
id: "202701010932-77046E"
title: "Match Calc selection list keyboard travel to VCL"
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
  updated_at: "2027-01-01T09:32:55.060Z"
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
    body: "Start: Compare Calc popup keys with ScFilterListBox and SvImpLBox, fix unchanged boundary and modifier handling, and verify selection, input and grid focus."
events:
  -
    type: "status"
    at: "2027-01-01T09:32:55.421Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Compare Calc popup keys with ScFilterListBox and SvImpLBox, fix unchanged boundary and modifier handling, and verify selection, input and grid focus."
doc_version: 3
doc_updated_at: "2027-01-01T09:32:55.421Z"
doc_updated_by: "CODER"
description: "Keep the cursor independent of selection on unchanged Home, End and page edges. Ignore Alt-modified activation and list navigation while preserving the Calc grid and popup state."
sections:
  Summary: |-
    Match Calc selection list keyboard travel to VCL

    Keep the cursor independent of selection on unchanged Home, End and page edges. Ignore Alt-modified activation and list navigation while preserving the Calc grid and popup state.
  Scope: |-
    - In scope: Keep the cursor independent of selection on unchanged Home, End and page edges. Ignore Alt-modified activation and list navigation while preserving the Calc grid and popup state.
    - Out of scope: unrelated refactors not required for "Match Calc selection list keyboard travel to VCL".
  Plan: "Compare Calc popup keys with ScFilterListBox and SvImpLBox, fix unchanged boundary and modifier handling, and verify selection, input and grid focus."
  Verify Steps: "Reproduce unchanged boundary and Alt-modified list keys, verify tentative choice and activation in focused Calc unit tests and Chrome, build, scoped TypeScript, lint and diff checks."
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

Match Calc selection list keyboard travel to VCL

Keep the cursor independent of selection on unchanged Home, End and page edges. Ignore Alt-modified activation and list navigation while preserving the Calc grid and popup state.

## Scope

- In scope: Keep the cursor independent of selection on unchanged Home, End and page edges. Ignore Alt-modified activation and list navigation while preserving the Calc grid and popup state.
- Out of scope: unrelated refactors not required for "Match Calc selection list keyboard travel to VCL".

## Plan

Compare Calc popup keys with ScFilterListBox and SvImpLBox, fix unchanged boundary and modifier handling, and verify selection, input and grid focus.

## Verify Steps

Reproduce unchanged boundary and Alt-modified list keys, verify tentative choice and activation in focused Calc unit tests and Chrome, build, scoped TypeScript, lint and diff checks.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings

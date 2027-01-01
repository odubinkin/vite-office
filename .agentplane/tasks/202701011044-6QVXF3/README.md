---
id: "202701011044-6QVXF3"
title: "Keep Calc on the current sheet when a hidden sheet name is entered"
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
  updated_at: "2027-01-01T10:44:48.156Z"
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
    body: "Start: Reproduce hidden sheet fallback via Name Box, compare native SID_CURRENTCELL, reject hidden sheet names before selecting a tab, verify error, selection and visible sheet travel and commit."
events:
  -
    type: "status"
    at: "2027-01-01T10:44:48.518Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Reproduce hidden sheet fallback via Name Box, compare native SID_CURRENTCELL, reject hidden sheet names before selecting a tab, verify error, selection and visible sheet travel and commit."
doc_version: 3
doc_updated_at: "2027-01-01T10:44:48.518Z"
doc_updated_by: "CODER"
description: "Match SID_CURRENTCELL hidden sheet diagnostics and preserve the active tab, range and navigation on direct sheet-name jumps."
sections:
  Summary: |-
    Keep Calc on the current sheet when a hidden sheet name is entered

    Match SID_CURRENTCELL hidden sheet diagnostics and preserve the active tab, range and navigation on direct sheet-name jumps.
  Scope: |-
    - In scope: Match SID_CURRENTCELL hidden sheet diagnostics and preserve the active tab, range and navigation on direct sheet-name jumps.
    - Out of scope: unrelated refactors not required for "Keep Calc on the current sheet when a hidden sheet name is entered".
  Plan: "Reproduce hidden sheet fallback via Name Box, compare native SID_CURRENTCELL, reject hidden sheet names before selecting a tab, verify error, selection and visible sheet travel and commit."
  Verify Steps: "Run focused Name Box Chrome scenarios, Calc controller and tab navigation tests, Vite build, scoped TypeScript, lint, formatting and diff checks."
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

Keep Calc on the current sheet when a hidden sheet name is entered

Match SID_CURRENTCELL hidden sheet diagnostics and preserve the active tab, range and navigation on direct sheet-name jumps.

## Scope

- In scope: Match SID_CURRENTCELL hidden sheet diagnostics and preserve the active tab, range and navigation on direct sheet-name jumps.
- Out of scope: unrelated refactors not required for "Keep Calc on the current sheet when a hidden sheet name is entered".

## Plan

Reproduce hidden sheet fallback via Name Box, compare native SID_CURRENTCELL, reject hidden sheet names before selecting a tab, verify error, selection and visible sheet travel and commit.

## Verify Steps

Run focused Name Box Chrome scenarios, Calc controller and tab navigation tests, Vite build, scoped TypeScript, lint, formatting and diff checks.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings

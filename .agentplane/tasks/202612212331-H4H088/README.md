---
id: "202612212331-H4H088"
title: "Audit Calc search navigation and viewport alignment"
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
  updated_at: "2026-12-21T23:32:04.322Z"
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
    body: "Start: inspect Calc search result navigation and visible grid alignment."
events:
  -
    type: "status"
    at: "2026-12-21T23:32:04.680Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: inspect Calc search result navigation and visible grid alignment."
doc_version: 3
doc_updated_at: "2026-12-21T23:32:04.680Z"
doc_updated_by: "CODER"
description: "Trace connected Calc search, repeat and selection behavior against upstream. Correct grid focus and viewport mismatches without changing dialog design or file commands."
sections:
  Summary: |-
    Audit Calc search navigation and viewport alignment

    Trace connected Calc search, repeat and selection behavior against upstream. Correct grid focus and viewport mismatches without changing dialog design or file commands.
  Scope: |-
    - In scope: Trace connected Calc search, repeat and selection behavior against upstream. Correct grid focus and viewport mismatches without changing dialog design or file commands.
    - Out of scope: unrelated refactors not required for "Audit Calc search navigation and viewport alignment".
  Plan: "Check Calc search result navigation and visible grid alignment against upstream, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior."
  Verify Steps: "Trace Calc search and repeat handlers and ScTabView alignment. Run targeted Calc search unit and browser checks. Run scoped lint, typecheck and whitespace validation."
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

Audit Calc search navigation and viewport alignment

Trace connected Calc search, repeat and selection behavior against upstream. Correct grid focus and viewport mismatches without changing dialog design or file commands.

## Scope

- In scope: Trace connected Calc search, repeat and selection behavior against upstream. Correct grid focus and viewport mismatches without changing dialog design or file commands.
- Out of scope: unrelated refactors not required for "Audit Calc search navigation and viewport alignment".

## Plan

Check Calc search result navigation and visible grid alignment against upstream, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior.

## Verify Steps

Trace Calc search and repeat handlers and ScTabView alignment. Run targeted Calc search unit and browser checks. Run scoped lint, typecheck and whitespace validation.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings

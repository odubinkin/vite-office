---
id: "202612030855-4KTZAJ"
title: "Connect Calc formula completion and argument tips"
status: "DOING"
priority: "med"
owner: "CODER"
revision: 5
origin:
  system: "manual"
depends_on: []
tags:
  - "calc"
  - "code"
  - "frontend"
task_kind: "code"
mutation_scope: "code"
verify: []
plan_approval:
  state: "approved"
  updated_at: "2026-12-03T08:56:33.447Z"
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
    body: "Start: wire native formula suggestions, candidate navigation and signature tips to Calc input."
events:
  -
    type: "status"
    at: "2026-12-03T08:56:33.839Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: wire native formula suggestions, candidate navigation and signature tips to Calc input."
doc_version: 3
doc_updated_at: "2026-12-03T08:56:33.839Z"
doc_updated_by: "CODER"
description: "Connect supported Calc opcode and workbook names to the original function completion and signature tips in the shared browser input handler."
sections:
  Summary: |-
    Connect Calc formula completion and argument tips

    Connect supported Calc opcode and workbook names to the original function completion and signature tips in the shared browser input handler.
  Scope: |-
    - In scope: Connect supported Calc opcode and workbook names to the original function completion and signature tips in the shared browser input handler.
    - Out of scope: unrelated refactors not required for "Connect Calc formula completion and argument tips".
  Plan: "Port Calc function and name completion for the represented formula grammar, sourcing English function descriptions and argument signatures from the pinned resources. Include workbook range, database and label names, original recent function priority, quote and cursor admission, function/name acceptance and parentheses, Control+Tab, and argument tips in both edit surfaces. Preserve formula-reference and manual-preview owners, document source anomalies and verify with focused tests and Chromium."
  Verify Steps: |-
    1. Run focused Calc formula completion, AutoInput, input mode, reference pointing and named range tests.
    2. Exercise actual completion and argument selection in the mounted worksheet and input line, including Chromium keyboard entry.
    3. Run office typechecking, scoped lint, format, JSDoc, source boundaries, size, provenance and git diff checks.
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

Connect Calc formula completion and argument tips

Connect supported Calc opcode and workbook names to the original function completion and signature tips in the shared browser input handler.

## Scope

- In scope: Connect supported Calc opcode and workbook names to the original function completion and signature tips in the shared browser input handler.
- Out of scope: unrelated refactors not required for "Connect Calc formula completion and argument tips".

## Plan

Port Calc function and name completion for the represented formula grammar, sourcing English function descriptions and argument signatures from the pinned resources. Include workbook range, database and label names, original recent function priority, quote and cursor admission, function/name acceptance and parentheses, Control+Tab, and argument tips in both edit surfaces. Preserve formula-reference and manual-preview owners, document source anomalies and verify with focused tests and Chromium.

## Verify Steps

1. Run focused Calc formula completion, AutoInput, input mode, reference pointing and named range tests.
2. Exercise actual completion and argument selection in the mounted worksheet and input line, including Chromium keyboard entry.
3. Run office typechecking, scoped lint, format, JSDoc, source boundaries, size, provenance and git diff checks.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings

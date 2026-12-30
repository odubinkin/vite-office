---
id: "202612300046-DQ5Q96"
title: "Match VCL default dialog activation from radio choices"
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
  updated_at: "2026-12-30T00:47:09.291Z"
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
    body: "Start: Check VCL default response from a radio choice and restore press and release behavior in shared Calc dialogs."
events:
  -
    type: "status"
    at: "2026-12-30T00:47:09.649Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Check VCL default response from a radio choice and restore press and release behavior in shared Calc dialogs."
doc_version: 3
doc_updated_at: "2026-12-30T00:47:09.649Z"
doc_updated_by: "CODER"
description: "Review Enter and default responses in connected Calc dialogs against pinned VCL. Cover resulting sheet operations and focus with targeted browser tests."
sections:
  Summary: |-
    Match VCL default dialog activation from radio choices

    Review Enter and default responses in connected Calc dialogs against pinned VCL. Cover resulting sheet operations and focus with targeted browser tests.
  Scope: "Existing VCL keyboard hook, Calc cell shift, group, merge and sheet insertion forms using shared dialog travel, and Calc dialog browser tests."
  Plan: "Match Enter from native radio inputs to the enabled default response. Reuse held state and cancellation, preserve field and button editing. Verify acceptance and focus with a reversible sheet operation."
  Verify Steps: "Compare pinned ImplDlgCtrl press, release and cancellation. Run targeted Calc dialog Chrome scenarios, Calc structural units, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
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

Match VCL default dialog activation from radio choices

Review Enter and default responses in connected Calc dialogs against pinned VCL. Cover resulting sheet operations and focus with targeted browser tests.

## Scope

Existing VCL keyboard hook, Calc cell shift, group, merge and sheet insertion forms using shared dialog travel, and Calc dialog browser tests.

## Plan

Match Enter from native radio inputs to the enabled default response. Reuse held state and cancellation, preserve field and button editing. Verify acceptance and focus with a reversible sheet operation.

## Verify Steps

Compare pinned ImplDlgCtrl press, release and cancellation. Run targeted Calc dialog Chrome scenarios, Calc structural units, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings

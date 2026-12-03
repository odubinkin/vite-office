---
id: "202612030633-2H4MJJ"
title: "Connect Calc filtered rectangular clipboard copy and paste"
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
  updated_at: "2026-12-03T06:33:47.606Z"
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
    body: "Start: Port the pinned filtered rectangular clipboard source and destination behavior through the represented browser commands."
events:
  -
    type: "status"
    at: "2026-12-03T06:33:47.990Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Port the pinned filtered rectangular clipboard source and destination behavior through the represented browser commands."
doc_version: 3
doc_updated_at: "2026-12-03T06:33:47.990Z"
doc_updated_by: "CODER"
description: "Use native filtered row segments and destination marks in Calc Copy, Paste and Paste Special, with transpose, confirmations and history."
sections:
  Summary: |-
    Connect Calc filtered rectangular clipboard copy and paste

    Use native filtered row segments and destination marks in Calc Copy, Paste and Paste Special, with transpose, confirmations and history.
  Scope: |-
    - In scope: Use native filtered row segments and destination marks in Calc Copy, Paste and Paste Special, with transpose, confirmations and history.
    - Out of scope: unrelated refactors not required for "Connect Calc filtered rectangular clipboard copy and paste".
  Plan: "Compare pinned ScViewFunc copy/paste, ScDocument clipboard and transpose with native tests. Capture filtered source metadata and export visible rows. Share native filtered destination range planning across browser confirmation and ScViewFunc paste, keeping the native tail fit and history scopes. Exercise regular paste, Paste Special, transpose, skip-empty, marks and history. Scope: Calc clipboard browser workbench and workflows, ScViewData/ScViewUtil and clipboard-view helpers, clipboard transfer, clipboard document and table source partitions, focused Calc tests, and their Calc registry/provenance and suspected upstream issue records."
  Verify Steps: |-
    1. Run targeted filtered Rectangular Copy and Paste, clipboard, transpose, filter selection and reference tests with one worker.
    2. Exercise filtered Copy and Paste history through the Chromium clipboard.
    3. Verify typecheck, scoped lint/format/JSDoc, module boundaries, file size, upstream registry/provenance and git diff.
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

Connect Calc filtered rectangular clipboard copy and paste

Use native filtered row segments and destination marks in Calc Copy, Paste and Paste Special, with transpose, confirmations and history.

## Scope

- In scope: Use native filtered row segments and destination marks in Calc Copy, Paste and Paste Special, with transpose, confirmations and history.
- Out of scope: unrelated refactors not required for "Connect Calc filtered rectangular clipboard copy and paste".

## Plan

Compare pinned ScViewFunc copy/paste, ScDocument clipboard and transpose with native tests. Capture filtered source metadata and export visible rows. Share native filtered destination range planning across browser confirmation and ScViewFunc paste, keeping the native tail fit and history scopes. Exercise regular paste, Paste Special, transpose, skip-empty, marks and history. Scope: Calc clipboard browser workbench and workflows, ScViewData/ScViewUtil and clipboard-view helpers, clipboard transfer, clipboard document and table source partitions, focused Calc tests, and their Calc registry/provenance and suspected upstream issue records.

## Verify Steps

1. Run targeted filtered Rectangular Copy and Paste, clipboard, transpose, filter selection and reference tests with one worker.
2. Exercise filtered Copy and Paste history through the Chromium clipboard.
3. Verify typecheck, scoped lint/format/JSDoc, module boundaries, file size, upstream registry/provenance and git diff.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings

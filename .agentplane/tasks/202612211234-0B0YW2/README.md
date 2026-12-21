---
id: "202612211234-0B0YW2"
title: "Audit Writer viewport ownership during edits and manual scrolling"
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
  updated_at: "2026-12-21T12:34:57.717Z"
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
    body: "Start: inspect Writer viewport ownership during editing and manual scroll."
events:
  -
    type: "status"
    at: "2026-12-21T12:34:58.099Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: inspect Writer viewport ownership during editing and manual scroll."
doc_version: 3
doc_updated_at: "2026-12-21T12:34:58.099Z"
doc_updated_by: "CODER"
description: "Revisit connected Writer body and table viewport behavior after manual scrolling, formatting and selection changes. Compare native scrolling decisions and fix verified mismatches without changing file or dialog behavior."
sections:
  Summary: |-
    Audit Writer viewport ownership during edits and manual scrolling

    Revisit connected Writer body and table viewport behavior after manual scrolling, formatting and selection changes. Compare native scrolling decisions and fix verified mismatches without changing file or dialog behavior.
  Scope: |-
    - In scope: Revisit connected Writer body and table viewport behavior after manual scrolling, formatting and selection changes. Compare native scrolling decisions and fix verified mismatches without changing file or dialog behavior.
    - Out of scope: unrelated refactors not required for "Audit Writer viewport ownership during edits and manual scrolling".
  Plan: "Check manual scrolling, formatting and cursor reveal in long documents and tables against native Writer, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior."
  Verify Steps: "Trace Writer view scrolling and caret visibility. Run targeted Writer unit and browser checks. Run scoped lint, typecheck and whitespace validation."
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

Audit Writer viewport ownership during edits and manual scrolling

Revisit connected Writer body and table viewport behavior after manual scrolling, formatting and selection changes. Compare native scrolling decisions and fix verified mismatches without changing file or dialog behavior.

## Scope

- In scope: Revisit connected Writer body and table viewport behavior after manual scrolling, formatting and selection changes. Compare native scrolling decisions and fix verified mismatches without changing file or dialog behavior.
- Out of scope: unrelated refactors not required for "Audit Writer viewport ownership during edits and manual scrolling".

## Plan

Check manual scrolling, formatting and cursor reveal in long documents and tables against native Writer, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior.

## Verify Steps

Trace Writer view scrolling and caret visibility. Run targeted Writer unit and browser checks. Run scoped lint, typecheck and whitespace validation.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings

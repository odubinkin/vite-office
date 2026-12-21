---
id: "202612212131-XQ3A36"
title: "Check Writer directional table travel across spans"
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
  updated_at: "2026-12-21T21:31:42.018Z"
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
    body: "Start: inspect Writer vertical and RTL table arrow navigation and selection across spans."
events:
  -
    type: "status"
    at: "2026-12-21T21:31:42.380Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: inspect Writer vertical and RTL table arrow navigation and selection across spans."
doc_version: 3
doc_updated_at: "2026-12-21T21:31:42.380Z"
doc_updated_by: "CODER"
description: "Review the existing Writer arrow and Shift navigation for vertical text and right-to-left tables, including merged cells, against LibreOffice and address confirmed differences."
sections:
  Summary: |-
    Check Writer directional table travel across spans

    Review the existing Writer arrow and Shift navigation for vertical text and right-to-left tables, including merged cells, against LibreOffice and address confirmed differences.
  Scope: |-
    - In scope: Review the existing Writer arrow and Shift navigation for vertical text and right-to-left tables, including merged cells, against LibreOffice and address confirmed differences.
    - Out of scope: unrelated refactors not required for "Check Writer directional table travel across spans".
  Plan: "Check Writer vertical and RTL table arrow navigation and selection across spans against upstream, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior."
  Verify Steps: "Trace SwEditWin key direction mapping, SwCursor and table frame layout. Run targeted Writer directional table travel and merged cell browser cases. Run scoped lint, typecheck and whitespace validation."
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

Check Writer directional table travel across spans

Review the existing Writer arrow and Shift navigation for vertical text and right-to-left tables, including merged cells, against LibreOffice and address confirmed differences.

## Scope

- In scope: Review the existing Writer arrow and Shift navigation for vertical text and right-to-left tables, including merged cells, against LibreOffice and address confirmed differences.
- Out of scope: unrelated refactors not required for "Check Writer directional table travel across spans".

## Plan

Check Writer vertical and RTL table arrow navigation and selection across spans against upstream, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior.

## Verify Steps

Trace SwEditWin key direction mapping, SwCursor and table frame layout. Run targeted Writer directional table travel and merged cell browser cases. Run scoped lint, typecheck and whitespace validation.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings

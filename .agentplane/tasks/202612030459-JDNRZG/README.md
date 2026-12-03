---
id: "202612030459-JDNRZG"
title: "Connect Calc partial-matrix clipboard copy and paste"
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
verify: []
plan_approval:
  state: "approved"
  updated_at: "2026-12-03T04:59:44.558Z"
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
    body: "Start: connect native partial matrix clipboard ranges to the worksheet copy and paste workflows."
events:
  -
    type: "status"
    at: "2026-12-03T04:59:44.926Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: connect native partial matrix clipboard ranges to the worksheet copy and paste workflows."
doc_version: 3
doc_updated_at: "2026-12-03T04:59:44.926Z"
doc_updated_by: "CODER"
description: "Connect the existing ScClipParam matrix-range metadata to worksheet copy, ordinary owned paste, the Paste Special dialog, and history. Follow the pinned ScViewFunc and ScClipUtil behavior for source and destination fragments and reuse native cell and range services."
sections:
  Summary: |-
    Connect Calc partial-matrix clipboard copy and paste

    Connect the existing ScClipParam matrix-range metadata to worksheet copy, ordinary owned paste, the Paste Special dialog, and history. Follow the pinned ScViewFunc and ScClipUtil behavior for source and destination fragments and reuse native cell and range services.
  Scope: |-
    - In scope: Connect the existing ScClipParam matrix-range metadata to worksheet copy, ordinary owned paste, the Paste Special dialog, and history. Follow the pinned ScViewFunc and ScClipUtil behavior for source and destination fragments and reuse native cell and range services.
    - Out of scope: unrelated refactors not required for "Connect Calc partial-matrix clipboard copy and paste".
  Plan: "Classify partial array copy using ScClipParam origin/non-origin ranges. Connect native grouped paste, relative formula reconstruction, destination matrix checks, overwrite confirmation, and value-only Paste Special. Port supported source clipboard regressions."
  Verify Steps: |-
    1. Run targeted worksheet clipboard, matrix, history and clipboard core tests.
    2. Exercise origin-only clipboard copy and regular/special paste in Chromium.
    3. Run typecheck, scoped lint/format/JSDoc, boundaries, file size and provenance/registry checks.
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

Connect Calc partial-matrix clipboard copy and paste

Connect the existing ScClipParam matrix-range metadata to worksheet copy, ordinary owned paste, the Paste Special dialog, and history. Follow the pinned ScViewFunc and ScClipUtil behavior for source and destination fragments and reuse native cell and range services.

## Scope

- In scope: Connect the existing ScClipParam matrix-range metadata to worksheet copy, ordinary owned paste, the Paste Special dialog, and history. Follow the pinned ScViewFunc and ScClipUtil behavior for source and destination fragments and reuse native cell and range services.
- Out of scope: unrelated refactors not required for "Connect Calc partial-matrix clipboard copy and paste".

## Plan

Classify partial array copy using ScClipParam origin/non-origin ranges. Connect native grouped paste, relative formula reconstruction, destination matrix checks, overwrite confirmation, and value-only Paste Special. Port supported source clipboard regressions.

## Verify Steps

1. Run targeted worksheet clipboard, matrix, history and clipboard core tests.
2. Exercise origin-only clipboard copy and regular/special paste in Chromium.
3. Run typecheck, scoped lint/format/JSDoc, boundaries, file size and provenance/registry checks.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings

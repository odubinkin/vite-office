---
id: "202612071220-36DG6T"
title: "Connect Calc Clone Formatting to native attribute clipboard and grid selection"
status: "DOING"
priority: "med"
owner: "CODER"
revision: 5
origin:
  system: "manual"
depends_on: []
tags:
  - "calc"
  - "cell-format"
task_kind: "code"
mutation_scope: "code"
verify: []
plan_approval:
  state: "approved"
  updated_at: "2026-12-07T12:21:25.436Z"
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
    body: "Start: connect original Clone Formatting slot to the Calc attribute clipboard and grid pointer."
events:
  -
    type: "status"
    at: "2026-12-07T12:21:41.748Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: connect original Clone Formatting slot to the Calc attribute clipboard and grid pointer."
doc_version: 3
doc_updated_at: "2026-12-07T12:21:41.748Z"
doc_updated_by: "CODER"
description: "Wire the native FormatPaintbrush slot and toolbar to the existing cell-format clipboard, tracked worksheet selections and paste history. Preserve applies-once and persistent modes, Escape, original clipboard independence, and destination cell values and notes."
sections:
  Summary: |-
    Connect Calc Clone Formatting to native attribute clipboard and grid selection

    Wire the native FormatPaintbrush slot and toolbar to the existing cell-format clipboard, tracked worksheet selections and paste history. Preserve applies-once and persistent modes, Escape, original clipboard independence, and destination cell values and notes.
  Scope: |-
    - In scope: Wire the native FormatPaintbrush slot and toolbar to the existing cell-format clipboard, tracked worksheet selections and paste history. Preserve applies-once and persistent modes, Escape, original clipboard independence, and destination cell values and notes.
    - Out of scope: unrelated refactors not required for "Connect Calc Clone Formatting to native attribute clipboard and grid selection".
  Plan: "Use the original FormatPaintbrush slot, checked state and PersistentCopy argument from the standard toolbar. Keep an independent clipboard document on the Calc view, using the source single-range selection behavior and existing copy and attribute-only paste owners. Apply on worksheet pointer completion and preserve the original one-shot, persistent and Escape behavior. Preserve the host clipboard, protected target admission, notes, values and undo/redo. Use the original toolbar single/double click window and port the pinned tdf167042 note-preservation scenario. Verify affected formatting, clipboard, pointer and command resource suites with one worker and scoped provenance."
  Verify Steps: |-
    1. Port tdf167042 and verify slot identity and state, single and double click, persistent and one-shot pointer application, brush cancellation, protected target admission, clipboard independence, and note, value and attribute history in the mounted workspace.
    2. Run only affected clipboard, formatting, pointer and toolbar suites with one worker. Run typecheck, scoped lint and formatting, docs, Calc resources, dependencies, file-size check, scoped provenance and diff checks.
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

Connect Calc Clone Formatting to native attribute clipboard and grid selection

Wire the native FormatPaintbrush slot and toolbar to the existing cell-format clipboard, tracked worksheet selections and paste history. Preserve applies-once and persistent modes, Escape, original clipboard independence, and destination cell values and notes.

## Scope

- In scope: Wire the native FormatPaintbrush slot and toolbar to the existing cell-format clipboard, tracked worksheet selections and paste history. Preserve applies-once and persistent modes, Escape, original clipboard independence, and destination cell values and notes.
- Out of scope: unrelated refactors not required for "Connect Calc Clone Formatting to native attribute clipboard and grid selection".

## Plan

Use the original FormatPaintbrush slot, checked state and PersistentCopy argument from the standard toolbar. Keep an independent clipboard document on the Calc view, using the source single-range selection behavior and existing copy and attribute-only paste owners. Apply on worksheet pointer completion and preserve the original one-shot, persistent and Escape behavior. Preserve the host clipboard, protected target admission, notes, values and undo/redo. Use the original toolbar single/double click window and port the pinned tdf167042 note-preservation scenario. Verify affected formatting, clipboard, pointer and command resource suites with one worker and scoped provenance.

## Verify Steps

1. Port tdf167042 and verify slot identity and state, single and double click, persistent and one-shot pointer application, brush cancellation, protected target admission, clipboard independence, and note, value and attribute history in the mounted workspace.
2. Run only affected clipboard, formatting, pointer and toolbar suites with one worker. Run typecheck, scoped lint and formatting, docs, Calc resources, dependencies, file-size check, scoped provenance and diff checks.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings

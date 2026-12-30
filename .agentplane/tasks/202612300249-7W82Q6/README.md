---
id: "202612300249-7W82Q6"
title: "Keep toolbar combo editing intact through responsive reflow"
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
  updated_at: "2026-12-30T02:49:44.850Z"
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
    body: "Start: Inspect font and size editing during toolbar resize in Calc and Writer."
events:
  -
    type: "status"
    at: "2026-12-30T02:49:45.206Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Inspect font and size editing during toolbar resize in Calc and Writer."
doc_version: 3
doc_updated_at: "2026-12-30T02:49:45.206Z"
doc_updated_by: "CODER"
description: "Audit active font and size controls in Writer and Calc during width changes. Preserve editing, selection, popup and explicit accept or cancel behavior where currently lost."
sections:
  Summary: |-
    Keep toolbar combo editing intact through responsive reflow

    Audit active font and size controls in Writer and Calc during width changes. Preserve editing, selection, popup and explicit accept or cancel behavior where currently lost.
  Scope: |-
    - In scope: Audit active font and size controls in Writer and Calc during width changes. Preserve editing, selection, popup and explicit accept or cancel behavior where currently lost.
    - Out of scope: unrelated refactors not required for "Keep toolbar combo editing intact through responsive reflow".
  Plan: "Trace active toolbar combo drafts and popups during resize, reproduce defects at different viewport sizes and correct confirmed issues without expanding UI."
  Verify Steps: "Run targeted Calc and Writer Chrome toolbar scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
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

Keep toolbar combo editing intact through responsive reflow

Audit active font and size controls in Writer and Calc during width changes. Preserve editing, selection, popup and explicit accept or cancel behavior where currently lost.

## Scope

- In scope: Audit active font and size controls in Writer and Calc during width changes. Preserve editing, selection, popup and explicit accept or cancel behavior where currently lost.
- Out of scope: unrelated refactors not required for "Keep toolbar combo editing intact through responsive reflow".

## Plan

Trace active toolbar combo drafts and popups during resize, reproduce defects at different viewport sizes and correct confirmed issues without expanding UI.

## Verify Steps

Run targeted Calc and Writer Chrome toolbar scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings

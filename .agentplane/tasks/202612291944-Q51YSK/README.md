---
id: "202612291944-Q51YSK"
title: "Audit remaining office dialog surfaces and compact controls"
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
  updated_at: "2026-12-29T19:45:00.795Z"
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
    body: "Start: Audit remaining panel backgrounds. Align existing Calc structural radio dialogs with upstream mnemonics and keyboard focus using shared controls. Verify compact layout and keyboard behavior without adding commands."
events:
  -
    type: "status"
    at: "2026-12-29T19:45:01.153Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Audit remaining panel backgrounds. Align existing Calc structural radio dialogs with upstream mnemonics and keyboard focus using shared controls. Verify compact layout and keyboard behavior without adding commands."
doc_version: 3
doc_updated_at: "2026-12-29T19:45:01.153Z"
doc_updated_by: "CODER"
description: "Check existing dialog implementations against shared office styling and pinned UI behavior. Correct confirmed rendering or interaction defects with focused regressions."
sections:
  Summary: |-
    Audit remaining office dialog surfaces and compact controls

    Check existing dialog implementations against shared office styling and pinned UI behavior. Correct confirmed rendering or interaction defects with focused regressions.
  Scope: |-
    - In scope: Check existing dialog implementations against shared office styling and pinned UI behavior. Correct confirmed rendering or interaction defects with focused regressions.
    - Out of scope: unrelated refactors not required for "Audit remaining office dialog surfaces and compact controls".
  Plan: "Audit remaining panel backgrounds. Align existing Calc structural radio dialogs with upstream mnemonics and keyboard focus using shared controls. Verify compact layout and keyboard behavior without adding commands."
  Verify Steps: "Compare shared panel styles and pinned Calc dialog resources. Run focused Calc unit and Chrome checks covering cell shift, grouping, merge and keyboard travel, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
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

Audit remaining office dialog surfaces and compact controls

Check existing dialog implementations against shared office styling and pinned UI behavior. Correct confirmed rendering or interaction defects with focused regressions.

## Scope

- In scope: Check existing dialog implementations against shared office styling and pinned UI behavior. Correct confirmed rendering or interaction defects with focused regressions.
- Out of scope: unrelated refactors not required for "Audit remaining office dialog surfaces and compact controls".

## Plan

Audit remaining panel backgrounds. Align existing Calc structural radio dialogs with upstream mnemonics and keyboard focus using shared controls. Verify compact layout and keyboard behavior without adding commands.

## Verify Steps

Compare shared panel styles and pinned Calc dialog resources. Run focused Calc unit and Chrome checks covering cell shift, grouping, merge and keyboard travel, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings

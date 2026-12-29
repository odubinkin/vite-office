---
id: "202612291840-FG79JV"
title: "Align shared New Style warnings and modal keyboard behavior"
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
  updated_at: "2026-12-29T18:41:37.990Z"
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
    body: "Start: Apply shared opaque panel and action styling to New Style alerts. Match default responses, keyboard activation and focus restoration in Calc and Writer. Check reserved names and user style overwrite paths."
events:
  -
    type: "status"
    at: "2026-12-29T18:41:38.345Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Apply shared opaque panel and action styling to New Style alerts. Match default responses, keyboard activation and focus restoration in Calc and Writer. Check reserved names and user style overwrite paths."
doc_version: 3
doc_updated_at: "2026-12-29T18:41:38.345Z"
doc_updated_by: "CODER"
description: "Check the existing style name warnings against pinned Sfx behavior, align panels with shared dialog styling and verify compact layout and focus."
sections:
  Summary: |-
    Align shared New Style warnings and modal keyboard behavior

    Check the existing style name warnings against pinned Sfx behavior, align panels with shared dialog styling and verify compact layout and focus.
  Scope: |-
    - In scope: Check the existing style name warnings against pinned Sfx behavior, align panels with shared dialog styling and verify compact layout and focus.
    - Out of scope: unrelated refactors not required for "Align shared New Style warnings and modal keyboard behavior".
  Plan: "Apply shared opaque panel and action styling to New Style alerts. Match default responses, keyboard activation and focus restoration in Calc and Writer. Check reserved names and user style overwrite paths."
  Verify Steps: "Compare pinned SfxNewStyleDlg and VCL YesNo defaults. Run targeted shared and Calc style tests, Chrome checks for compact and desktop warnings, ESLint, Prettier and git diff --check."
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

Align shared New Style warnings and modal keyboard behavior

Check the existing style name warnings against pinned Sfx behavior, align panels with shared dialog styling and verify compact layout and focus.

## Scope

- In scope: Check the existing style name warnings against pinned Sfx behavior, align panels with shared dialog styling and verify compact layout and focus.
- Out of scope: unrelated refactors not required for "Align shared New Style warnings and modal keyboard behavior".

## Plan

Apply shared opaque panel and action styling to New Style alerts. Match default responses, keyboard activation and focus restoration in Calc and Writer. Check reserved names and user style overwrite paths.

## Verify Steps

Compare pinned SfxNewStyleDlg and VCL YesNo defaults. Run targeted shared and Calc style tests, Chrome checks for compact and desktop warnings, ESLint, Prettier and git diff --check.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings

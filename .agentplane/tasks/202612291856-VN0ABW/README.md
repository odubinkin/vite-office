---
id: "202612291856-VN0ABW"
title: "Align shared Numbers format code action buttons with CUI"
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
  updated_at: "2026-12-29T18:57:01.915Z"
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
    body: "Start: Use existing pinned glyphs for the shared format code buttons, restore comment toggle focus and check disabled states, compact layout and format edits in both hosts."
events:
  -
    type: "status"
    at: "2026-12-29T18:57:02.270Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Use existing pinned glyphs for the shared format code buttons, restore comment toggle focus and check disabled states, compact layout and format edits in both hosts."
doc_version: 3
doc_updated_at: "2026-12-29T18:57:02.270Z"
doc_updated_by: "CODER"
description: "Compare Add, Edit Comment and Remove in Writer and Calc with pinned CUI resources. Correct icon presentation and interaction mismatches in the connected actions and verify compact use."
sections:
  Summary: |-
    Align shared Numbers format code action buttons with CUI

    Compare Add, Edit Comment and Remove in Writer and Calc with pinned CUI resources. Correct icon presentation and interaction mismatches in the connected actions and verify compact use.
  Scope: |-
    - In scope: Compare Add, Edit Comment and Remove in Writer and Calc with pinned CUI resources. Correct icon presentation and interaction mismatches in the connected actions and verify compact use.
    - Out of scope: unrelated refactors not required for "Align shared Numbers format code action buttons with CUI".
  Plan: "Use existing pinned glyphs for the shared format code buttons, restore comment toggle focus and check disabled states, compact layout and format edits in both hosts."
  Verify Steps: "Compare pinned numberingformatpage.ui and Colibre links with existing image files. Verify Add, Edit Comment and Remove behavior, accessible labels and decoded image geometry in targeted Calc and Writer tests and Chrome. Run scoped TypeScript, ESLint, Prettier and git diff --check."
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

Align shared Numbers format code action buttons with CUI

Compare Add, Edit Comment and Remove in Writer and Calc with pinned CUI resources. Correct icon presentation and interaction mismatches in the connected actions and verify compact use.

## Scope

- In scope: Compare Add, Edit Comment and Remove in Writer and Calc with pinned CUI resources. Correct icon presentation and interaction mismatches in the connected actions and verify compact use.
- Out of scope: unrelated refactors not required for "Align shared Numbers format code action buttons with CUI".

## Plan

Use existing pinned glyphs for the shared format code buttons, restore comment toggle focus and check disabled states, compact layout and format edits in both hosts.

## Verify Steps

Compare pinned numberingformatpage.ui and Colibre links with existing image files. Verify Add, Edit Comment and Remove behavior, accessible labels and decoded image geometry in targeted Calc and Writer tests and Chrome. Run scoped TypeScript, ESLint, Prettier and git diff --check.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings

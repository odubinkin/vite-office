---
id: "202612030928-R504PR"
title: "Connect the Calc Function Wizard to the formula editor"
status: "DOING"
priority: "med"
owner: "CODER"
revision: 4
origin:
  system: "manual"
depends_on:
  - "202612030855-4KTZAJ"
tags:
  - "calc"
task_kind: "code"
mutation_scope: "code"
verify:
  - "Exercise actual keyboard and pointer dialog workflows in Chromium, including cancel, function selection and accepted formula."
  - "Run focused Function Wizard, input presenter, named-range, formula AutoInput, calculation, and reference selection tests."
  - "Run office typecheck, scoped lint, formatting, JSDoc, source provenance, module boundaries, file sizes and git diff checks."
plan_approval:
  state: "approved"
  updated_at: "2026-12-03T09:28:46.331Z"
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
    body: "Start: connect the native Function Wizard and browser formula editor contract."
events:
  -
    type: "status"
    at: "2026-12-03T09:29:01.701Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: connect the native Function Wizard and browser formula editor contract."
doc_version: 3
doc_updated_at: "2026-12-03T09:29:01.701Z"
doc_updated_by: "CODER"
description: "Use the represented native function catalog and formula evaluator in the pinned LibreOffice Function Wizard workflow, connect the Function Wizard command and button, and restore the optional browser input-change classification contract in the shared editors."
sections:
  Summary: |-
    Connect the Calc Function Wizard to the formula editor

    Use the represented native function catalog and formula evaluator in the pinned LibreOffice Function Wizard workflow, connect the Function Wizard command and button, and restore the optional browser input-change classification contract in the shared editors.
  Scope: |-
    - In scope: Use the represented native function catalog and formula evaluator in the pinned LibreOffice Function Wizard workflow, connect the Function Wizard command and button, and restore the optional browser input-change classification contract in the shared editors.
    - Out of scope: unrelated refactors not required for "Connect the Calc Function Wizard to the formula editor".
  Plan: "Follow the pinned Calc Function Wizard and shared formula dialog resources. Wire .uno:FunctionDialog and the formula bar button to a document-bound modeless session, reuse represented function metadata and the actual evaluator for category and search selection, editable formulas and arguments, results, and native acceptance or cancellation. Retain grid reference selection where supported and honor the actual application category and recent function configuration. Restore the optional input classification argument for neutral DOM changes. Port applicable upstream tests within the represented compiler scope, exercise both entry points and dialog lifecycle in Chromium, and run focused repository checks."
  Verify Steps: |-
    PLANNER fallback scaffold for "Connect the Calc Function Wizard to the formula editor". Replace with task-specific acceptance checks when PLANNER context is available.

    1. Review the requested outcome for "Connect the Calc Function Wizard to the formula editor". Expected: the visible result matches ## Summary and stays inside approved scope.
    2. Run the most relevant validation step for this task. Expected: it succeeds without unexpected regressions in touched behavior.
    3. Compare the final result against ## Scope and record any residual follow-up in ## Findings. Expected: open edges are explicit rather than implicit.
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

Connect the Calc Function Wizard to the formula editor

Use the represented native function catalog and formula evaluator in the pinned LibreOffice Function Wizard workflow, connect the Function Wizard command and button, and restore the optional browser input-change classification contract in the shared editors.

## Scope

- In scope: Use the represented native function catalog and formula evaluator in the pinned LibreOffice Function Wizard workflow, connect the Function Wizard command and button, and restore the optional browser input-change classification contract in the shared editors.
- Out of scope: unrelated refactors not required for "Connect the Calc Function Wizard to the formula editor".

## Plan

Follow the pinned Calc Function Wizard and shared formula dialog resources. Wire .uno:FunctionDialog and the formula bar button to a document-bound modeless session, reuse represented function metadata and the actual evaluator for category and search selection, editable formulas and arguments, results, and native acceptance or cancellation. Retain grid reference selection where supported and honor the actual application category and recent function configuration. Restore the optional input classification argument for neutral DOM changes. Port applicable upstream tests within the represented compiler scope, exercise both entry points and dialog lifecycle in Chromium, and run focused repository checks.

## Verify Steps

PLANNER fallback scaffold for "Connect the Calc Function Wizard to the formula editor". Replace with task-specific acceptance checks when PLANNER context is available.

1. Review the requested outcome for "Connect the Calc Function Wizard to the formula editor". Expected: the visible result matches ## Summary and stays inside approved scope.
2. Run the most relevant validation step for this task. Expected: it succeeds without unexpected regressions in touched behavior.
3. Compare the final result against ## Scope and record any residual follow-up in ## Findings. Expected: open edges are explicit rather than implicit.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings

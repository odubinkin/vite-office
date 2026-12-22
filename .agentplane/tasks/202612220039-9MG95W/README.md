---
id: "202612220039-9MG95W"
title: "Audit remaining Writer and Calc toolbar image fallbacks"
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
  updated_at: "2026-12-22T00:39:14.275Z"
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
    body: "Start: inspect Writer and Calc toolbar text and image fallbacks including contextual controls."
events:
  -
    type: "status"
    at: "2026-12-22T00:39:14.637Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: inspect Writer and Calc toolbar text and image fallbacks including contextual controls."
doc_version: 3
doc_updated_at: "2026-12-22T00:39:14.637Z"
doc_updated_by: "CODER"
description: "Inspect live toolbar controls including contextual tables, compare text and icons with vendored toolbars and correct remaining mismatches on existing controls."
sections:
  Summary: |-
    Audit remaining Writer and Calc toolbar image fallbacks

    Inspect live toolbar controls including contextual tables, compare text and icons with vendored toolbars and correct remaining mismatches on existing controls.
  Scope: |-
    - In scope: Inspect live toolbar controls including contextual tables, compare text and icons with vendored toolbars and correct remaining mismatches on existing controls.
    - Out of scope: unrelated refactors not required for "Audit remaining Writer and Calc toolbar image fallbacks".
  Plan: "Check Writer and Calc toolbar text and image fallbacks including contextual controls against upstream, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior."
  Verify Steps: "Trace native toolbar configuration and Colibre image mapping. Run targeted toolbar unit and Chrome checks. Run scoped lint, typecheck and whitespace validation."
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

Audit remaining Writer and Calc toolbar image fallbacks

Inspect live toolbar controls including contextual tables, compare text and icons with vendored toolbars and correct remaining mismatches on existing controls.

## Scope

- In scope: Inspect live toolbar controls including contextual tables, compare text and icons with vendored toolbars and correct remaining mismatches on existing controls.
- Out of scope: unrelated refactors not required for "Audit remaining Writer and Calc toolbar image fallbacks".

## Plan

Check Writer and Calc toolbar text and image fallbacks including contextual controls against upstream, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior.

## Verify Steps

Trace native toolbar configuration and Colibre image mapping. Run targeted toolbar unit and Chrome checks. Run scoped lint, typecheck and whitespace validation.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings

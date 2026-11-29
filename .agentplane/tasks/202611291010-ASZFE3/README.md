---
id: "202611291010-ASZFE3"
title: "Connect Writer style visibility and common sidebar filters"
result_summary: "Native typed Hide and Show slots, live per-family style filtering and hidden-style ODT and worker round trips. Passed 128 focused Writer tests, 10 Chromium scenarios, two resource tests and production build."
status: "DONE"
priority: "med"
owner: "CODER"
revision: 9
origin:
  system: "manual"
depends_on: []
tags:
  - "code"
  - "writer"
verify: []
plan_approval:
  state: "approved"
  updated_at: "2026-11-29T10:10:09.154Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-11-29T10:27:50.734Z"
  updated_by: "CODER"
  note: "128 focused Writer tests, 10 Chromium sidebar scenarios, 2 generated-resource tests, production build and touched source checks passed."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-11-29T10:28:06.774Z"
  updated_by: "EVALUATOR"
  note: "The native style-visibility path is complete for the common flat filters and represented families."
  evaluated_sha: "214bd5e10aae1f4624b52d68aae87646be938a3d"
  blueprint_digest: "01ff597124670474295125ad45b722abd3bcc9377d49edbe848c182e635be0db"
  evidence_refs:
    - ".agentplane/tasks/202611291010-ASZFE3/README.md"
    - ".agentplane/tasks/202611291010-ASZFE3/quality/20261129-102806774-recovery-context/quality-report.json"
    - ".agentplane/tasks/202611291010-ASZFE3/quality/20261129-102806774-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202611291010-ASZFE3/quality/20261129-102806774-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202611291010-ASZFE3/blueprint/resolved-snapshot.json"
    - "128 Writer tests and 10 Chromium scenarios"
    - "docs/program/writer-upstream-suspected-issues.md#writer-808--hiding-a-named-style-does-not-mark-an-already-owned-style-as-modified"
  findings:
    - "Original command ownership, source-ordered XML flags and view-local filter admission are covered by the focused tests and final Chromium run."
commit:
  hash: "214bd5e10aae1f4624b52d68aae87646be938a3d"
  message: "🧩 ASZFE3 code: Connect Writer style visibility and sidebar filters"
comments:
  -
    author: "CODER"
    body: "Start: continue direct-mode task in current checkout."
  -
    author: "CODER"
    body: "Verified: connected native style visibility and common style filters for five Writer families."
events:
  -
    type: "status"
    at: "2026-11-29T10:10:13.322Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: continue direct-mode task in current checkout."
  -
    type: "verify"
    at: "2026-11-29T10:27:50.734Z"
    author: "CODER"
    state: "ok"
    note: "128 focused Writer tests, 10 Chromium sidebar scenarios, 2 generated-resource tests, production build and touched source checks passed."
  -
    type: "status"
    at: "2026-11-29T10:29:18.134Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: connected native style visibility and common style filters for five Writer families."
doc_version: 3
doc_updated_at: "2026-11-29T10:29:18.135Z"
doc_updated_by: "CODER"
description: "Bind native HideStyle and ShowStyle and per-family All, Hidden, Applied and Custom filters for the five implemented Writer style families. Preserve hidden state across existing style serialization paths and verify native family eligibility, command arguments and sidebar interaction."
sections:
  Summary: |-
    Connect Writer style visibility and common sidebar filters

    Bind native HideStyle and ShowStyle and per-family All, Hidden, Applied and Custom filters for the five implemented Writer style families. Preserve hidden state across existing style serialization paths and verify native family eligibility, command arguments and sidebar interaction.
  Scope: |-
    - In scope: Bind native HideStyle and ShowStyle and per-family All, Hidden, Applied and Custom filters for the five implemented Writer style families. Preserve hidden state across existing style serialization paths and verify native family eligibility, command arguments and sidebar interaction.
    - Out of scope: unrelated refactors not required for "Connect Writer style visibility and common sidebar filters".
  Plan: "Compare pinned Writer style owners, Sfx StyleList filtering and XML contracts. Bind named HideStyle and ShowStyle requests to physical style owners and project common per-family filter state in the sidebar. Persist the existing owned flags through supported ODT style definitions and the worker codec. Add focused regressions and close in direct mode with Graphify refresh."
  Verify Steps: "Build Writer browser and check generated command resources. Run focused Writer style pool, ODT and worker transport tests, plus Chromium sidebar scenarios for filtering and hide/show."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-11-29T10:27:50.734Z — VERIFY — ok

    By: CODER

    Note: 128 focused Writer tests, 10 Chromium sidebar scenarios, 2 generated-resource tests, production build and touched source checks passed.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-11-29T10:27:50.159Z, excerpt_hash=sha256:08993fee6e13758578f3e4418ae1ca1d6162f71258305340c72ea4d66916a1aa

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office-writer/.agentplane/tasks/202611291010-ASZFE3/blueprint/resolved-snapshot.json
    - old_digest: 01ff597124670474295125ad45b722abd3bcc9377d49edbe848c182e635be0db
    - current_digest: 01ff597124670474295125ad45b722abd3bcc9377d49edbe848c182e635be0db
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202611291010-ASZFE3

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202611291010-ASZFE3
    - diagnostic_command: none
    - source_of_truth: route=task_next_action diagnostic=task_next_action remote=not_checked
    - freshness: route=computed_local remote=remote_skipped
    - repeat_allowed: false
    - repeat_stop_condition: do not repeat task verify-show; complete the approved semantic work and verification before recomputing the route
    - risks: none

    <!-- END VERIFICATION RESULTS -->
  Rollback Plan: |-
    - Revert task-related commit(s).
    - Re-run required checks to confirm rollback safety.
  Findings: |-
    - Command: npm run test:writer -- src/sw/source/filter/xml/native-odt-writer-api.test.ts src/sw/source/uibase/app/docst.test.ts src/sw/source/uibase/app/docsh.test.ts src/sw/source/uibase/app/docstyle-preview.test.ts src/sw/source/core/unocore/native-property-info.test.ts src/sw/browser/filter/xml/writer-character-style-codec.test.ts src/sw/source/uibase/shells/native-frame-style-apply.test.ts src/sw/source/uibase/shells/native-stylist.test.ts src/sw/source/filter/xml/odt-list-declaration-defaults.test.ts src/sw/source/filter/xml/odt-page-master.test.ts --maxWorkers 2
      Result: pass. Evidence: 128 focused tests across 10 files. Scope: typed HideStyle and ShowStyle for all five families, default filter flags, multi-filter membership, modified-state handling, and actual named-style ODT and worker round trips.
    - Command: npm run build --workspace @vite-office/office
      Result: pass. Evidence: TypeScript and Vite production build.
    - Command: node_modules/.bin/playwright test -c output/playwright/writer-inline-frame.config.ts writer-sidebar-deck.spec.ts --project writer --workers 1
      Result: pass. Evidence: 10 Chromium scenarios. Scope: keyboard and pointer context menus, native popover commit and Escape, toolbar teardown/reopen, family-local filters, and applying and showing an already-hidden used style.
    - Command: npm run check:writer-resources && npm run check:source-provenance && npm run check:source-tree && npm run check:docs && npm run check:dependencies && npm run check:file-size
      Result: pass. Evidence: 2 resource tests and successful source, documentation and dependency checks. Scope: generated slots 6603/6604, published style-owner provenance and touched native modules.
    - Command: node_modules/.bin/eslint $(git diff --name-only -- '*.ts' '*.tsx') --max-warnings 0, node_modules/.bin/prettier --check $(git diff --name-only), and git diff --check
      Result: pass. Scope: all touched implementation, test, generated and documentation files.
    - The common flat-list filters are retained per view across deck switches. Paragraph-specific categories, the hierarchy toggle and module-factory preference persistence remain outside this task. The upstream behaviors in WRITER-808 and WRITER-809 are preserved from source inspection.
id_source: "generated"
---
## Summary

Connect Writer style visibility and common sidebar filters

Bind native HideStyle and ShowStyle and per-family All, Hidden, Applied and Custom filters for the five implemented Writer style families. Preserve hidden state across existing style serialization paths and verify native family eligibility, command arguments and sidebar interaction.

## Scope

- In scope: Bind native HideStyle and ShowStyle and per-family All, Hidden, Applied and Custom filters for the five implemented Writer style families. Preserve hidden state across existing style serialization paths and verify native family eligibility, command arguments and sidebar interaction.
- Out of scope: unrelated refactors not required for "Connect Writer style visibility and common sidebar filters".

## Plan

Compare pinned Writer style owners, Sfx StyleList filtering and XML contracts. Bind named HideStyle and ShowStyle requests to physical style owners and project common per-family filter state in the sidebar. Persist the existing owned flags through supported ODT style definitions and the worker codec. Add focused regressions and close in direct mode with Graphify refresh.

## Verify Steps

Build Writer browser and check generated command resources. Run focused Writer style pool, ODT and worker transport tests, plus Chromium sidebar scenarios for filtering and hide/show.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-11-29T10:27:50.734Z — VERIFY — ok

By: CODER

Note: 128 focused Writer tests, 10 Chromium sidebar scenarios, 2 generated-resource tests, production build and touched source checks passed.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-11-29T10:27:50.159Z, excerpt_hash=sha256:08993fee6e13758578f3e4418ae1ca1d6162f71258305340c72ea4d66916a1aa

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office-writer/.agentplane/tasks/202611291010-ASZFE3/blueprint/resolved-snapshot.json
- old_digest: 01ff597124670474295125ad45b722abd3bcc9377d49edbe848c182e635be0db
- current_digest: 01ff597124670474295125ad45b722abd3bcc9377d49edbe848c182e635be0db
- route_changed: no
- safe_command: agentplane blueprint snapshot 202611291010-ASZFE3

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202611291010-ASZFE3
- diagnostic_command: none
- source_of_truth: route=task_next_action diagnostic=task_next_action remote=not_checked
- freshness: route=computed_local remote=remote_skipped
- repeat_allowed: false
- repeat_stop_condition: do not repeat task verify-show; complete the approved semantic work and verification before recomputing the route
- risks: none

<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings

- Command: npm run test:writer -- src/sw/source/filter/xml/native-odt-writer-api.test.ts src/sw/source/uibase/app/docst.test.ts src/sw/source/uibase/app/docsh.test.ts src/sw/source/uibase/app/docstyle-preview.test.ts src/sw/source/core/unocore/native-property-info.test.ts src/sw/browser/filter/xml/writer-character-style-codec.test.ts src/sw/source/uibase/shells/native-frame-style-apply.test.ts src/sw/source/uibase/shells/native-stylist.test.ts src/sw/source/filter/xml/odt-list-declaration-defaults.test.ts src/sw/source/filter/xml/odt-page-master.test.ts --maxWorkers 2
  Result: pass. Evidence: 128 focused tests across 10 files. Scope: typed HideStyle and ShowStyle for all five families, default filter flags, multi-filter membership, modified-state handling, and actual named-style ODT and worker round trips.
- Command: npm run build --workspace @vite-office/office
  Result: pass. Evidence: TypeScript and Vite production build.
- Command: node_modules/.bin/playwright test -c output/playwright/writer-inline-frame.config.ts writer-sidebar-deck.spec.ts --project writer --workers 1
  Result: pass. Evidence: 10 Chromium scenarios. Scope: keyboard and pointer context menus, native popover commit and Escape, toolbar teardown/reopen, family-local filters, and applying and showing an already-hidden used style.
- Command: npm run check:writer-resources && npm run check:source-provenance && npm run check:source-tree && npm run check:docs && npm run check:dependencies && npm run check:file-size
  Result: pass. Evidence: 2 resource tests and successful source, documentation and dependency checks. Scope: generated slots 6603/6604, published style-owner provenance and touched native modules.
- Command: node_modules/.bin/eslint $(git diff --name-only -- '*.ts' '*.tsx') --max-warnings 0, node_modules/.bin/prettier --check $(git diff --name-only), and git diff --check
  Result: pass. Scope: all touched implementation, test, generated and documentation files.
- The common flat-list filters are retained per view across deck switches. Paragraph-specific categories, the hierarchy toggle and module-factory preference persistence remain outside this task. The upstream behaviors in WRITER-808 and WRITER-809 are preserved from source inspection.

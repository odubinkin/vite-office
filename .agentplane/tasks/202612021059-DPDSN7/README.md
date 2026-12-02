---
id: "202612021059-DPDSN7"
title: "Connect the Calc status bar to native worksheet and document state"
status: "DOING"
priority: "med"
owner: "CODER"
revision: 6
origin:
  system: "manual"
depends_on:
  - "202612021050-DSH0A7"
tags:
  - "code"
verify: []
plan_approval:
  state: "approved"
  updated_at: "2026-12-02T11:00:09.439Z"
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
    body: "Start: connect native Calc status bar fields and actions."
events:
  -
    type: "status"
    at: "2026-12-02T11:00:10.022Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: connect native Calc status bar fields and actions."
doc_version: 3
doc_updated_at: "2026-12-02T11:10:20.423Z"
doc_updated_by: "CODER"
description: "Project the native ModifiedStatus, StatusDocPos, RowColSelCount, StatusPageStyle, AutomaticCalculation and Size status entries. Use native Sfx state and actions, application status function defaults, marked range aggregation, and explicit visibility requests. Preserve browser save behavior."
sections:
  Summary: |-
    Connect the Calc status bar to native worksheet and document state

    Project the native ModifiedStatus, StatusDocPos, RowColSelCount, StatusPageStyle, AutomaticCalculation and Size status entries. Use native Sfx state and actions, application status function defaults, marked range aggregation, and explicit visibility requests. Preserve browser save behavior.
  Scope: |-
    - In scope: Project the native ModifiedStatus, StatusDocPos, RowColSelCount, StatusPageStyle, AutomaticCalculation and Size status entries. Use native Sfx state and actions, application status function defaults, marked range aggregation, and explicit visibility requests. Preserve browser save behavior.
    - Out of scope: unrelated refactors not required for "Connect the Calc status bar to native worksheet and document state".
  Plan: "Add source status state in the Calc view/domain owners and use the same Sfx slots for browser rendering and interaction. Implement source selection summary and existing configuration persistence, preserve current UI document lifecycle, and record any ambiguous native contracts."
  Verify Steps: "Compare native status order, slots, sheet/range count, function mask defaults and selection aggregation. Exercise live status from the mounted workbench, visibility, navigator and page style actions, calculation state, and selection aggregation over hidden rows and different input cells. Run only related Calc tests and normal scoped static and inventory gates."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    <!-- END VERIFICATION RESULTS -->
  Rollback Plan: |-
    - Revert task-related commit(s).
    - Re-run required checks to confirm rollback safety.
  Findings: |-
    - Command: `cd apps/office && DEBUG_PRINT_LIMIT=600 ../../node_modules/.bin/vitest run -c ../../output/calc-next/vitest.GE34WV.config.ts --project calc --maxWorkers 1 src/sc/browser/presentation/calc-{status-bar,workbench,recalculation,page-style,view-options,options}.test.tsx src/sc/source/core/data/documen4.selection.test.ts src/sc/source/ui/view/view-options.test.ts`
    - Result: pass.
    - Evidence: 48 passed in 8 files. The mounted test demonstrates sheet and selection state, calculation, Navigator, page style, argument-free and explicit status visibility, and profile persistence. The source selection test covers the LibreOffice disjoint-range fixture, hidden rows, cursor fallback and selected sheet groups.
    - Scope: Status bar, sheet workbench, active view/profile and core selection functions.

    - Command: `npm run typecheck --workspace @vite-office/office`, `git diff --check`, `node .agentplane/policy/check-routing.mjs`, `npm run check:dependencies`, `npm run check:file-size`, scoped JSDoc, ESLint and Prettier, and Calc registry and scoped source provenance/semantics.
    - Result: pass.
    - Evidence: Calc inventory reports zero semantic violations. Eleven runtime owner records have validated provenance and thirteen authored sources pass JSDoc.
    - Scope: Approved implementation, documentation and registry records.

    The initial mounted test found the former static footer. It was removed and its feedback role was kept separately. The broader selected tests found a duplicate alert and a frame lifecycle regression. Status subscriptions now live in the status component and input feedback retains the prior status role. The second targeted run passed cleanly.

    CALC-941 and CALC-942 document the original no-argument visibility and allocated-column selection count behaviors. The existing browser save lifecycle supplies modification state. Native signature, language, selection and insert modes, and zoom remain outside the represented status fields. The summary uses available native number formats and existing formula error labels, with native duration selection and long error strings still pending.

    - Skipped: Full workspace test suite.
    - Reason: User directs affected test suites only because a full run overloads the workstation.
    - Risk: The verification excludes unrelated suites.
    - Approval: Current goal instructions.
id_source: "generated"
---
## Summary

Connect the Calc status bar to native worksheet and document state

Project the native ModifiedStatus, StatusDocPos, RowColSelCount, StatusPageStyle, AutomaticCalculation and Size status entries. Use native Sfx state and actions, application status function defaults, marked range aggregation, and explicit visibility requests. Preserve browser save behavior.

## Scope

- In scope: Project the native ModifiedStatus, StatusDocPos, RowColSelCount, StatusPageStyle, AutomaticCalculation and Size status entries. Use native Sfx state and actions, application status function defaults, marked range aggregation, and explicit visibility requests. Preserve browser save behavior.
- Out of scope: unrelated refactors not required for "Connect the Calc status bar to native worksheet and document state".

## Plan

Add source status state in the Calc view/domain owners and use the same Sfx slots for browser rendering and interaction. Implement source selection summary and existing configuration persistence, preserve current UI document lifecycle, and record any ambiguous native contracts.

## Verify Steps

Compare native status order, slots, sheet/range count, function mask defaults and selection aggregation. Exercise live status from the mounted workbench, visibility, navigator and page style actions, calculation state, and selection aggregation over hidden rows and different input cells. Run only related Calc tests and normal scoped static and inventory gates.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings

- Command: `cd apps/office && DEBUG_PRINT_LIMIT=600 ../../node_modules/.bin/vitest run -c ../../output/calc-next/vitest.GE34WV.config.ts --project calc --maxWorkers 1 src/sc/browser/presentation/calc-{status-bar,workbench,recalculation,page-style,view-options,options}.test.tsx src/sc/source/core/data/documen4.selection.test.ts src/sc/source/ui/view/view-options.test.ts`
- Result: pass.
- Evidence: 48 passed in 8 files. The mounted test demonstrates sheet and selection state, calculation, Navigator, page style, argument-free and explicit status visibility, and profile persistence. The source selection test covers the LibreOffice disjoint-range fixture, hidden rows, cursor fallback and selected sheet groups.
- Scope: Status bar, sheet workbench, active view/profile and core selection functions.

- Command: `npm run typecheck --workspace @vite-office/office`, `git diff --check`, `node .agentplane/policy/check-routing.mjs`, `npm run check:dependencies`, `npm run check:file-size`, scoped JSDoc, ESLint and Prettier, and Calc registry and scoped source provenance/semantics.
- Result: pass.
- Evidence: Calc inventory reports zero semantic violations. Eleven runtime owner records have validated provenance and thirteen authored sources pass JSDoc.
- Scope: Approved implementation, documentation and registry records.

The initial mounted test found the former static footer. It was removed and its feedback role was kept separately. The broader selected tests found a duplicate alert and a frame lifecycle regression. Status subscriptions now live in the status component and input feedback retains the prior status role. The second targeted run passed cleanly.

CALC-941 and CALC-942 document the original no-argument visibility and allocated-column selection count behaviors. The existing browser save lifecycle supplies modification state. Native signature, language, selection and insert modes, and zoom remain outside the represented status fields. The summary uses available native number formats and existing formula error labels, with native duration selection and long error strings still pending.

- Skipped: Full workspace test suite.
- Reason: User directs affected test suites only because a full run overloads the workstation.
- Risk: The verification excludes unrelated suites.
- Approval: Current goal instructions.

---
id: "202612021011-XTXE47"
title: "Connect Calc tracked-change highlighting and filters"
result_summary: "Connected native Show Changes, filter criteria and mirrored worksheet marks. Preserved the native ODS and document worker view settings."
status: "DONE"
priority: "med"
owner: "CODER"
revision: 9
origin:
  system: "manual"
depends_on:
  - "202612020951-7SPSWE"
tags:
  - "code"
verify: []
plan_approval:
  state: "approved"
  updated_at: "2026-12-02T10:12:09.554Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-12-02T10:29:07.979Z"
  updated_by: "CODER"
  note: "25 Calc checks in 7 affected files, the final 4-case Show Changes rerun and 3 shared ODF settings checks passed. Office types, scoped style and JSDoc, routing, dependencies, file size, pinned provenance and inventory passed."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-12-02T10:29:09.166Z"
  updated_by: "EVALUATOR"
  note: "Native imported tracked-change viewing works through Calc Show Changes, mirrored worksheet marks and ODS settings."
  evaluated_sha: "736621554809fb4bc069378b2e03016183c35df9"
  blueprint_digest: "e941b485a37212da7afbeba994ad8e5ded6926e0355eba970d273209fefe32f9"
  evidence_refs:
    - ".agentplane/tasks/202612021011-XTXE47/README.md"
    - ".agentplane/tasks/202612021011-XTXE47/quality/20261202-102909166-recovery-context/quality-report.json"
    - ".agentplane/tasks/202612021011-XTXE47/quality/20261202-102909166-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202612021011-XTXE47/quality/20261202-102909166-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202612021011-XTXE47/blueprint/resolved-snapshot.json"
    - "25 Calc plus 3 shared tests, 4 final focused retests, Office types, style, routing, dependencies, file size, and 19 pinned module records"
  findings:
    - "Pinned fixture evidence covers native initial visibility, selection filters and accepted or rejecting action display. ODS and worker roundtrips preserve the settings, and the documented native date bound is exercised."
commit:
  hash: "736621554809fb4bc069378b2e03016183c35df9"
  message: "🧩 XTXE47 code: connect Calc change highlights and view settings"
comments:
  -
    author: "CODER"
    body: "Start: connect the original imported tracked-change display and filters."
  -
    author: "CODER"
    body: "Verified: 25 Calc checks, 3 shared ODF checks and the final 4-case dialog rerun passed. Office static checks and pinned Calc provenance also passed."
events:
  -
    type: "status"
    at: "2026-12-02T10:12:10.148Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: connect the original imported tracked-change display and filters."
  -
    type: "verify"
    at: "2026-12-02T10:29:07.979Z"
    author: "CODER"
    state: "ok"
    note: "25 Calc checks in 7 affected files, the final 4-case Show Changes rerun and 3 shared ODF settings checks passed. Office types, scoped style and JSDoc, routing, dependencies, file size, pinned provenance and inventory passed."
  -
    type: "status"
    at: "2026-12-02T10:30:22.458Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: 25 Calc checks, 3 shared ODF checks and the final 4-case dialog rerun passed. Office static checks and pinned Calc provenance also passed."
doc_version: 3
doc_updated_at: "2026-12-02T10:30:22.459Z"
doc_updated_by: "CODER"
description: "Expose imported tracked changes in the native Show Changes dialog and worksheet. Add document-owned change-view settings, source filter semantics, and mirrored overlays for represented actions and move ranges."
sections:
  Summary: |-
    Connect Calc tracked-change highlighting and filters

    Expose imported tracked changes in the native Show Changes dialog and worksheet. Add document-owned change-view settings, source filter semantics, and mirrored overlays for represented actions and move ranges.
  Scope: |-
    - In scope: Expose imported tracked changes in the native Show Changes dialog and worksheet. Add document-owned change-view settings, source filter semantics, and mirrored overlays for represented actions and move ranges.
    - Out of scope: unrelated refactors not required for "Connect Calc tracked-change highlighting and filters".
  Plan: "Port ScChangeViewSettings and the original action admission and formatting helpers. Connect the modeless Show Changes slot to the original filters and range picker and render visible change ranges and move sources in the actual worksheet panes. Verify represented imported actions and preserve the native volatile viewing settings and original change metadata. Recording new changes and applying or rejecting imported edits require their own document mutation workflows."
  Verify Steps: "Run scoped one-worker Calc tests for loaded ODS change history, source visibility and date, author, comment, range and reviewed-status filters, modeless Show Changes and range selection, mirrored cell and structural markers and the neighboring grid and import modules. Run Office types, scoped style, lint and JSDoc, routing, dependencies, file size, Calc inventory and pinned provenance."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-12-02T10:29:07.979Z — VERIFY — ok

    By: CODER

    Note: 25 Calc checks in 7 affected files, the final 4-case Show Changes rerun and 3 shared ODF settings checks passed. Office types, scoped style and JSDoc, routing, dependencies, file size, pinned provenance and inventory passed.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-02T10:28:52.479Z, excerpt_hash=sha256:b36751a02c17382eb256e3dfc29073e17c66e0523b743bbe89e177ee35515983

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office-calc/.agentplane/tasks/202612021011-XTXE47/blueprint/resolved-snapshot.json
    - old_digest: e941b485a37212da7afbeba994ad8e5ded6926e0355eba970d273209fefe32f9
    - current_digest: e941b485a37212da7afbeba994ad8e5ded6926e0355eba970d273209fefe32f9
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202612021011-XTXE47

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202612021011-XTXE47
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
    - Command: `cd apps/office && ../../node_modules/.bin/vitest run -c ../../output/calc-next/vitest.GE34WV.config.ts --project calc --maxWorkers 1 --testTimeout 120000 --reporter verbose src/sc/browser/presentation/{calc-show-changes,calc-sheet-direction,calc-advanced-filter,calc-label-ranges,calc-sheet-popup}.test.tsx src/sc/source/filter/xml/{ods-tracked-cell-content,ods-what-if}.test.ts src/xmloff/source/core/DocumentSettingsContext.test.ts`
      Result: pass.
      Evidence: 25 checks passed in 7 Calc files with one worker.
      Scope: Loaded source changes, date, author, comment and range semantics, reviewed forms, mirrored markers, scoped worksheet UI and ODS.
    - Command: `npm run typecheck --workspace @vite-office/office`
      Result: pass.
      Evidence: Office TypeScript completed cleanly.
      Scope: Office workspace.
    - Command: `git diff --check && xargs node_modules/.bin/prettier --check < output/calc-next/XTXE47-paths.txt && xargs node_modules/.bin/eslint < output/calc-next/XTXE47-source-paths.txt && node output/calc-next/XTXE47-jsdoc.mjs`
      Result: pass.
      Evidence: Diff, Prettier, ESLint and scoped JSDoc passed for 20 source files.
      Scope: Changed source, test and registry paths.
    - Command: `node .agentplane/policy/check-routing.mjs && npm run check:dependencies && npm run check:file-size`
      Result: pass.
      Evidence: Routing, dependencies and file size passed.
      Scope: Repository enforcement and source module boundaries.
    - Command: `node_modules/.bin/tsx output/calc-next/XTXE47-provenance.ts && node_modules/.bin/tsx output/calc-next/XTXE47-semantics.ts && npm run inventory:parity:calc`
      Result: pass.
      Evidence: Pinned provenance passed for 19 modules and the Calc inventory reported zero semantic violations.
      Scope: Calc change view and shared ODF settings.
    - Command: `cd apps/office && ../../node_modules/.bin/vitest run -c ../../output/calc-next/vitest.GE34WV.config.ts --project calc --maxWorkers 1 --testTimeout 120000 --reporter verbose src/sc/browser/presentation/calc-show-changes.test.tsx`
      Result: pass.
      Evidence: 4 focus checks passed after aligning the date defaults and Since Saving normalization with the native shared filter.
      Scope: Final Show Changes implementation and the pinned ODS fixture.
    - Command: `cd apps/office && ../../node_modules/.bin/vitest run -c vitest.shared.config.ts --maxWorkers 1 --testTimeout 120000 --reporter verbose src/xmloff/source/core/DocumentSettingsContext.test.ts`
      Result: pass.
      Evidence: 3 shared configuration and view contexts tests passed.
      Scope: Existing shared settings types and previously supported view shapes.

    The pinned change-tracking.ods contains the TrackedChangesViewSettings item set in settings.xml. Display changes preserve native file and worker view properties while leaving the document content generation alone, as the pinned dialog does. The source also normalizes the Equal day to an encoded endpoint of 23,595,999 nanoseconds and restores only the first of multiple saved references in the dialog. CALC-938 and CALC-939 preserve those observations. Recording or applying revisions is separate from viewing imported history. Other native drawings, configurable track colors, and the full review descriptions and tooltips are outside the represented view path.
id_source: "generated"
---
## Summary

Connect Calc tracked-change highlighting and filters

Expose imported tracked changes in the native Show Changes dialog and worksheet. Add document-owned change-view settings, source filter semantics, and mirrored overlays for represented actions and move ranges.

## Scope

- In scope: Expose imported tracked changes in the native Show Changes dialog and worksheet. Add document-owned change-view settings, source filter semantics, and mirrored overlays for represented actions and move ranges.
- Out of scope: unrelated refactors not required for "Connect Calc tracked-change highlighting and filters".

## Plan

Port ScChangeViewSettings and the original action admission and formatting helpers. Connect the modeless Show Changes slot to the original filters and range picker and render visible change ranges and move sources in the actual worksheet panes. Verify represented imported actions and preserve the native volatile viewing settings and original change metadata. Recording new changes and applying or rejecting imported edits require their own document mutation workflows.

## Verify Steps

Run scoped one-worker Calc tests for loaded ODS change history, source visibility and date, author, comment, range and reviewed-status filters, modeless Show Changes and range selection, mirrored cell and structural markers and the neighboring grid and import modules. Run Office types, scoped style, lint and JSDoc, routing, dependencies, file size, Calc inventory and pinned provenance.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-12-02T10:29:07.979Z — VERIFY — ok

By: CODER

Note: 25 Calc checks in 7 affected files, the final 4-case Show Changes rerun and 3 shared ODF settings checks passed. Office types, scoped style and JSDoc, routing, dependencies, file size, pinned provenance and inventory passed.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-02T10:28:52.479Z, excerpt_hash=sha256:b36751a02c17382eb256e3dfc29073e17c66e0523b743bbe89e177ee35515983

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office-calc/.agentplane/tasks/202612021011-XTXE47/blueprint/resolved-snapshot.json
- old_digest: e941b485a37212da7afbeba994ad8e5ded6926e0355eba970d273209fefe32f9
- current_digest: e941b485a37212da7afbeba994ad8e5ded6926e0355eba970d273209fefe32f9
- route_changed: no
- safe_command: agentplane blueprint snapshot 202612021011-XTXE47

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202612021011-XTXE47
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

- Command: `cd apps/office && ../../node_modules/.bin/vitest run -c ../../output/calc-next/vitest.GE34WV.config.ts --project calc --maxWorkers 1 --testTimeout 120000 --reporter verbose src/sc/browser/presentation/{calc-show-changes,calc-sheet-direction,calc-advanced-filter,calc-label-ranges,calc-sheet-popup}.test.tsx src/sc/source/filter/xml/{ods-tracked-cell-content,ods-what-if}.test.ts src/xmloff/source/core/DocumentSettingsContext.test.ts`
  Result: pass.
  Evidence: 25 checks passed in 7 Calc files with one worker.
  Scope: Loaded source changes, date, author, comment and range semantics, reviewed forms, mirrored markers, scoped worksheet UI and ODS.
- Command: `npm run typecheck --workspace @vite-office/office`
  Result: pass.
  Evidence: Office TypeScript completed cleanly.
  Scope: Office workspace.
- Command: `git diff --check && xargs node_modules/.bin/prettier --check < output/calc-next/XTXE47-paths.txt && xargs node_modules/.bin/eslint < output/calc-next/XTXE47-source-paths.txt && node output/calc-next/XTXE47-jsdoc.mjs`
  Result: pass.
  Evidence: Diff, Prettier, ESLint and scoped JSDoc passed for 20 source files.
  Scope: Changed source, test and registry paths.
- Command: `node .agentplane/policy/check-routing.mjs && npm run check:dependencies && npm run check:file-size`
  Result: pass.
  Evidence: Routing, dependencies and file size passed.
  Scope: Repository enforcement and source module boundaries.
- Command: `node_modules/.bin/tsx output/calc-next/XTXE47-provenance.ts && node_modules/.bin/tsx output/calc-next/XTXE47-semantics.ts && npm run inventory:parity:calc`
  Result: pass.
  Evidence: Pinned provenance passed for 19 modules and the Calc inventory reported zero semantic violations.
  Scope: Calc change view and shared ODF settings.
- Command: `cd apps/office && ../../node_modules/.bin/vitest run -c ../../output/calc-next/vitest.GE34WV.config.ts --project calc --maxWorkers 1 --testTimeout 120000 --reporter verbose src/sc/browser/presentation/calc-show-changes.test.tsx`
  Result: pass.
  Evidence: 4 focus checks passed after aligning the date defaults and Since Saving normalization with the native shared filter.
  Scope: Final Show Changes implementation and the pinned ODS fixture.
- Command: `cd apps/office && ../../node_modules/.bin/vitest run -c vitest.shared.config.ts --maxWorkers 1 --testTimeout 120000 --reporter verbose src/xmloff/source/core/DocumentSettingsContext.test.ts`
  Result: pass.
  Evidence: 3 shared configuration and view contexts tests passed.
  Scope: Existing shared settings types and previously supported view shapes.

The pinned change-tracking.ods contains the TrackedChangesViewSettings item set in settings.xml. Display changes preserve native file and worker view properties while leaving the document content generation alone, as the pinned dialog does. The source also normalizes the Equal day to an encoded endpoint of 23,595,999 nanoseconds and restores only the first of multiple saved references in the dialog. CALC-938 and CALC-939 preserve those observations. Recording or applying revisions is separate from viewing imported history. Other native drawings, configurable track colors, and the full review descriptions and tooltips are outside the represented view path.

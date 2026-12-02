---
id: "202612021512-PVV2YX"
title: "Resolve Writer anchored objects across hidden tracked deletions"
result_summary: "Writer attaches visible objects to the merged text layout and restores original anchors from saved ODF text deletions."
status: "DONE"
priority: "med"
owner: "CODER"
revision: 9
origin:
  system: "manual"
depends_on: []
tags:
  - "code"
verify:
  - "Run build and Writer resources, source provenance and boundaries, JSDoc, file size, scoped lint/format, doctor, routing, and diff/status checks. No full test suite."
  - "Run targeted Writer redline, frame anchor, split fly, page story and search tests, including the pinned toggle scenarios."
plan_approval:
  state: "approved"
  updated_at: "2026-12-02T15:12:13.816Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-12-02T15:26:14.559Z"
  updated_by: "CODER"
  note: "Targeted Writer Vitest per Verify Steps passed, 182 tests in 16 files. Seven pinned redlineFrame cases, visible and hidden anchors, preserved native format identity, page story paint and ODT round trip passed. Production build, Writer resources (2 tests), boundaries, source tree and provenance, JSDoc, file size, scoped ESLint and Prettier, policy routing, doctor and diff checks passed. No full suite."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-12-02T15:26:15.034Z"
  updated_by: "EVALUATOR"
  note: "Native anchor visibility, source coordinate mapping, and saved deletion restoration match the covered LibreOffice text cases."
  evaluated_sha: "ebbc1d56138a363c362d56ad8bb29d80d26c98f6"
  blueprint_digest: "c4c4029863ca4b942ad73ba408b492f92046f3b11b9cb42ba8ba092c63af6976"
  evidence_refs:
    - ".agentplane/tasks/202612021512-PVV2YX/README.md"
    - ".agentplane/tasks/202612021512-PVV2YX/quality/20261202-152615034-recovery-context/quality-report.json"
    - ".agentplane/tasks/202612021512-PVV2YX/quality/20261202-152615034-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202612021512-PVV2YX/quality/20261202-152615034-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202612021512-PVV2YX/blueprint/resolved-snapshot.json"
    - "apps/office/src/sw/browser/presentation/WriterRedlineAnchors.test.tsx"
    - "Writer targeted Vitest: 182 passed across 16 files"
    - "Production build, provenance, resource, routing and scoped source checks passed"
  findings:
    - "Original format identities remain registered across toggles and save/reopen; search and paint consume the same layout anchor admission."
commit:
  hash: "ebbc1d56138a363c362d56ad8bb29d80d26c98f6"
  message: "🧩 PVV2YX code: Attach Writer objects to visible tracked text"
comments:
  -
    author: "CODER"
    body: "Start: Resolve Writer anchored objects across hidden tracked deletions. Guided shortcut created the task, approved the plan, and entered execution."
  -
    author: "CODER"
    body: "Verified: 182 targeted Writer tests, seven pinned redline frame scenarios, ODT round-trip, and all required build and source checks passed."
events:
  -
    type: "status"
    at: "2026-12-02T15:12:13.819Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Resolve Writer anchored objects across hidden tracked deletions. Guided shortcut created the task, approved the plan, and entered execution."
  -
    type: "verify"
    at: "2026-12-02T15:26:14.559Z"
    author: "CODER"
    state: "ok"
    note: "Targeted Writer Vitest per Verify Steps passed, 182 tests in 16 files. Seven pinned redlineFrame cases, visible and hidden anchors, preserved native format identity, page story paint and ODT round trip passed. Production build, Writer resources (2 tests), boundaries, source tree and provenance, JSDoc, file size, scoped ESLint and Prettier, policy routing, doctor and diff checks passed. No full suite."
  -
    type: "status"
    at: "2026-12-02T15:27:52.802Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: 182 targeted Writer tests, seven pinned redline frame scenarios, ODT round-trip, and all required build and source checks passed."
doc_version: 3
doc_updated_at: "2026-12-02T15:27:52.803Z"
doc_updated_by: "CODER"
description: "Display text and graphic flies on their native merged text frames when their model anchors remain visible. Keep document anchors and exports intact. Align split fly layout and searchable frame admission. Preserve pinned LibreOffice anchor boundary decisions and report suspected defects."
sections:
  Summary: |-
    Resolve Writer anchored objects across hidden tracked deletions

    Display text and graphic flies on their native merged text frames when their model anchors remain visible. Keep document anchors and exports intact. Align split fly layout and searchable frame admission. Preserve pinned LibreOffice anchor boundary decisions and report suspected defects.
  Scope: |-
    - In scope: Display text and graphic flies on their native merged text frames when their model anchors remain visible. Keep document anchors and exports intact. Align split fly layout and searchable frame admission. Preserve pinned LibreOffice anchor boundary decisions and report suspected defects.
    - Out of scope: unrelated refactors not required for "Resolve Writer anchored objects across hidden tracked deletions".
  Plan: "Port native anchor extent admission and map visible anchor coordinates to the correct master or follow. Reuse the resulting layout anchor for text and graphic paint, page stories, split tables and search. Port pinned redline-frame visibility toggle cases and test hidden anchors and original document ownership."
  Verify Steps: |-
    npm run test:writer -- --maxWorkers 2 WriterRedlineAnchors.test.tsx WriterSearchRedlines.test.tsx WriterSearch.test.tsx view-fly-search.test.ts native-table-layout-split.test.ts native-text-frame-follow native-frame-anchor native-fly-anchor ndgrf.test.ts WriterPageLayout.test.tsx odt-redlines.test.ts odt-frame-anchor.test.ts odt-inline-text-frame.test.ts owned-text-move.test.ts native-search-replace.test.ts

    Run npm run build, npm run check:writer-resources, npm run check:dependencies, npm run check:source-tree, npm run check:source-provenance, npm run check:docs, npm run check:file-size, scoped ESLint and Prettier, ap doctor, node .agentplane/policy/check-routing.mjs and git diff --check. Check git status --short --untracked-files=all before closeout.

    Confirm all seven pinned anchor toggle cases retain the native shape and use the current visibility. Confirm deleted-frame search exclusion, merged page-story placement, native anchor preservation, and ODT round-trip. No full test suite.
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-12-02T15:26:14.559Z — VERIFY — ok

    By: CODER

    Note: Targeted Writer Vitest per Verify Steps passed, 182 tests in 16 files. Seven pinned redlineFrame cases, visible and hidden anchors, preserved native format identity, page story paint and ODT round trip passed. Production build, Writer resources (2 tests), boundaries, source tree and provenance, JSDoc, file size, scoped ESLint and Prettier, policy routing, doctor and diff checks passed. No full suite.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-02T15:25:50.142Z, excerpt_hash=sha256:cf1f5ba5478ed61c6a56ce7a0794aec91b16f566476e29bda334e8aba6e94ab9

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office-writer/.agentplane/tasks/202612021512-PVV2YX/blueprint/resolved-snapshot.json
    - old_digest: c4c4029863ca4b942ad73ba408b492f92046f3b11b9cb42ba8ba092c63af6976
    - current_digest: c4c4029863ca4b942ad73ba408b492f92046f3b11b9cb42ba8ba092c63af6976
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202612021512-PVV2YX

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202612021512-PVV2YX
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
  Findings: "The seven pinned testRedlineFrame fixtures exercise UNO model shape cardinality. The port also checks browser attachment and hidden paint separately. The four fixtures with saved deleted content required restoration of adjacent text paragraphs and the original full-para fly anchors through the native ALLFLYS move. The at-paragraph iterator-address behavior is retained and recorded as WRITER-823. Structural tracked deletions and the delete-last-paragraph content move remain outside this checkpoint."
id_source: "generated"
---
## Summary

Resolve Writer anchored objects across hidden tracked deletions

Display text and graphic flies on their native merged text frames when their model anchors remain visible. Keep document anchors and exports intact. Align split fly layout and searchable frame admission. Preserve pinned LibreOffice anchor boundary decisions and report suspected defects.

## Scope

- In scope: Display text and graphic flies on their native merged text frames when their model anchors remain visible. Keep document anchors and exports intact. Align split fly layout and searchable frame admission. Preserve pinned LibreOffice anchor boundary decisions and report suspected defects.
- Out of scope: unrelated refactors not required for "Resolve Writer anchored objects across hidden tracked deletions".

## Plan

Port native anchor extent admission and map visible anchor coordinates to the correct master or follow. Reuse the resulting layout anchor for text and graphic paint, page stories, split tables and search. Port pinned redline-frame visibility toggle cases and test hidden anchors and original document ownership.

## Verify Steps

npm run test:writer -- --maxWorkers 2 WriterRedlineAnchors.test.tsx WriterSearchRedlines.test.tsx WriterSearch.test.tsx view-fly-search.test.ts native-table-layout-split.test.ts native-text-frame-follow native-frame-anchor native-fly-anchor ndgrf.test.ts WriterPageLayout.test.tsx odt-redlines.test.ts odt-frame-anchor.test.ts odt-inline-text-frame.test.ts owned-text-move.test.ts native-search-replace.test.ts

Run npm run build, npm run check:writer-resources, npm run check:dependencies, npm run check:source-tree, npm run check:source-provenance, npm run check:docs, npm run check:file-size, scoped ESLint and Prettier, ap doctor, node .agentplane/policy/check-routing.mjs and git diff --check. Check git status --short --untracked-files=all before closeout.

Confirm all seven pinned anchor toggle cases retain the native shape and use the current visibility. Confirm deleted-frame search exclusion, merged page-story placement, native anchor preservation, and ODT round-trip. No full test suite.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-12-02T15:26:14.559Z — VERIFY — ok

By: CODER

Note: Targeted Writer Vitest per Verify Steps passed, 182 tests in 16 files. Seven pinned redlineFrame cases, visible and hidden anchors, preserved native format identity, page story paint and ODT round trip passed. Production build, Writer resources (2 tests), boundaries, source tree and provenance, JSDoc, file size, scoped ESLint and Prettier, policy routing, doctor and diff checks passed. No full suite.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-02T15:25:50.142Z, excerpt_hash=sha256:cf1f5ba5478ed61c6a56ce7a0794aec91b16f566476e29bda334e8aba6e94ab9

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office-writer/.agentplane/tasks/202612021512-PVV2YX/blueprint/resolved-snapshot.json
- old_digest: c4c4029863ca4b942ad73ba408b492f92046f3b11b9cb42ba8ba092c63af6976
- current_digest: c4c4029863ca4b942ad73ba408b492f92046f3b11b9cb42ba8ba092c63af6976
- route_changed: no
- safe_command: agentplane blueprint snapshot 202612021512-PVV2YX

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202612021512-PVV2YX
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

The seven pinned testRedlineFrame fixtures exercise UNO model shape cardinality. The port also checks browser attachment and hidden paint separately. The four fixtures with saved deleted content required restoration of adjacent text paragraphs and the original full-para fly anchors through the native ALLFLYS move. The at-paragraph iterator-address behavior is retained and recorded as WRITER-823. Structural tracked deletions and the delete-last-paragraph content move remain outside this checkpoint.

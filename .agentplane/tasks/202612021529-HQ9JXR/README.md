---
id: "202612021529-HQ9JXR"
title: "Display tracked Writer table rows and cells in their native layout"
result_summary: "Writer formats and paints tracked table rows and cells, hides deleted table content from layout and search, and round-trips the native tracking item."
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
  - "Run production build, resource and source checks, scoped lint and format, doctor, policy routing and clean diff. No full test suite."
  - "npm run test:writer -- --maxWorkers 2 WriterTableRedlines.test.tsx WriterSearchRedlines.test.tsx WriterRedlineAnchors.test.tsx native-table-layout-split.test.ts native-table-frame native-table-headline odt-table-roundtrip.test.ts native-row-cell-export-items.test.ts odt-redlines.test.ts"
plan_approval:
  state: "approved"
  updated_at: "2026-12-02T15:29:58.290Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-12-02T15:46:07.556Z"
  updated_by: "CODER"
  note: "207 targeted Writer tests in 28 files and seven shared XML parser tests passed. Pinned table pagination, author backgrounds, whole table deletion and joined text, cell search exclusion, and ODT/Worker round trips passed. Build, Writer resources, dependencies, source tree and provenance, JSDoc, file size, scoped ESLint and Prettier, routing, doctor and diff checks passed."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-12-02T15:46:08.995Z"
  updated_by: "EVALUATOR"
  note: "Writer applies the pinned structural redline rules to table frames, paints native row or cell fills and keeps the original table model."
  evaluated_sha: "b61070188064efd811a2a16d30bb8e21179908e5"
  blueprint_digest: "eb74480220b6ff9907de59cd8959b747eb2b831b353fe82cd87ac3f59b7f349c"
  evidence_refs:
    - ".agentplane/tasks/202612021529-HQ9JXR/README.md"
    - ".agentplane/tasks/202612021529-HQ9JXR/quality/20261202-154608995-recovery-context/quality-report.json"
    - ".agentplane/tasks/202612021529-HQ9JXR/quality/20261202-154608995-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202612021529-HQ9JXR/quality/20261202-154608995-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202612021529-HQ9JXR/blueprint/resolved-snapshot.json"
    - "apps/office/src/sw/browser/presentation/WriterTableRedlines.test.tsx"
    - "207 Writer tests, 7 shared XML tests, production build and structural checks passed"
  findings:
    - "Tests verify three pinned LibreOffice fixtures and table rows, cells, merged text, search and ODT ingress through normal entry points."
commit:
  hash: "b61070188064efd811a2a16d30bb8e21179908e5"
  message: "🧩 HQ9JXR code: Display tracked Writer table rows and cells"
comments:
  -
    author: "CODER"
    body: "Start: Display tracked Writer table rows and cells in their native layout. Guided shortcut created the task, approved the plan, and entered execution."
  -
    author: "CODER"
    body: "Verified: 207 targeted Writer tests and seven shared parser tests passed, including the pinned table visibility, color and whole-table fixtures. Build and source checks passed."
events:
  -
    type: "status"
    at: "2026-12-02T15:29:58.291Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Display tracked Writer table rows and cells in their native layout. Guided shortcut created the task, approved the plan, and entered execution."
  -
    type: "verify"
    at: "2026-12-02T15:46:07.556Z"
    author: "CODER"
    state: "ok"
    note: "207 targeted Writer tests in 28 files and seven shared XML parser tests passed. Pinned table pagination, author backgrounds, whole table deletion and joined text, cell search exclusion, and ODT/Worker round trips passed. Build, Writer resources, dependencies, source tree and provenance, JSDoc, file size, scoped ESLint and Prettier, routing, doctor and diff checks passed."
  -
    type: "status"
    at: "2026-12-02T15:47:42.557Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: 207 targeted Writer tests and seven shared parser tests passed, including the pinned table visibility, color and whole-table fixtures. Build and source checks passed."
doc_version: 3
doc_updated_at: "2026-12-02T15:47:42.558Z"
doc_updated_by: "CODER"
description: "Connect tracked table row and cell changes already represented by model redlines to Writer view geometry, author backgrounds and searchable text. Port the native HasTextChangesOnly row and cell attribute classification with ODF and document Worker transfer. Include native full-table hiding when all rows are deleted and the pinned table layout and paint fixtures."
sections:
  Summary: |-
    Display tracked Writer table rows and cells in their native layout

    Connect tracked table row and cell changes already represented by model redlines to Writer view geometry, author backgrounds and searchable text. Port the native HasTextChangesOnly row and cell attribute classification with ODF and document Worker transfer. Include native full-table hiding when all rows are deleted and the pinned table layout and paint fixtures.
  Scope: |-
    - In scope: Connect tracked table row and cell changes already represented by model redlines to Writer view geometry, author backgrounds and searchable text. Port the native HasTextChangesOnly row and cell attribute classification with ODF and document Worker transfer. Include native full-table hiding when all rows are deleted and the pinned table layout and paint fixtures.
    - Out of scope: unrelated refactors not required for "Display tracked Writer table rows and cells in their native layout".
  Plan: "Use the original frame-format item and ranges as the cross-module contract. Port row and cell redline classification in the table model, honor it when constructing and paginating table frames, and paint native backgrounds. Preserve original model indices, selections across visible cells and export ownership. Round-trip the item through the existing ODF and Worker paths. Verify both pinned fixtures, partial cell coverage, empty and fully hidden tables, and nearby table and search behavior."
  Verify Steps: |-
    npm run test:writer -- --maxWorkers 2 WriterTableRedlines.test.tsx WriterSearchRedlines.test.tsx WriterRedlineAnchors.test.tsx native-table-layout-split.test.ts native-table-frame native-table-headline odt-table-roundtrip.test.ts native-row-cell-export-items.test.ts odt-redlines.test.ts native-table-cursor-rings native-row-measurement odt-named-paragraph-ownership.test.ts

    Run npm run test:shared -- --maxWorkers 2 native-empty-orientation.test.ts for the shared XML table parser.

    Verify pinned tdf144057 pagination and source row numbers, changed_table_rows fills and ODT/Worker transfer, and testTdf155187_TableInTextChange paint with hidden table and joined body text. Verify search excludes omitted cells and model positions are retained. Check WRITER-824.

    Run npm run build, npm run check:writer-resources, npm run check:dependencies, npm run check:source-tree, npm run check:source-provenance, npm run check:docs, npm run check:file-size, scoped ESLint and Prettier, ap doctor, node .agentplane/policy/check-routing.mjs and git diff --check. Check git status --short --untracked-files=all before closeout. No full test suite.
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-12-02T15:46:07.556Z — VERIFY — ok

    By: CODER

    Note: 207 targeted Writer tests in 28 files and seven shared XML parser tests passed. Pinned table pagination, author backgrounds, whole table deletion and joined text, cell search exclusion, and ODT/Worker round trips passed. Build, Writer resources, dependencies, source tree and provenance, JSDoc, file size, scoped ESLint and Prettier, routing, doctor and diff checks passed.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-02T15:41:20.767Z, excerpt_hash=sha256:c10484efa7ad0a4a806e27b580ed55daa702171b337e7b9b0719bffd97d64f1b

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office-writer/.agentplane/tasks/202612021529-HQ9JXR/blueprint/resolved-snapshot.json
    - old_digest: eb74480220b6ff9907de59cd8959b747eb2b831b353fe82cd87ac3f59b7f349c
    - current_digest: eb74480220b6ff9907de59cd8959b747eb2b831b353fe82cd87ac3f59b7f349c
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202612021529-HQ9JXR

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202612021529-HQ9JXR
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
  Findings: "The pinned FODT fixtures exposed a missing UNO paragraph-style lookup for materializable internal table styles. The existing native style pool now supplies the collection to table import. The row scan preserves the upstream end-of-redline-table condition recorded as WRITER-824. This display and round-trip work covers the existing text redline and table frame models. Structural change recording and acceptance/rejection remain separate document operations."
id_source: "generated"
---
## Summary

Display tracked Writer table rows and cells in their native layout

Connect tracked table row and cell changes already represented by model redlines to Writer view geometry, author backgrounds and searchable text. Port the native HasTextChangesOnly row and cell attribute classification with ODF and document Worker transfer. Include native full-table hiding when all rows are deleted and the pinned table layout and paint fixtures.

## Scope

- In scope: Connect tracked table row and cell changes already represented by model redlines to Writer view geometry, author backgrounds and searchable text. Port the native HasTextChangesOnly row and cell attribute classification with ODF and document Worker transfer. Include native full-table hiding when all rows are deleted and the pinned table layout and paint fixtures.
- Out of scope: unrelated refactors not required for "Display tracked Writer table rows and cells in their native layout".

## Plan

Use the original frame-format item and ranges as the cross-module contract. Port row and cell redline classification in the table model, honor it when constructing and paginating table frames, and paint native backgrounds. Preserve original model indices, selections across visible cells and export ownership. Round-trip the item through the existing ODF and Worker paths. Verify both pinned fixtures, partial cell coverage, empty and fully hidden tables, and nearby table and search behavior.

## Verify Steps

npm run test:writer -- --maxWorkers 2 WriterTableRedlines.test.tsx WriterSearchRedlines.test.tsx WriterRedlineAnchors.test.tsx native-table-layout-split.test.ts native-table-frame native-table-headline odt-table-roundtrip.test.ts native-row-cell-export-items.test.ts odt-redlines.test.ts native-table-cursor-rings native-row-measurement odt-named-paragraph-ownership.test.ts

Run npm run test:shared -- --maxWorkers 2 native-empty-orientation.test.ts for the shared XML table parser.

Verify pinned tdf144057 pagination and source row numbers, changed_table_rows fills and ODT/Worker transfer, and testTdf155187_TableInTextChange paint with hidden table and joined body text. Verify search excludes omitted cells and model positions are retained. Check WRITER-824.

Run npm run build, npm run check:writer-resources, npm run check:dependencies, npm run check:source-tree, npm run check:source-provenance, npm run check:docs, npm run check:file-size, scoped ESLint and Prettier, ap doctor, node .agentplane/policy/check-routing.mjs and git diff --check. Check git status --short --untracked-files=all before closeout. No full test suite.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-12-02T15:46:07.556Z — VERIFY — ok

By: CODER

Note: 207 targeted Writer tests in 28 files and seven shared XML parser tests passed. Pinned table pagination, author backgrounds, whole table deletion and joined text, cell search exclusion, and ODT/Worker round trips passed. Build, Writer resources, dependencies, source tree and provenance, JSDoc, file size, scoped ESLint and Prettier, routing, doctor and diff checks passed.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-02T15:41:20.767Z, excerpt_hash=sha256:c10484efa7ad0a4a806e27b580ed55daa702171b337e7b9b0719bffd97d64f1b

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office-writer/.agentplane/tasks/202612021529-HQ9JXR/blueprint/resolved-snapshot.json
- old_digest: eb74480220b6ff9907de59cd8959b747eb2b831b353fe82cd87ac3f59b7f349c
- current_digest: eb74480220b6ff9907de59cd8959b747eb2b831b353fe82cd87ac3f59b7f349c
- route_changed: no
- safe_command: agentplane blueprint snapshot 202612021529-HQ9JXR

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202612021529-HQ9JXR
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

The pinned FODT fixtures exposed a missing UNO paragraph-style lookup for materializable internal table styles. The existing native style pool now supplies the collection to table import. The row scan preserves the upstream end-of-redline-table condition recorded as WRITER-824. This display and round-trip work covers the existing text redline and table frame models. Structural change recording and acceptance/rejection remain separate document operations.

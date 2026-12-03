---
id: "202612020950-EBW40F"
title: "Preserve Writer style automatic update across document transport"
result_summary: "Writer persists paragraph and frame style automatic update through the ODT filter and worker graph, and restores paragraph style automatic update from DOCX."
status: "DONE"
priority: "med"
owner: "CODER"
revision: 13
origin:
  system: "manual"
depends_on: []
tags:
  - "code"
verify: []
plan_approval:
  state: "approved"
  updated_at: "2026-12-02T09:50:55.709Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-12-02T10:05:26.038Z"
  updated_by: "CODER"
  note: "Passed 52 focused Writer tests in six suites covering UNO, named styles, ODT/DOCX, worker snapshot boundaries and Frame style application. Office build, JSDoc, changed-source ESLint, source layout, module boundaries, provenance, size and git diff checks passed."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-12-02T10:06:06.088Z"
  updated_by: "EVALUATOR"
  note: "The native style flag now roundtrips through the approved document paths."
  evaluated_sha: "1d067c683ad2ac7f02fbb03bf29669dc928b8094"
  blueprint_digest: "2fae5f08806934c5df936c54adcd44d0891b29f991540941af0d5214973c4a9f"
  evidence_refs:
    - ".agentplane/tasks/202612020950-EBW40F/README.md"
    - ".agentplane/tasks/202612020950-EBW40F/quality/20261202-100606088-recovery-context/quality-report.json"
    - ".agentplane/tasks/202612020950-EBW40F/quality/20261202-100606088-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202612020950-EBW40F/quality/20261202-100606088-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202612020950-EBW40F/blueprint/resolved-snapshot.json"
    - "52 scoped Writer tests, Office build, TypeScript, ESLint, JSDoc, source tree, dependencies, provenance, file-size and diff checks."
  findings:
    - "Values live on the actual format owners; ODF omission, DOCX paragraph-only import, and old worker records keep their source defaults."
commit:
  hash: "1d067c683ad2ac7f02fbb03bf29669dc928b8094"
  message: "🧩 EBW40F code: Preserve Writer style automatic update on reopening"
comments:
  -
    author: "CODER"
    body: "Start: continue direct-mode task in current checkout."
  -
    author: "CODER"
    body: "Verified: 52 focused Writer tests, Office build, static checks, and Chromium save and reopen through browser storage and ODT."
events:
  -
    type: "status"
    at: "2026-12-02T09:51:11.312Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: continue direct-mode task in current checkout."
  -
    type: "verify"
    at: "2026-12-02T10:05:26.038Z"
    author: "CODER"
    state: "ok"
    note: "Passed 52 focused Writer tests in six suites covering UNO, named styles, ODT/DOCX, worker snapshot boundaries and Frame style application. Office build, JSDoc, changed-source ESLint, source layout, module boundaries, provenance, size and git diff checks passed."
  -
    type: "status"
    at: "2026-12-02T12:13:59.630Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: 52 focused Writer tests, Office build, static checks, and Chromium save and reopen through browser storage and ODT."
doc_version: 3
doc_updated_at: "2026-12-02T12:13:59.630Z"
doc_updated_by: "CODER"
description: "Connect the existing Paragraph and Frame template flag to native UNO properties, ODF import/export, DOCX paragraph style import, and the Writer worker codec. Preserve native defaults and validate reopening without changing save policy."
sections:
  Summary: "Preserve the native automatic-update flag exposed by the Paragraph and Frame style organizers."
  Scope: "Writer style UNO properties, ODF named paragraph and frame styles, DOCX paragraph style import, browser worker codec and focused regression coverage. Keep document-open and saving policy unchanged."
  Plan: "Trace the native IsAutoUpdate style property. Bind ODF and DOCX import/export and the worker codec to the existing format field. Verify real template updates survive both transport and reopening, and preserve unsupported families and prior snapshot defaults."
  Verify Steps: "Run focused Writer UNO style, ODF/DOCX and worker codec tests and Office type/build checks. Exercise false and true, default values, legacy records, family admission and roundtrips from accepted style organizers. Run changed-source and registry checks."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-12-02T10:05:26.038Z — VERIFY — ok

    By: CODER

    Note: Passed 52 focused Writer tests in six suites covering UNO, named styles, ODT/DOCX, worker snapshot boundaries and Frame style application. Office build, JSDoc, changed-source ESLint, source layout, module boundaries, provenance, size and git diff checks passed.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-02T10:05:04.772Z, excerpt_hash=sha256:27562f778a044e272fae9228c86dd5a8fae473d58f274192125a62153d7fe663

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office-writer/.agentplane/tasks/202612020950-EBW40F/blueprint/resolved-snapshot.json
    - old_digest: 2fae5f08806934c5df936c54adcd44d0891b29f991540941af0d5214973c4a9f
    - current_digest: 2fae5f08806934c5df936c54adcd44d0891b29f991540941af0d5214973c4a9f
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202612020950-EBW40F

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202612020950-EBW40F
    - diagnostic_command: none
    - source_of_truth: route=task_next_action diagnostic=task_next_action remote=not_checked
    - freshness: route=computed_local remote=remote_skipped
    - repeat_allowed: false
    - repeat_stop_condition: do not repeat task verify-show; complete the approved semantic work and verification before recomputing the route
    - risks: none

    <!-- END VERIFICATION RESULTS -->
  Rollback Plan: "Revert the style transport and property changes without touching the style editors or file operations."
  Findings: "The named paragraph and Frame style dialogs update native format owners. The missing ODF style header and worker transport mappings lost those values when reopening. DOCX export already emitted autoRedefine and the import now restores it for paragraph styles. The pinned generic UNO reset retains the flag, as documented in WRITER-815. Scoped tests cover native style admission, ODT reopen, DOCX roundtrip, explicit false on the built-in Labels frame style and legacy worker records. The equivalent DOCX styles.xml assertion is present in sw/qa/extras/ooxmlexport/ooxmlexport3.cxx. Additional Chromium verification on the built Office app enabled automatic update through the Styles sidebar for Heading 1 and Frame, then reopened a locally saved copy after reload, and imported the exported ODT in a fresh browser session. Both dialogs showed the flag still checked on each reopen. The ODT styles.xml contained style:auto-update=true for Heading 1 and Frame. RTF is outside this verification scope."
id_source: "generated"
---
## Summary

Preserve the native automatic-update flag exposed by the Paragraph and Frame style organizers.

## Scope

Writer style UNO properties, ODF named paragraph and frame styles, DOCX paragraph style import, browser worker codec and focused regression coverage. Keep document-open and saving policy unchanged.

## Plan

Trace the native IsAutoUpdate style property. Bind ODF and DOCX import/export and the worker codec to the existing format field. Verify real template updates survive both transport and reopening, and preserve unsupported families and prior snapshot defaults.

## Verify Steps

Run focused Writer UNO style, ODF/DOCX and worker codec tests and Office type/build checks. Exercise false and true, default values, legacy records, family admission and roundtrips from accepted style organizers. Run changed-source and registry checks.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-12-02T10:05:26.038Z — VERIFY — ok

By: CODER

Note: Passed 52 focused Writer tests in six suites covering UNO, named styles, ODT/DOCX, worker snapshot boundaries and Frame style application. Office build, JSDoc, changed-source ESLint, source layout, module boundaries, provenance, size and git diff checks passed.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-02T10:05:04.772Z, excerpt_hash=sha256:27562f778a044e272fae9228c86dd5a8fae473d58f274192125a62153d7fe663

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office-writer/.agentplane/tasks/202612020950-EBW40F/blueprint/resolved-snapshot.json
- old_digest: 2fae5f08806934c5df936c54adcd44d0891b29f991540941af0d5214973c4a9f
- current_digest: 2fae5f08806934c5df936c54adcd44d0891b29f991540941af0d5214973c4a9f
- route_changed: no
- safe_command: agentplane blueprint snapshot 202612020950-EBW40F

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202612020950-EBW40F
- diagnostic_command: none
- source_of_truth: route=task_next_action diagnostic=task_next_action remote=not_checked
- freshness: route=computed_local remote=remote_skipped
- repeat_allowed: false
- repeat_stop_condition: do not repeat task verify-show; complete the approved semantic work and verification before recomputing the route
- risks: none

<!-- END VERIFICATION RESULTS -->

## Rollback Plan

Revert the style transport and property changes without touching the style editors or file operations.

## Findings

The named paragraph and Frame style dialogs update native format owners. The missing ODF style header and worker transport mappings lost those values when reopening. DOCX export already emitted autoRedefine and the import now restores it for paragraph styles. The pinned generic UNO reset retains the flag, as documented in WRITER-815. Scoped tests cover native style admission, ODT reopen, DOCX roundtrip, explicit false on the built-in Labels frame style and legacy worker records. The equivalent DOCX styles.xml assertion is present in sw/qa/extras/ooxmlexport/ooxmlexport3.cxx. Additional Chromium verification on the built Office app enabled automatic update through the Styles sidebar for Heading 1 and Frame, then reopened a locally saved copy after reload, and imported the exported ODT in a fresh browser session. Both dialogs showed the flag still checked on each reopen. The ODT styles.xml contained style:auto-update=true for Heading 1 and Frame. RTF is outside this verification scope.

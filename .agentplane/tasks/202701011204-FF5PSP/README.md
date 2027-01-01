---
id: "202701011204-FF5PSP"
title: "Check Calc grid and input line keyboard ownership at IME boundaries"
result_summary: "Keep Calc grid and input shortcuts out of IME key processing"
status: "DONE"
priority: "med"
owner: "CODER"
revision: 10
origin:
  system: "manual"
depends_on: []
tags:
  - "code"
verify: []
plan_approval:
  state: "approved"
  updated_at: "2027-01-01T12:05:00.708Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2027-01-01T12:07:07.494Z"
  updated_by: "CODER"
  note: "Passed 10 Calc workbench tests, 12 targeted Chrome IME scenarios across Calc and Writer, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2027-01-01T12:07:08.023Z"
  updated_by: "EVALUATOR"
  note: "Keep Calc grid and input shortcuts out of IME key processing"
  evaluated_sha: "114b46cd4b2e46213ccf2db0c716577b16bcd10d"
  blueprint_digest: "ceff6d074be5a93ebba275d13fbfeba7a07476ad1d030dc0ba9b3cfc59ce6e09"
  evidence_refs:
    - ".agentplane/tasks/202701011204-FF5PSP/README.md"
    - ".agentplane/tasks/202701011204-FF5PSP/quality/20270101-120708023-recovery-context/quality-report.json"
    - ".agentplane/tasks/202701011204-FF5PSP/quality/20270101-120708023-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202701011204-FF5PSP/quality/20270101-120708023-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202701011204-FF5PSP/blueprint/resolved-snapshot.json"
    - "114b46cd4b2e46213ccf2db0c716577b16bcd10d"
  findings:
    - "Passed 10 Calc workbench tests, 12 targeted Chrome IME scenarios across Calc and Writer, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
commit:
  hash: "114b46cd4b2e46213ccf2db0c716577b16bcd10d"
  message: "🐛 FF5PSP code: Keep Calc grid and input shortcuts out of IME key processing"
comments:
  -
    author: "CODER"
    body: "Start: Compare Calc keyboard dispatch across IME boundaries with existing native input routing."
  -
    author: "CODER"
    body: "Verified: Passed 10 Calc workbench tests, 12 targeted Chrome IME scenarios across Calc and Writer, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
events:
  -
    type: "status"
    at: "2027-01-01T12:05:01.085Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Compare Calc keyboard dispatch across IME boundaries with existing native input routing."
  -
    type: "verify"
    at: "2027-01-01T12:07:07.494Z"
    author: "CODER"
    state: "ok"
    note: "Passed 10 Calc workbench tests, 12 targeted Chrome IME scenarios across Calc and Writer, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
  -
    type: "status"
    at: "2027-01-01T12:08:18.591Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: Passed 10 Calc workbench tests, 12 targeted Chrome IME scenarios across Calc and Writer, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
doc_version: 3
doc_updated_at: "2027-01-01T12:08:18.592Z"
doc_updated_by: "CODER"
description: "Verify existing Calc cursor, selection and input commands against native input method routing. Fix reproducible key handling discrepancies and cover with targeted checks."
sections:
  Summary: |-
    Check Calc grid and input line keyboard ownership at IME boundaries

    Verify existing Calc cursor, selection and input commands against native input method routing. Fix reproducible key handling discrepancies and cover with targeted checks.
  Scope: "Existing Calc workbench keyboard paths, focused Calc tests, shared VCL browser keyboard predicate extracted from Writer and its import. No command expansion."
  Plan: "Reproduce premature Calc keyboard dispatch at IME boundaries, share the Writer process key predicate in VCL, apply it to affected Calc routing and verify ordinary keyboard behavior resumes."
  Verify Steps: "Compare pinned gridwin.cxx and inputwin.cxx. Run focused Calc workbench tests, Vite build, Chrome checks for Calc and Writer IME routing, scoped TypeScript, ESLint, Prettier and git diff --check."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2027-01-01T12:07:07.494Z — VERIFY — ok

    By: CODER

    Note: Passed 10 Calc workbench tests, 12 targeted Chrome IME scenarios across Calc and Writer, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2027-01-01T12:07:06.812Z, excerpt_hash=sha256:fa89a35e58e7a27d26f3f36d40ef637ed79284a7d0cfd23b95d993b8d9f392d1

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202701011204-FF5PSP/blueprint/resolved-snapshot.json
    - old_digest: ceff6d074be5a93ebba275d13fbfeba7a07476ad1d030dc0ba9b3cfc59ce6e09
    - current_digest: ceff6d074be5a93ebba275d13fbfeba7a07476ad1d030dc0ba9b3cfc59ce6e09
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202701011204-FF5PSP

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202701011204-FF5PSP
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
    Scope: Calc grid, cell editor, formula bar, workspace shortcuts and Writer shared browser predicate. Compared sc/source/ui/view/gridwin.cxx:3309 and sc/source/ui/app/inputwin.cxx:1729 extended input ownership in the pinned source. No desktop execution.
    Command: cp .agentplane/tmp/playwright.local.config.ts apps/office/playwright.FF5PSP.config.ts
    Command: cd apps/office && npm run test:calc -- calc-workbench.test.tsx --maxWorkers=1 --testTimeout=120000 -t "IME boundary"
    Command: node_modules/.bin/playwright test --config apps/office/playwright.FF5PSP.config.ts --project calc --project writer --workers=1 --timeout=45000 cell-text-fit.spec.ts writer-viewport.spec.ts -g "IME candidate in a mixed plain"
    Result: fail before fix. Evidence: grid ArrowRight and editor Enter canceled key code 229.
    Command: cd apps/office && ../../node_modules/.bin/vite build
    Command: cd apps/office && npm run test:calc -- calc-workbench.test.tsx --maxWorkers=1 --testTimeout=120000
    Command: node_modules/.bin/playwright test --config apps/office/playwright.FF5PSP.config.ts --project calc --project writer --workers=1 --timeout=45000 cell-text-fit.spec.ts writer-viewport.spec.ts -g "IME"
    Command: git diff --check && node_modules/.bin/eslint apps/office/src/sw/browser/editor/browser-writer-edit-window.ts apps/office/src/vcl/browser/input-method.ts apps/office/src/sc/browser/presentation/calc-workbench.tsx apps/office/src/sc/browser/presentation/calc-workbench-keys.ts apps/office/src/sc/browser/presentation/calc-workbench.test.tsx apps/office/e2e/calc/cell-text-fit.spec.ts && node_modules/.bin/prettier --check apps/office/src/sw/browser/editor/browser-writer-edit-window.ts apps/office/src/vcl/browser/input-method.ts apps/office/src/sc/browser/presentation/calc-workbench.tsx apps/office/src/sc/browser/presentation/calc-workbench-keys.ts apps/office/src/sc/browser/presentation/calc-workbench.test.tsx apps/office/e2e/calc/cell-text-fit.spec.ts
    Command: node -e 'const ts=require("typescript"), path=require("path"), cf=ts.readConfigFile("apps/office/tsconfig.json",ts.sys.readFile), config=ts.parseJsonConfigFileContent(cf.config,ts.sys,path.resolve("apps/office")), names=process.argv.slice(1).map(f=>path.resolve(f)), prog=ts.createProgram([...names,"apps/office/src/test/setup.ts",...config.fileNames.filter(x=>x.endsWith(".d.ts"))],{...config.options,types:[...config.options.types,"node"],noEmit:true}); for(const n of names){const f=prog.getSourceFile(n);for(const d of [...prog.getSyntacticDiagnostics(f),...prog.getSemanticDiagnostics(f)]){console.log(n,d.code,ts.flattenDiagnosticMessageText(d.messageText," "));process.exitCode=1}}' apps/office/src/sw/browser/editor/browser-writer-edit-window.ts apps/office/src/vcl/browser/input-method.ts apps/office/src/sc/browser/presentation/calc-workbench.tsx apps/office/src/sc/browser/presentation/calc-workbench-keys.ts apps/office/src/sc/browser/presentation/calc-workbench.test.tsx apps/office/e2e/calc/cell-text-fit.spec.ts
    Result: pass. Evidence: 10 workbench checks including grid, local editor and input line, six Chrome Calc and six Writer scenarios. CDP composition with synthetic process key events. Static checks clean and build succeeded. Temporary Chrome config removed.
id_source: "generated"
---
## Summary

Check Calc grid and input line keyboard ownership at IME boundaries

Verify existing Calc cursor, selection and input commands against native input method routing. Fix reproducible key handling discrepancies and cover with targeted checks.

## Scope

Existing Calc workbench keyboard paths, focused Calc tests, shared VCL browser keyboard predicate extracted from Writer and its import. No command expansion.

## Plan

Reproduce premature Calc keyboard dispatch at IME boundaries, share the Writer process key predicate in VCL, apply it to affected Calc routing and verify ordinary keyboard behavior resumes.

## Verify Steps

Compare pinned gridwin.cxx and inputwin.cxx. Run focused Calc workbench tests, Vite build, Chrome checks for Calc and Writer IME routing, scoped TypeScript, ESLint, Prettier and git diff --check.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2027-01-01T12:07:07.494Z — VERIFY — ok

By: CODER

Note: Passed 10 Calc workbench tests, 12 targeted Chrome IME scenarios across Calc and Writer, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2027-01-01T12:07:06.812Z, excerpt_hash=sha256:fa89a35e58e7a27d26f3f36d40ef637ed79284a7d0cfd23b95d993b8d9f392d1

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202701011204-FF5PSP/blueprint/resolved-snapshot.json
- old_digest: ceff6d074be5a93ebba275d13fbfeba7a07476ad1d030dc0ba9b3cfc59ce6e09
- current_digest: ceff6d074be5a93ebba275d13fbfeba7a07476ad1d030dc0ba9b3cfc59ce6e09
- route_changed: no
- safe_command: agentplane blueprint snapshot 202701011204-FF5PSP

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202701011204-FF5PSP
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

Scope: Calc grid, cell editor, formula bar, workspace shortcuts and Writer shared browser predicate. Compared sc/source/ui/view/gridwin.cxx:3309 and sc/source/ui/app/inputwin.cxx:1729 extended input ownership in the pinned source. No desktop execution.
Command: cp .agentplane/tmp/playwright.local.config.ts apps/office/playwright.FF5PSP.config.ts
Command: cd apps/office && npm run test:calc -- calc-workbench.test.tsx --maxWorkers=1 --testTimeout=120000 -t "IME boundary"
Command: node_modules/.bin/playwright test --config apps/office/playwright.FF5PSP.config.ts --project calc --project writer --workers=1 --timeout=45000 cell-text-fit.spec.ts writer-viewport.spec.ts -g "IME candidate in a mixed plain"
Result: fail before fix. Evidence: grid ArrowRight and editor Enter canceled key code 229.
Command: cd apps/office && ../../node_modules/.bin/vite build
Command: cd apps/office && npm run test:calc -- calc-workbench.test.tsx --maxWorkers=1 --testTimeout=120000
Command: node_modules/.bin/playwright test --config apps/office/playwright.FF5PSP.config.ts --project calc --project writer --workers=1 --timeout=45000 cell-text-fit.spec.ts writer-viewport.spec.ts -g "IME"
Command: git diff --check && node_modules/.bin/eslint apps/office/src/sw/browser/editor/browser-writer-edit-window.ts apps/office/src/vcl/browser/input-method.ts apps/office/src/sc/browser/presentation/calc-workbench.tsx apps/office/src/sc/browser/presentation/calc-workbench-keys.ts apps/office/src/sc/browser/presentation/calc-workbench.test.tsx apps/office/e2e/calc/cell-text-fit.spec.ts && node_modules/.bin/prettier --check apps/office/src/sw/browser/editor/browser-writer-edit-window.ts apps/office/src/vcl/browser/input-method.ts apps/office/src/sc/browser/presentation/calc-workbench.tsx apps/office/src/sc/browser/presentation/calc-workbench-keys.ts apps/office/src/sc/browser/presentation/calc-workbench.test.tsx apps/office/e2e/calc/cell-text-fit.spec.ts
Command: node -e 'const ts=require("typescript"), path=require("path"), cf=ts.readConfigFile("apps/office/tsconfig.json",ts.sys.readFile), config=ts.parseJsonConfigFileContent(cf.config,ts.sys,path.resolve("apps/office")), names=process.argv.slice(1).map(f=>path.resolve(f)), prog=ts.createProgram([...names,"apps/office/src/test/setup.ts",...config.fileNames.filter(x=>x.endsWith(".d.ts"))],{...config.options,types:[...config.options.types,"node"],noEmit:true}); for(const n of names){const f=prog.getSourceFile(n);for(const d of [...prog.getSyntacticDiagnostics(f),...prog.getSemanticDiagnostics(f)]){console.log(n,d.code,ts.flattenDiagnosticMessageText(d.messageText," "));process.exitCode=1}}' apps/office/src/sw/browser/editor/browser-writer-edit-window.ts apps/office/src/vcl/browser/input-method.ts apps/office/src/sc/browser/presentation/calc-workbench.tsx apps/office/src/sc/browser/presentation/calc-workbench-keys.ts apps/office/src/sc/browser/presentation/calc-workbench.test.tsx apps/office/e2e/calc/cell-text-fit.spec.ts
Result: pass. Evidence: 10 workbench checks including grid, local editor and input line, six Chrome Calc and six Writer scenarios. CDP composition with synthetic process key events. Static checks clean and build succeeded. Temporary Chrome config removed.

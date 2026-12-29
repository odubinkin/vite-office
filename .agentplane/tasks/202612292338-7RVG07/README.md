---
id: "202612292338-7RVG07"
title: "Audit connected Writer and Calc toolbar icon presentation"
result_summary: "Restore Writer Navigator outline level icon and radio menu"
status: "DONE"
priority: "med"
owner: "CODER"
revision: 9
origin:
  system: "manual"
depends_on: []
tags:
  - "code"
verify: []
plan_approval:
  state: "approved"
  updated_at: "2026-12-29T23:41:23.459Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-12-29T23:44:35.228Z"
  updated_by: "CODER"
  note: "Passed 18 targeted unit tests and 18 Chrome scenarios, 127 icon placement checks, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-12-29T23:44:35.751Z"
  updated_by: "EVALUATOR"
  note: "Restore Writer Navigator outline level icon and radio menu"
  evaluated_sha: "49c123c8126b57142b0113d47c4edf4fb8a40c95"
  blueprint_digest: "adc7e3e099c0838741e2e1971fbdf360e1e11420fadbad85c04726cdb8ca55d2"
  evidence_refs:
    - ".agentplane/tasks/202612292338-7RVG07/README.md"
    - ".agentplane/tasks/202612292338-7RVG07/quality/20261229-234435751-recovery-context/quality-report.json"
    - ".agentplane/tasks/202612292338-7RVG07/quality/20261229-234435751-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202612292338-7RVG07/quality/20261229-234435751-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202612292338-7RVG07/blueprint/resolved-snapshot.json"
    - "49c123c8126b57142b0113d47c4edf4fb8a40c95"
  findings:
    - "Passed 18 targeted unit tests and 18 Chrome scenarios, 127 icon placement checks, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
commit:
  hash: "49c123c8126b57142b0113d47c4edf4fb8a40c95"
  message: "🐛 7RVG07 code: Restore Writer Navigator outline level icon and radio menu"
comments:
  -
    author: "CODER"
    body: "Start: Correct the existing Writer Navigator icon menu and verify it against pinned resources."
  -
    author: "CODER"
    body: "Verified: Passed 18 targeted unit tests and 18 Chrome scenarios, 127 icon placement checks, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
events:
  -
    type: "status"
    at: "2026-12-29T23:41:23.820Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Correct the existing Writer Navigator icon menu and verify it against pinned resources."
  -
    type: "verify"
    at: "2026-12-29T23:44:35.228Z"
    author: "CODER"
    state: "ok"
    note: "Passed 18 targeted unit tests and 18 Chrome scenarios, 127 icon placement checks, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
  -
    type: "status"
    at: "2026-12-29T23:45:42.933Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: Passed 18 targeted unit tests and 18 Chrome scenarios, 127 icon placement checks, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
doc_version: 3
doc_updated_at: "2026-12-29T23:45:42.934Z"
doc_updated_by: "CODER"
description: "Compare existing toolbar controls to pinned UI resources, correct verified icon or label presentation mismatches and guard accessible button names. No new commands."
sections:
  Summary: |-
    Audit connected Writer and Calc toolbar icon presentation

    Compare existing toolbar controls to pinned UI resources, correct verified icon or label presentation mismatches and guard accessible button names. No new commands.
  Scope: |-
    - In scope: Compare existing toolbar controls to pinned UI resources, correct verified icon or label presentation mismatches and guard accessible button names. No new commands.
    - Out of scope: unrelated refactors not required for "Audit connected Writer and Calc toolbar icon presentation".
  Plan: "Check visible Writer and Calc toolbar button coverage against pinned Colibre aliases and UI declarations. Restore the existing Writer Navigator heading depth control as the source icon menu. Reuse the existing outline-level command, verify checked state, keyboard dismissal, filtering and persistence."
  Verify Steps: "Compare toolbar placements and pinned navigatorpanel.ui, navipi.cxx and Colibre. Run targeted Writer Navigator unit and Chrome scenarios, scoped TypeScript, ESLint, Prettier and git diff --check."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-12-29T23:44:35.228Z — VERIFY — ok

    By: CODER

    Note: Passed 18 targeted unit tests and 18 Chrome scenarios, 127 icon placement checks, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-29T23:44:34.577Z, excerpt_hash=sha256:6370f0d8ef18758c4fd553820bcdabe17fe9d80cde3df3dcc2976dc6b9dc16a8

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612292338-7RVG07/blueprint/resolved-snapshot.json
    - old_digest: adc7e3e099c0838741e2e1971fbdf360e1e11420fadbad85c04726cdb8ca55d2
    - current_digest: adc7e3e099c0838741e2e1971fbdf360e1e11420fadbad85c04726cdb8ca55d2
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202612292338-7RVG07

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202612292338-7RVG07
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
    Command: node_modules/.bin/playwright test --config apps/office/playwright.7RVG07.config.ts --project writer --workers=1 --timeout=45000 writer-navigator.spec.ts -g "Navigator heading tools|Navigator context commands"
    Result: failed before implementation because the toolbar provided a numeric combobox instead of the icon menu. Both scenarios passed after the change.
    Command: python3 - <<'PY'
    import re,json,pathlib
    p=pathlib.Path('apps/office/src')
    v=pathlib.Path('vendor/libreoffice-reference/icon-themes')
    links=dict(x.split()[:2] for x in (v/'colibre/links.txt').read_text().splitlines() if len(x.split())>1 and not x.startswith('#'))
    icons={}
    for f in (p/'framework/browser/presentation').glob('*command-icons.ts*'):
     t=f.read_text()
     imports=dict(re.findall('import (\\w+) from ".*?colibre_svg/(.*?).svg"',t))
     for cmd,var in re.findall('"(.uno:.*?)": glyph\\((\\w+)\\)',t):
      name='cmd/sc_'+cmd.split(':')[-1].lower()+'.png'
      expected=links.get(name,name)[:-4]
      actual=imports.get(var)
      icons[cmd]=actual
      if actual!=expected and (v/'colibre_svg'/(expected+'.svg')).exists():print('Mismatch',cmd,actual,expected)
    for file in p.glob('s?/uiconfig/*/*ui.generated.json'):
     for k,t in json.loads(file.read_text())['surfaces'].items():
      if k not in ['standardbar','numobjectbar','tableobjectbar','textobjectbar','formatobjectbar'] or k=='textobjectbar' and file.name.startswith('calc'):continue
      cmds=[i['commandUrl'] for i in t if i.get('visible') and i.get('commandUrl') and i['commandUrl'] not in ['.uno:StyleApply','.uno:CharFontName','.uno:FontHeight']]
      print(file.name,k,len(cmds))
      for cmd in cmds:
       path='colibre_svg/'+icons[cmd]+'.svg'
       assert (v/path).read_bytes()==(p/'icon-themes'/path).read_bytes(),cmd
    PY
    Command: cmp vendor/libreoffice-reference/icon-themes/colibre_svg/sw/res/sc20236.svg apps/office/src/icon-themes/colibre_svg/sw/res/sc20236.svg
    Result: pass. Compared mapped glyphs for 127 visible button placements across Writer numbering, standard, text and table bars and Calc standard and formatting bars. Excluded style and font selectors. The Navigator icon matches the pinned resource.
    Command: cd apps/office && ../../node_modules/.bin/vite build
    Command: cd apps/office && npm run test:writer -- WriterNavigator.test.tsx WriterCommandToolbar.test.tsx --maxWorkers=1 --testTimeout=120000
    Command: node_modules/.bin/playwright test --config apps/office/playwright.7RVG07.config.ts --workers=2 --timeout=60000 writer-navigator.spec.ts calc/standard-toolbar.spec.ts -g "Writer Navigator|connected standard toolbar"
    Command: git diff --check && node_modules/.bin/eslint apps/office/src/sw/browser/presentation/WriterNavigator.tsx apps/office/src/sw/browser/presentation/WriterNavigator.test.tsx apps/office/src/sw/browser/presentation/writer-navigator-menu.ts apps/office/src/sw/browser/presentation/writer-navigator-icons.ts apps/office/e2e/writer-navigator.spec.ts --max-warnings 0 && node_modules/.bin/prettier --check apps/office/src/sw/browser/presentation/WriterNavigator.tsx apps/office/src/sw/browser/presentation/WriterNavigator.test.tsx apps/office/src/sw/browser/presentation/writer-navigator-menu.ts apps/office/src/sw/browser/presentation/writer-navigator-icons.ts apps/office/e2e/writer-navigator.spec.ts
    Command: node -e 'const ts=require("typescript"), path=require("path"), cf=ts.readConfigFile("apps/office/tsconfig.json",ts.sys.readFile), config=ts.parseJsonConfigFileContent(cf.config,ts.sys,path.resolve("apps/office")), names=process.argv.slice(1).map(f=>path.resolve(f)), prog=ts.createProgram([...names,"apps/office/src/test/setup.ts",...config.fileNames.filter(x=>x.endsWith(".d.ts"))],{...config.options,types:[...config.options.types,"node"],noEmit:true}); for(const n of names){const f=prog.getSourceFile(n);for(const d of [...prog.getSyntacticDiagnostics(f),...prog.getSemanticDiagnostics(f)]){console.log(n,d.code,ts.flattenDiagnosticMessageText(d.messageText," "));process.exitCode=1}}' apps/office/src/sw/browser/presentation/WriterNavigator.tsx apps/office/src/sw/browser/presentation/WriterNavigator.test.tsx apps/office/src/sw/browser/presentation/writer-navigator-menu.ts apps/office/src/sw/browser/presentation/writer-navigator-icons.ts apps/office/e2e/writer-navigator.spec.ts
    Result: pass
    Evidence: sw/uiconfig/swriter/ui/navigatorpanel.ui declares the headings GtkMenuToolButton with sw/res/sc20236 and ten radio items. sw/source/uibase/utlui/navipi.cxx toggles the menu, marks the current depth and calls SetOutlineLevel. Verified image decoding, label, keyboard opening, Escape focus, checked state, filtering, persistence and compact window layout.
    Scope: Existing Navigator heading-level filter and targeted toolbar checks. Temporary Chrome config copied from .agentplane/tmp/playwright.local.config.ts and removed.
id_source: "generated"
---
## Summary

Audit connected Writer and Calc toolbar icon presentation

Compare existing toolbar controls to pinned UI resources, correct verified icon or label presentation mismatches and guard accessible button names. No new commands.

## Scope

- In scope: Compare existing toolbar controls to pinned UI resources, correct verified icon or label presentation mismatches and guard accessible button names. No new commands.
- Out of scope: unrelated refactors not required for "Audit connected Writer and Calc toolbar icon presentation".

## Plan

Check visible Writer and Calc toolbar button coverage against pinned Colibre aliases and UI declarations. Restore the existing Writer Navigator heading depth control as the source icon menu. Reuse the existing outline-level command, verify checked state, keyboard dismissal, filtering and persistence.

## Verify Steps

Compare toolbar placements and pinned navigatorpanel.ui, navipi.cxx and Colibre. Run targeted Writer Navigator unit and Chrome scenarios, scoped TypeScript, ESLint, Prettier and git diff --check.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-12-29T23:44:35.228Z — VERIFY — ok

By: CODER

Note: Passed 18 targeted unit tests and 18 Chrome scenarios, 127 icon placement checks, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-29T23:44:34.577Z, excerpt_hash=sha256:6370f0d8ef18758c4fd553820bcdabe17fe9d80cde3df3dcc2976dc6b9dc16a8

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612292338-7RVG07/blueprint/resolved-snapshot.json
- old_digest: adc7e3e099c0838741e2e1971fbdf360e1e11420fadbad85c04726cdb8ca55d2
- current_digest: adc7e3e099c0838741e2e1971fbdf360e1e11420fadbad85c04726cdb8ca55d2
- route_changed: no
- safe_command: agentplane blueprint snapshot 202612292338-7RVG07

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202612292338-7RVG07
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

Command: node_modules/.bin/playwright test --config apps/office/playwright.7RVG07.config.ts --project writer --workers=1 --timeout=45000 writer-navigator.spec.ts -g "Navigator heading tools|Navigator context commands"
Result: failed before implementation because the toolbar provided a numeric combobox instead of the icon menu. Both scenarios passed after the change.
Command: python3 - <<'PY'
import re,json,pathlib
p=pathlib.Path('apps/office/src')
v=pathlib.Path('vendor/libreoffice-reference/icon-themes')
links=dict(x.split()[:2] for x in (v/'colibre/links.txt').read_text().splitlines() if len(x.split())>1 and not x.startswith('#'))
icons={}
for f in (p/'framework/browser/presentation').glob('*command-icons.ts*'):
 t=f.read_text()
 imports=dict(re.findall('import (\\w+) from ".*?colibre_svg/(.*?).svg"',t))
 for cmd,var in re.findall('"(.uno:.*?)": glyph\\((\\w+)\\)',t):
  name='cmd/sc_'+cmd.split(':')[-1].lower()+'.png'
  expected=links.get(name,name)[:-4]
  actual=imports.get(var)
  icons[cmd]=actual
  if actual!=expected and (v/'colibre_svg'/(expected+'.svg')).exists():print('Mismatch',cmd,actual,expected)
for file in p.glob('s?/uiconfig/*/*ui.generated.json'):
 for k,t in json.loads(file.read_text())['surfaces'].items():
  if k not in ['standardbar','numobjectbar','tableobjectbar','textobjectbar','formatobjectbar'] or k=='textobjectbar' and file.name.startswith('calc'):continue
  cmds=[i['commandUrl'] for i in t if i.get('visible') and i.get('commandUrl') and i['commandUrl'] not in ['.uno:StyleApply','.uno:CharFontName','.uno:FontHeight']]
  print(file.name,k,len(cmds))
  for cmd in cmds:
   path='colibre_svg/'+icons[cmd]+'.svg'
   assert (v/path).read_bytes()==(p/'icon-themes'/path).read_bytes(),cmd
PY
Command: cmp vendor/libreoffice-reference/icon-themes/colibre_svg/sw/res/sc20236.svg apps/office/src/icon-themes/colibre_svg/sw/res/sc20236.svg
Result: pass. Compared mapped glyphs for 127 visible button placements across Writer numbering, standard, text and table bars and Calc standard and formatting bars. Excluded style and font selectors. The Navigator icon matches the pinned resource.
Command: cd apps/office && ../../node_modules/.bin/vite build
Command: cd apps/office && npm run test:writer -- WriterNavigator.test.tsx WriterCommandToolbar.test.tsx --maxWorkers=1 --testTimeout=120000
Command: node_modules/.bin/playwright test --config apps/office/playwright.7RVG07.config.ts --workers=2 --timeout=60000 writer-navigator.spec.ts calc/standard-toolbar.spec.ts -g "Writer Navigator|connected standard toolbar"
Command: git diff --check && node_modules/.bin/eslint apps/office/src/sw/browser/presentation/WriterNavigator.tsx apps/office/src/sw/browser/presentation/WriterNavigator.test.tsx apps/office/src/sw/browser/presentation/writer-navigator-menu.ts apps/office/src/sw/browser/presentation/writer-navigator-icons.ts apps/office/e2e/writer-navigator.spec.ts --max-warnings 0 && node_modules/.bin/prettier --check apps/office/src/sw/browser/presentation/WriterNavigator.tsx apps/office/src/sw/browser/presentation/WriterNavigator.test.tsx apps/office/src/sw/browser/presentation/writer-navigator-menu.ts apps/office/src/sw/browser/presentation/writer-navigator-icons.ts apps/office/e2e/writer-navigator.spec.ts
Command: node -e 'const ts=require("typescript"), path=require("path"), cf=ts.readConfigFile("apps/office/tsconfig.json",ts.sys.readFile), config=ts.parseJsonConfigFileContent(cf.config,ts.sys,path.resolve("apps/office")), names=process.argv.slice(1).map(f=>path.resolve(f)), prog=ts.createProgram([...names,"apps/office/src/test/setup.ts",...config.fileNames.filter(x=>x.endsWith(".d.ts"))],{...config.options,types:[...config.options.types,"node"],noEmit:true}); for(const n of names){const f=prog.getSourceFile(n);for(const d of [...prog.getSyntacticDiagnostics(f),...prog.getSemanticDiagnostics(f)]){console.log(n,d.code,ts.flattenDiagnosticMessageText(d.messageText," "));process.exitCode=1}}' apps/office/src/sw/browser/presentation/WriterNavigator.tsx apps/office/src/sw/browser/presentation/WriterNavigator.test.tsx apps/office/src/sw/browser/presentation/writer-navigator-menu.ts apps/office/src/sw/browser/presentation/writer-navigator-icons.ts apps/office/e2e/writer-navigator.spec.ts
Result: pass
Evidence: sw/uiconfig/swriter/ui/navigatorpanel.ui declares the headings GtkMenuToolButton with sw/res/sc20236 and ten radio items. sw/source/uibase/utlui/navipi.cxx toggles the menu, marks the current depth and calls SetOutlineLevel. Verified image decoding, label, keyboard opening, Escape focus, checked state, filtering, persistence and compact window layout.
Scope: Existing Navigator heading-level filter and targeted toolbar checks. Temporary Chrome config copied from .agentplane/tmp/playwright.local.config.ts and removed.

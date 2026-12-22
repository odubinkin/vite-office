/** @fileoverview Lazy production Calc module with one document/controller/frame ownership chain per mounted workspace. */
import { ScDocShell, type ScSizeDevice } from "../../source/ui/docshell/docsh";
import { ScDocument } from "../../inc/document";
import { createBrowserRegexMatcher } from "../../../i18npool/browser/regex-matcher";
import { OdsWorkerClient } from "../filter/xml/ods-worker-client";
/* eslint-disable react-refresh/only-export-components -- The private workspace host belongs to the exported lazy module factory. */
import generated from "../../uiconfig/scalc/calc-ui.generated.json" with { type: "json" };
import { normalizeCommandShortcut } from "../../../framework/browser/accelerators/keymapping";
import { useLastEditedDocument } from "../../../framework/browser/presentation/use-last-edited-document";
import { useEffect, useState } from "react";
import type { BrowserDocumentStore } from "../../../framework/browser/storage/document-store";
import {
  createCalcAppConfig,
  createCalcInputConfig,
  createCalcDisplayProfiles,
  createCalcViewConfig,
} from "../storage/calc-app-options";
import {
  createCalcDocumentStore,
  createCalcAutosave,
  openBrowserCalcDocument,
} from "../workflows/calc-ods-io";
import type { OfficeModuleFactory } from "../../../framework/browser/app/modulemanager";
import { SfxViewFrame } from "../../../sfx2/source/view/viewfrm";
import { createSfxShell } from "../../../sfx2/source/control/shell";
import { BrowserSfxDispatcher } from "../../../framework/browser/dispatch/browser-dispatcher";
import { connectCalcAuditingShell } from "../controller/calc-audit-mode";
import { CalcViewController } from "../controller/calc-view-controller";
import { createCalcCalculationInterface } from "../../sdi/docsh";
import { createCalcLinksInterface } from "../workflows/calc-links-workflow";
import { createCalcFillInterface } from "../../sdi/cellsh.fill";
import { createCalcInputWindowInterface } from "../../sdi/tabvwsh.input-window";
import { createCalcWorksheetAidInterface } from "../../sdi/tabvwsh.visual-aids";
import { createCalcInterface } from "../../sdi/scalc";
import {
  createCalcSidebarShell,
  NAVIGATOR_COMMAND,
  SIDEBAR_COMMAND,
} from "../workflows/calc-sidebar";
import { createCalcPageBreakInterface } from "../../sdi/tabvwsh.page-break";
import { createCalcZoomInterface } from "../../sdi/tabvwsh.zoom";
import { CalcSheetWorkflows } from "../workflows/calc-sheet-workflows";
import { CalcFileWorkflows } from "../workflows/calc-file-workflows";
import { createCalcStatusBarShell } from "../workflows/calc-status-bar";
import { CalcWorkbench } from "../presentation/calc-workbench";
import { browserFontLineHeight, measureBrowserTextWidth } from "../../../vcl/browser/text-width";
import { measureCellEditHeight } from "../presentation/calc-cell-edit-paint";
/** Creates one actual production session and connects shared Sfx state invalidation. @param store - Injected primary store;defaults to browser IndexedDB when available. @returns Session. */
export function createCalcSession(
  store: BrowserDocumentStore | undefined = globalThis.indexedDB === undefined
    ? undefined
    : createCalcDocumentStore(),
) {
  const device: ScSizeDevice | undefined =
    typeof globalThis.CanvasRenderingContext2D === "undefined"
      ? undefined
      : {
          screenPixelTwips: 15,
          measureEditHeight: measureCellEditHeight,
          /** Uses the browser font metrics for multiline cells. @param font - Cell font. @returns Line height in twips. */
          measureLineHeight(font) {
            return browserFontLineHeight(globalThis.document, font);
          },
          /** Supplies the existing VCL Canvas measurement in document twips. @param font - Source workbook font. @param text - Digit. @returns Advance. */
          measureTextWidth(font, text) {
            return measureBrowserTextWidth(globalThis.document, font, text, 0, text.length);
          },
        };
  const controller = new CalcViewController(
      new ScDocShell(
        new ScDocument(undefined, createBrowserRegexMatcher),
        globalThis.Worker === undefined ? undefined : new OdsWorkerClient(),
        device,
      ),
      createCalcAppConfig(),
      createCalcViewConfig(),
      createCalcInputConfig(),
      createCalcDisplayProfiles(),
    ),
    frame = new SfxViewFrame<CalcViewController>(new BrowserSfxDispatcher());
  const autosave = store === undefined ? undefined : createCalcAutosave(controller.shell, store),
    fileWorkflows = new CalcFileWorkflows(controller, store, autosave),
    sheetWorkflows = new CalcSheetWorkflows(controller, frame.GetDispatcher());
  frame.SetActiveView(controller, [
    createSfxShell(
      controller,
      createCalcInterface(
        /** Supplies the same pinned configuration to dispatch and menu presentation. @param command - Slot URL. @returns Configured shortcuts or native hidden-slot fallback. */
        (command) =>
          (generated.commands as Readonly<Record<string, { shortcuts: readonly string[] }>>)[
            command
          ]?.shortcuts.map(normalizeCommandShortcut),
        /** Routes AutoFilter header selection to the original filter popup. @param position - Active cell. @returns Nothing. */
        (position) => {
          void sheetWorkflows.autoFilter.OpenPopup(position);
        },
      ),
    ),
    createSfxShell(controller, createCalcCalculationInterface()),
    createSfxShell(
      controller,
      createCalcZoomInterface(
        /** Keeps the source Zoom dialog exclusive with other sheet dialogs. @returns Availability. */ () =>
          !sheetWorkflows.HasSheetDialog(),
      ),
    ),
    createSfxShell(
      controller,
      createCalcPageBreakInterface(
        /** Admits view changes while the active sheet owns the frame. @returns Availability. */
        () => !sheetWorkflows.HasSheetDialog(),
      ),
    ),
    createSfxShell(controller, createCalcWorksheetAidInterface()),
    createSfxShell(controller, createCalcInputWindowInterface()),
    createSfxShell(
      controller,
      createCalcLinksInterface(
        /** Admits the frame modal while the native sheet dialog owner is idle. @returns Whether available. */
        () => !sheetWorkflows.HasSheetDialog(),
      ),
    ),
    createSfxShell(
      controller,
      createCalcFillInterface(
        generated.commands[".uno:FillDown"].shortcuts.map(normalizeCommandShortcut),
      ),
    ),
    createCalcSidebarShell(
      sheetWorkflows.sidebar,
      controller,
      /** Disables function insertion when another sheet child owns reference input. @returns Availability. */ () =>
        !sheetWorkflows.HasSheetDialog(),
      generated.commands[SIDEBAR_COMMAND].shortcuts.map(normalizeCommandShortcut),
      generated.commands[NAVIGATOR_COMMAND].shortcuts.map(normalizeCommandShortcut),
    ),
    createCalcStatusBarShell(controller, frame.GetDispatcher()),
    fileWorkflows.GetShell(),
    sheetWorkflows.GetShell(),
    sheetWorkflows.protection.GetShell(),
    sheetWorkflows.options.GetShell(),
    sheetWorkflows.clipboard.GetShell(),
  ]);
  const detachAudit = connectCalcAuditingShell(controller, frame);
  const detach = controller.Subscribe(
    /** Invalidates shared command bindings when source/input state changes. @returns Nothing. */ () =>
      frame.GetDispatcher().Invalidate("calc-view"),
  );
  return {
    sheetWorkflows,
    fileWorkflows,
    store,
    autosave,
    controller,
    frame,
    /** Closes this session's shared frame and semantic model resources. @returns Nothing. */ Close(): void {
      fileWorkflows.documentProperties.Close();
      sheetWorkflows.Close();
      autosave?.Close();
      detachAudit();
      detach();
      frame.CloseView();
      controller.Close();
    },
  };
}
/** Owns one session for this mount,as the Writer module host does. @returns Calc workspace. */
function CalcWorkspaceSession(): React.JSX.Element | null {
  const [session] = useState(createCalcSession);
  useEffect(
    /** Releases session-owned resources on unmount. @returns Cleanup. */ () => session.Close,
    [session],
  );
  const restoring = useLastEditedDocument(
    session.controller.shell,
    session.store,
    openBrowserCalcDocument,
  );
  if (restoring) return null;
  return (
    <CalcWorkbench
      controller={session.controller}
      frame={session.frame}
      fileWorkflows={session.fileWorkflows}
      sheetWorkflows={session.sheetWorkflows}
    />
  );
}
/** Registers a lazy Calc workspace without constructing a document until mounting. @returns Module factory. */
export function createCalcModuleFactory(): OfficeModuleFactory {
  return {
    suiteId: "calc",
    workspaceRetention: "dispose-on-unmount",
    /** Mounts the actual editor host. @returns Workspace. */ createWorkspace: () => (
      <CalcWorkspaceSession />
    ),
  };
}

/**
 * @fileoverview Composes a lazy browser Writer module and owns one disposable document session per
 * mounted workspace without exposing Writer implementation to framework core.
 */

/* eslint-disable react-refresh/only-export-components -- the private lifecycle host belongs to the exported Writer module factory. */

import { useEffect, useState } from "react";

import type { OfficeModuleFactory } from "../../../framework/browser/app/modulemanager";
import { BrowserSfxDispatcher } from "../../../framework/browser/dispatch/browser-dispatcher";
import { useLastEditedDocument } from "../../../framework/browser/presentation/use-last-edited-document";
import {
  readOfficeBoolean,
  writeOfficeBoolean,
} from "../../../framework/browser/storage/office-settings";
import { createBrowserRegexMatcher } from "../../../i18npool/browser/regex-matcher";
import { createDocument } from "../../../sfx2/source/doc/objsh";
import { SfxViewFrame } from "../../../sfx2/source/view/viewfrm";
import { copyRichText, readRichClipboard } from "../../../vcl/browser/browser-clipboard";
import {
  createBrowserDocumentExportPort,
  createDownloadFilename,
} from "../../../vcl/browser/browser-download";
import { createBrowserDocumentOpenPort } from "../../../vcl/browser/browser-file";
import { Font } from "../../../vcl/source/font/font";
import { tryMeasureBrowserTextWidth } from "../../../vcl/browser/text-width";
import {
  createBrowserDefaultFontDevice,
  createDefaultFontLocale,
} from "../../../vcl/browser/default-font-device";
import type { OdtFilterService } from "../../source/filter/xml/odt-filter-service";
import { SwDocShell } from "../../source/uibase/app/docsh";
import { SwModule } from "../../source/uibase/app/swmodule";
import { SwView } from "../../source/uibase/uiview/view";
import { createWriterWorkbenchDocument } from "../../source/uibase/uiview/viewfunc";
import { WriterPrimaryOdtFilterService } from "../filter/xml/writer-primary-odt-filter";
import { createBrowserOdtFilterService } from "../filter/xml/odt-worker-client";
import { decodeWriterDocument, encodeWriterDocument } from "../filter/xml/writer-document-codec";
import { WriterWorkbench } from "../presentation/writer-view";
import { WriterViewStore } from "../presentation/writer-view-projection";
import { WriterSearchOptionsStore } from "../storage/writer-search-options-store";
import { WriterLayoutPreferenceStore } from "../storage/writer-layout-preferences-store";
import { WriterNavigatorConfigurationStore } from "../storage/writer-navigator-configuration-store";
import { IndexedDbWriterOdtStore } from "../storage/writer-odt-store";
import { WriterAutosaveController } from "../workflows/writer-autosave";
import { WriterFileDialogController } from "../workflows/writer-file-dialog-controller";
import { openBrowserWriterDocument } from "../workflows/writer-odt-io";
import {
  WriterWorkflowCommandShell,
  type WriterSessionServices,
} from "../workflows/writer-workflows";

import {
  getWriterDefaultFontLanguage,
  getWriterDefaultFontType,
} from "../../source/core/doc/default-font";

/** Prepares original text/heading/fixed role families before constructing browser documents. @param document - Host. @param language - Canonical host locale. @returns Preparation completion. */
export async function prepareWriterBrowserFonts(
  document: Document,
  language: string,
): Promise<void> {
  const device = createBrowserDefaultFontDevice(document);
  await Promise.all(
    (["western", "cjk", "ctl"] as const).flatMap(
      /** Builds the native role requests for one script slot. @param script - Slot. @returns Pending preparations. */ (
        script,
      ) =>
        (["text", "heading", "fixed"] as const).map(
          /** Prepares one native role. @param type - Writer role. @returns Completion. */ async (
            type,
          ) => {
            const locale = createDefaultFontLocale(getWriterDefaultFontLanguage(language, script));
            try {
              await device.prepareDefaultFont(getWriterDefaultFontType(type, script), locale);
            } finally {
              locale.dispose();
            }
          },
        ),
    ),
  );
}

/** Persistent ownership chain created once per Writer module factory. */
export interface WriterDocumentSession {
  /** Explicitly releases the active frame, view, and document-shell subscriptions. */
  readonly Close: () => void;
  /** Persistent active frame owning the shell dispatcher. */
  readonly frame: SfxViewFrame<SwView>;
  /** Persistent document shell owning the active SwDoc and history. */
  readonly docShell: SwDocShell;
  /** Persistent Writer view exposed to React as an external store. */
  readonly view: SwView;
  /** Browser-owned projection and external-store cache. */
  readonly viewStore: WriterViewStore;
  readonly autosave?: WriterAutosaveController;
  readonly fileDialogs: WriterFileDialogController;
  readonly services: WriterSessionServices;
}

/** Native bulk comment query setting, false by default. */
const QUERY_DELETE_ALL_COMMENTS = "org.openoffice.Office.Common/Misc/QueryDeleteAllComments";

/** Native field-code warning preference, true by default. */
const QUERY_SHOW_FIELD_NAME = "org.openoffice.Office.Common/Misc/QueryShowFieldName";

/** Reads a browser-backed Boolean preference. @param key - Native property path. @param fallback - Schema default. @returns Effective preference. */
function readBooleanPreference(key: string, fallback: boolean): boolean {
  try {
    const value = globalThis.localStorage.getItem(key);
    return value === "true" || (value !== "false" && fallback);
  } catch {
    return fallback;
  }
}

/** Stores a browser-backed Boolean preference. @param key - Native property path. @param value - New preference. @returns Nothing. */
function writeBooleanPreference(key: string, value: boolean): void {
  try {
    globalThis.localStorage.setItem(key, String(value));
  } catch {
    // An unavailable preference store does not change the chosen dialog response.
  }
}

/** Reads a scalar Writer profile value from browser storage. @param key - Original property. @param fallback - Configured fallback value. @returns The effective property. */
function readInsertPreference<T extends boolean | number | string>(key: string, fallback: T): T {
  try {
    const stored = globalThis.localStorage.getItem(key);
    if (stored === null) return fallback;
    const value: unknown = JSON.parse(stored);
    return typeof value === typeof fallback ? (value as T) : fallback;
  } catch {
    return fallback;
  }
}

/** Writes an original Writer caption preference. @param key - Original property. @param value - Authored profile value. @returns Nothing. */
function writeInsertPreference(key: string, value: boolean | number | string): void {
  try {
    globalThis.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Keep the accepted value in the live Writer module when storage is unavailable.
  }
}

/** Creates the production browser adapters without leaking them into document or Writer shell code. @returns Injected session services. */
export function createWriterBrowserSessionServices(): WriterSessionServices {
  return {
    ...(globalThis.localStorage === undefined
      ? {}
      : {
          layoutPreferences: new WriterLayoutPreferenceStore(globalThis.localStorage),
          searchOptions: new WriterSearchOptionsStore(globalThis.localStorage),
          navigatorConfiguration: new WriterNavigatorConfigurationStore(globalThis.localStorage),
          tableConfiguration: { Get: readBooleanPreference, Put: writeBooleanPreference },
          insertConfiguration: { Get: readInsertPreference, Put: writeInsertPreference },
          commentDeleteConfiguration: {
            /** Reads the original shared query setting. @returns Whether to confirm deletion. */
            GetQueryDeleteAllComments: () => readOfficeBoolean(QUERY_DELETE_ALL_COMMENTS) ?? false,
            /** Updates the original shared query setting. @param value - Whether to confirm deletion. @returns Nothing. */
            SetQueryDeleteAllComments: (value) =>
              writeOfficeBoolean(QUERY_DELETE_ALL_COMMENTS, value),
          },
          fieldNameConfiguration: {
            /** Reads the original field-code query setting. @returns Whether to confirm entering the mode. */
            GetQueryShowFieldName: () => readOfficeBoolean(QUERY_SHOW_FIELD_NAME) ?? true,
            /** Updates the original field-code query setting. @param value - Whether to confirm entering the mode. @returns Nothing. */
            SetQueryShowFieldName: (value) => writeOfficeBoolean(QUERY_SHOW_FIELD_NAME, value),
          },
        }),
    copyRichText,
    createDownloadFilename,
    documentExport: createBrowserDocumentExportPort(),
    documentOpen: createBrowserDocumentOpenPort(),
    readRichClipboard,
    ...(globalThis.indexedDB === undefined ? {} : { odtStore: new IndexedDbWriterOdtStore() }),
  };
}

/** Creates one complete persistent Writer ownership chain. @param services - Browser adapters injected by the composition root. @param odtFilter - Asynchronous ODT filter service. @param module - Actual shared Writer preference and view owner. @returns Active document session. */
export function createWriterDocumentSession(
  services: WriterSessionServices = createWriterBrowserSessionServices(),
  odtFilter: OdtFilterService = new WriterPrimaryOdtFilterService(),
  module: SwModule = SwModule.get(),
): WriterDocumentSession {
  const fontDevice = createBrowserDefaultFontDevice(globalThis.document);
  const documentState = createDocument({
    id: "writer-workbench",
    suiteId: "writer",
    title: "Untitled Writer Document",
  });
  const docShell = new SwDocShell(
    createWriterWorkbenchDocument({
      defaultFontDevice: {
        /** Maps original Writer roles to the shared native browser font boundary. @param type - Role. @param language - Canonical tag. @param script - Slot. @returns Loaded registered family or absence. */
        getDefaultFont(type, language, script) {
          const locale = createDefaultFontLocale(language);
          try {
            return fontDevice.getDefaultFont(getWriterDefaultFontType(type, script), locale);
          } finally {
            locale.dispose();
          }
        },
        /** Measures actual text using the Writer output device. @param attributes - Selected native subfont fields. @param text - Native UTF16 string. @param start - Native start. @param length - Native length. @returns Width in twips. */
        measureTextWidth(attributes, text, start, length) {
          const font = new Font();
          font.SetFamilyName(attributes.familyName);
          font.SetStyleName(attributes.styleName);
          font.SetFamily(attributes.family);
          font.SetPitch(attributes.pitch);
          font.SetCharSet(attributes.charset);
          font.SetWeight(attributes.weight);
          font.SetItalic(attributes.italic);
          font.SetFontHeight(attributes.heightTwips);
          return tryMeasureBrowserTextWidth(globalThis.document, font, text, start, length);
        },
        /** Binds AttrSetToLineHeight to the browser's physical font metrics.  @param family - Family. @param heightTwips - Height Twips. @returns The computed result. */
        measureTextHeight(family, heightTwips) {
          const context = globalThis.document.createElement("canvas").getContext("2d");
          if (context === null) throw new Error("Writer output device is unavailable.");
          context.font = `${heightTwips / 15}px ${JSON.stringify(family)}`;
          const metrics = context.measureText("Mg");
          const height =
            metrics.fontBoundingBoxAscent + metrics.fontBoundingBoxDescent ||
            metrics.actualBoundingBoxAscent + metrics.actualBoundingBoxDescent;
          if (!Number.isFinite(height) || height <= 0)
            throw new Error("Writer output device could not measure the font height.");
          return Math.round(height * 15);
        },
      },
      locale: globalThis.navigator?.language ?? "en-US",
    }),
    documentState,
    { kind: "untitled", name: "Untitled Writer Document" },
    odtFilter,
    /** Creates an isolated document for Word's temporary redline visibility pass. @param document - Live Writer graph. @returns Export-owned graph. */ (
      document,
    ) => decodeWriterDocument(encodeWriterDocument(document), document.GetDefaultFontDevice()),
  );
  if (services.tableConfiguration)
    SwModule.get().SetTableConfiguration(services.tableConfiguration);
  if (services.insertConfiguration) module.GetInsertConfig().Load(services.insertConfiguration);
  const view = new SwView(
    docShell,
    module,
    services.searchOptions,
    createBrowserRegexMatcher,
    services.commentDeleteConfiguration,
    services.navigatorConfiguration,
    services.fieldNameConfiguration,
  );
  const fileDialogs = new WriterFileDialogController();
  const sessionServices = { ...services, fileDialogs };
  const workflowCommandShell = new WriterWorkflowCommandShell(
    docShell,
    view.GetWrtShell(),
    sessionServices,
  );
  const frame = new SfxViewFrame<SwView>(new BrowserSfxDispatcher());
  view.AttachFrame(frame);
  frame.SetActiveView(view, [
    docShell.GetCommandShell(),
    view.GetCommandShell(),
    workflowCommandShell.GetShell(),
    view.GetWrtShell().GetCommandShell(),
  ]);
  view.SelectShell();
  const viewStore = new WriterViewStore(view);
  const autosave =
    services.odtStore === undefined
      ? undefined
      : new WriterAutosaveController(docShell, services.odtStore);
  let closed = false;
  return {
    /** Closes the persistent Writer session. @returns Nothing. */
    Close: function closeWriterSession(): void {
      if (closed) return;
      closed = true;
      autosave?.Close();
      viewStore.Close();
      view.Close();
    },
    docShell,
    frame,
    view,
    viewStore,
    ...(autosave === undefined ? {} : { autosave }),
    fileDialogs,
    services: sessionServices,
  };
}

/** Optional testable construction boundary for the lazy Writer module. */
export interface WriterModuleFactoryOptions {
  /** Creates one session only when a Writer workspace mounts. */
  readonly createSession?: () => WriterDocumentSession;
}

/** Owns exactly one Writer session for the lifetime of one mounted workspace. @param props - Lazy session constructor. @returns Writer workspace. */
function WriterWorkspaceSession({
  createSession,
}: Required<WriterModuleFactoryOptions>): React.JSX.Element | null {
  const [session] = useState(createSession);
  useEffect(
    /** Disposes all session-owned resources when the workspace closes. @returns Cleanup. */ () =>
      session.Close,
    [session],
  );
  const restoring = useLastEditedDocument(
    session.docShell,
    session.services.odtStore,
    openBrowserWriterDocument,
  );
  if (restoring) return null;
  return (
    <WriterWorkbench
      isActive
      view={session.view}
      viewStore={session.viewStore}
      fileDialogs={session.fileDialogs}
      services={session.services}
      {...(session.autosave === undefined ? {} : { autosave: session.autosave })}
    />
  );
}

/** Creates a module factory that remains resource-free until Writer mounts. @param options - Optional injected session factory. @returns Lazy Writer workspace factory. */
export function createWriterModuleFactory(
  options: WriterModuleFactoryOptions = {},
): OfficeModuleFactory {
  let metricsPrepared = false;
  const createSession =
    options.createSession ??
    /** Creates production adapters at workspace-open time. @returns Active Writer session. */
    function createProductionWriterSession(): WriterDocumentSession {
      const services = createWriterBrowserSessionServices();
      if (!metricsPrepared) {
        services.layoutPreferences?.Load(SwModule.get().GetUsrPref(false));
        metricsPrepared = true;
      }
      return createWriterDocumentSession(
        services,
        typeof Worker === "undefined"
          ? new WriterPrimaryOdtFilterService()
          : createBrowserOdtFilterService(),
      );
    };
  return {
    createWorkspace:
      /** Creates a lifecycle host without constructing its session before React mounts it. @returns Writer host element. */
      function createWriterWorkspace(): React.JSX.Element {
        return <WriterWorkspaceSession createSession={createSession} />;
      },
    suiteId: "writer",
    workspaceRetention: "dispose-on-unmount",
  };
}

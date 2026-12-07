/** @fileoverview Browser paint for current native Writer header and footer sections. */
import type { ReactNode } from "react";
import type { SwDoc } from "../../source/core/doc/doc";
import { SwTableNode } from "../../source/core/docnode/node";
import type {
  BoundGraphicFrame,
  BoundTextFrame,
  BoundTextFrames,
} from "../../source/core/layout/flycnt";
import type { SwPageStory } from "../../source/core/layout/hffrm";
import type { SwPageFrame, SwRootFrame } from "../../source/core/layout/newfrm";
import type { SwTextNode } from "../../source/core/txtnode/ndtxt";
import type { WriterParagraphProjection } from "../presentation/writer-view-projection";
import { WriterPageFieldContext } from "./writer-page-field-context";
import { WriterEditableParagraph } from "./WriterEditableParagraph";
import { WriterEditableTable } from "./WriterEditableTable";
import { WriterFloatingGraphic } from "./WriterFloatingGraphic";

/** Paints the current page stories and registers their physical paragraph occurrences. @param props - Actual page, current text projections and connected graphics. @returns Story elements. */
export function WriterPageStories({
  document,
  page,
  root,
  stories,
  retainParagraphElement,
  paragraphs,
  graphics,
  anchored,
  renderTextFrame,
}: Readonly<{
  document: SwDoc;
  page: SwPageFrame;
  root: SwRootFrame;
  stories: readonly SwPageStory[];
  retainParagraphElement: (id: string, element: HTMLElement | null) => void;
  paragraphs: ReadonlyMap<number, WriterParagraphProjection>;
  graphics: ReadonlyMap<SwTextNode, readonly BoundGraphicFrame[]>;
  anchored: BoundTextFrames;
  renderTextFrame: (fly: BoundTextFrame, node: SwTextNode, width: number) => ReactNode;
}>): ReactNode {
  /** Paints graphic children for a paragraph owned by this story. @param node - Actual native text anchor. @param story - Print extents. @param width - Current story or table-cell width. @returns Graphic siblings. */
  function pictures(node: SwTextNode, story: SwPageStory, width: number): ReactNode {
    return (
      graphics.get(node)?.map(
        /** Paints one original story graphic. @param frame - Actual fly. @returns Graphic element. */
        (frame) => (
          <WriterFloatingGraphic
            key={frame.format.GetName()}
            frame={frame}
            page={story.page}
            body={page.descriptor}
            pageNumber={page.number}
            physicalPageNumber={page.physicalNumber ?? page.number}
            width={width}
            height={story.height}
            node={node}
          />
        ),
      ) ?? null
    );
  }
  /** Paints the anchored objects of a story paragraph in its own print area. @param node - Layout anchor. @param story - Page story geometry. @param width - Story or cell width. @returns Connected object occurrences. */
  function objects(node: SwTextNode, story: SwPageStory, width: number): ReactNode {
    return (
      <>
        {pictures(node, story, width)}
        {anchored.get(node)?.map(
          /** Keeps a text fly on this visible story occurrence. @param fly - Bound text frame. @returns Story fly. */
          (fly) => renderTextFrame(fly, node, width),
        )}
      </>
    );
  }
  return stories.map(
    /** Paints one connected header or footer. @param story - Page story frame geometry. @returns Story DOM. */
    (story) => {
      const Tag = story.header ? "header" : "footer";
      const kind = story.header ? "header" : "footer";
      return (
        <WriterPageFieldContext.Provider key={kind} value={{ document, page, root }}>
          <Tag
            data-writer-page-story={kind}
            contentEditable={false}
            style={{
              position: "absolute",
              top: story.top / 15,
              left: story.left / 15,
              width: story.width / 15,
              display: "flow-root",
              pointerEvents: "none",
            }}
          >
            {document.nodes.GetSectionContent(story.start, true).map(
              /** Uses existing browser paint for actual story paragraphs and tables. @param block - Connected story node. @param index - Section offset. @returns Story content. */
              (block, index) => {
                if (block instanceof SwTableNode)
                  return (
                    <WriterEditableTable
                      key={block.GetIndex()}
                      table={block.GetTable()}
                      availableWidth={story.width}
                      paragraphs={paragraphs}
                      readOnly
                      retainParagraphElement={retainParagraphElement}
                      renderAnchoredFrames={
                        /** Uses actual table-cell width for embedded graphics. @param nodeIndex - Anchor node. @param width - Cell print width. @returns Graphic fragments. */
                        (nodeIndex, width) => {
                          const node = document.nodes.entries()[nodeIndex]?.GetTextNode();
                          return node ? objects(node, story, width) : null;
                        }
                      }
                    />
                  );
                const paragraph = paragraphs.get(block.GetIndex());
                if (!paragraph || paragraph.mergedContinuation) return null;
                return (
                  <div key={paragraph.id}>
                    {objects(block, story, story.width)}
                    <WriterEditableParagraph
                      index={index}
                      isActive={false}
                      inlineFrameWidth={story.width}
                      listMarker={paragraph.listMarker}
                      paragraph={paragraph}
                      readOnly
                      retainElement={retainParagraphElement}
                    />
                  </div>
                );
              },
            )}
          </Tag>
        </WriterPageFieldContext.Provider>
      );
    },
  );
}

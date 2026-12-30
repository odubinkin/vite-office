/** @fileoverview Native AutoFilter date branches with browser disclosure and checked leaf selection. */
import plus from "../../../icon-themes/colibre_svg/res/plus.svg";
import minus from "../../../icon-themes/colibre_svg/res/minus.svg";
import { useRef, useState, type ReactNode } from "react";
import {
  GetFilterMonthName,
  GroupFilterDates,
  type ScCheckListMember,
} from "../../source/ui/cctrl/checklistmenu";

/** Date selection projected from the live filter checklist. */
interface DateTreeProps {
  readonly members: readonly ScCheckListMember[];
  readonly chosen: ReadonlySet<string>;
  readonly locked: ReadonlySet<string> | undefined;
  readonly initialLoad: boolean;
  readonly onFocus: (members: readonly ScCheckListMember[]) => void;
  readonly onToggle: (members: readonly ScCheckListMember[], check: boolean) => void;
  readonly renderLeaf: (member: ScCheckListMember) => ReactNode;
}

/** Paints the original year, month and individual day sequence. @param props - Native checked date members. @returns Date rows. */
export function ScAutoFilterDates(props: DateTreeProps): React.JSX.Element {
  const { members, renderLeaf, ...tree } = props;
  return (
    <>
      {GroupFilterDates(members).map(
        /** Renders the year and its localized months. @param root - Year and leaf collections. @returns Year branch. */ ({
          year,
          months,
        }) => (
          <DateBranch
            key={year}
            label={String(year)}
            members={[...months.values()].flat()}
            year
            {...tree}
          >
            {[...months].map(
              /** Renders a localized month under its year. @param node - Month and days. @returns Month branch. */ ([
                month,
                days,
              ]) => (
                <DateBranch key={month} label={GetFilterMonthName(month)} members={days} {...tree}>
                  {days.map(renderLeaf)}
                </DateBranch>
              ),
            )}
          </DateBranch>
        ),
      )}
    </>
  );
}

/** Browser projection of one native date branch. */
interface BranchProps extends Omit<DateTreeProps, "renderLeaf"> {
  readonly label: string;
  readonly year?: boolean;
  readonly children: ReactNode;
}

/** Presents an independently expandable branch and operates on the enabled date leaves below it. @param props - Original branch state. @returns Disclosure and checkbox. */
function DateBranch({
  label,
  year,
  members,
  chosen,
  locked,
  initialLoad,
  onFocus,
  onToggle,
  children,
}: BranchProps): React.JSX.Element {
  const enabled = members.filter(
    /** Accounts for rows disabled by other fields. @param member - Day leaf. @returns Whether selectable. */ (
      member,
    ) => member.available,
  );
  const editable = enabled.filter(
    /** Keeps marked dates out of bulk toggles. @param member - Day leaf. @returns Whether editable. */
    (member) => !locked?.has(member.id),
  );
  const checked = enabled.some(
    /** Checks ancestors when any descendant is selected. @param member - Day leaf. @returns Whether checked. */ (
      member,
    ) => chosen.has(member.id),
  );
  // initMembers expands checked years once. ShowCheckEntry preserves existing
  // rows and inserts collapsed branches when a search brings dates back.
  const [expanded, setExpanded] = useState(Boolean(initialLoad && year && checked));
  const input = useRef<HTMLInputElement>(null);

  return (
    <div
      role="group"
      aria-label={label}
      onKeyDown={
        /** Follows SvImpLBox left and right traversal. A collapsed child passes Left to its parent. @param event - Checklist key. @returns Nothing. */
        (event) => {
          if (!(event.target instanceof HTMLInputElement) || event.nativeEvent.isComposing) return;
          if (event.key === "ArrowRight" && event.target === input.current) {
            if (!expanded) setExpanded(true);
          } else if (event.key === "ArrowLeft") {
            if (event.target !== input.current) input.current?.focus();
            else if (expanded) setExpanded(false);
            else return;
          } else return;
          event.preventDefault();
          event.stopPropagation();
        }
      }
    >
      <div className="flex items-center gap-1">
        <button
          type="button"
          className="grid size-5 shrink-0 place-items-center"
          aria-expanded={expanded}
          aria-label={`${expanded ? "Collapse" : "Expand"} ${label}`}
          onClick={
            /** Toggles this native disclosure without changing selected dates. @returns Nothing. */ () => {
              setExpanded(!expanded);
            }
          }
        >
          <img src={expanded ? minus : plus} width={11} height={11} alt="" />
        </button>
        <label className="flex gap-2 has-[:disabled]:opacity-40">
          <input
            ref={input}
            type="checkbox"
            checked={checked}
            disabled={!editable.length}
            onFocus={
              /** Selects this source branch for the Only and Hide actions. @returns Nothing. */ () =>
                onFocus(editable)
            }
            onChange={
              /** Toggles all selectable date leaves below the branch. @returns Nothing. */ () =>
                onToggle(editable, !checked)
            }
          />
          {label}
        </label>
      </div>
      <div className="pl-5" hidden={!expanded}>
        {children}
      </div>
    </div>
  );
}

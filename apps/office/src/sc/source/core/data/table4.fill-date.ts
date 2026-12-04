/** @fileoverview Native ScTable::IncDate calendar steps for Calc series. */
import { getDaysInMonth } from "../../../../comphelper/source/misc/date";
import { Date, DayOfWeek, type DateConstReference } from "../../../../tools/source/datetime/tdate";
import { FillDateCmd } from "../../../inc/global";

/** Carries the calendar day from which a monthly series was started. */
export interface FillDateState {
  dayOfMonth: number;
}

/** Advances a serial value using the workbook null date and native inclusive calendar limits. @param origin - Workbook null date. @param value - Current serial value. @param state - Original remembered month day. @param step - Increment. @param unit - Native time unit. @returns Next serial value. */
export function IncDate(
  origin: DateConstReference,
  value: number,
  state: FillDateState,
  step: number,
  unit: FillDateCmd,
): number {
  if (unit === FillDateCmd.FILL_DAY) return value + step;
  let date = new Date(origin);
  date.AddDays(value);
  const increment = Math.trunc(step);
  if (unit === FillDateCmd.FILL_WEEKDAY) {
    date.AddDays(increment);
    const weekday = date.GetDayOfWeek();
    if (weekday === DayOfWeek.SATURDAY) date.AddDays(increment >= 0 ? 2 : -1);
    if (weekday === DayOfWeek.SUNDAY) date.AddDays(increment >= 0 ? 1 : -2);
    return date.GetAsNormalizedDays() - origin.GetAsNormalizedDays();
  }

  let year = date.GetYear();
  let month = date.GetMonth();
  let day = date.GetDay();
  if (unit === FillDateCmd.FILL_YEAR) year += increment;
  else {
    if (state.dayOfMonth === 0) state.dayOfMonth = day;
    const monthIndex = month - 1 + increment;
    const addedYears = Math.floor(monthIndex / 12);
    year += addedYears;
    month = monthIndex - addedYears * 12 + 1;
    if (year >= 1583 && year <= 9956) {
      const days = getDaysInMonth(month, year);
      day = unit === FillDateCmd.FILL_END_OF_MONTH ? days : Math.min(days, state.dayOfMonth);
    }
  }
  if (year < 1583) date = new Date(1, 1, 1583);
  else if (year > 9956) date = new Date(31, 12, 9956);
  else date = new Date(day, month, year);
  return date.GetAsNormalizedDays() - origin.GetAsNormalizedDays();
}

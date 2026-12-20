import React from "react";
import { formatMonthYear } from "../../utils/date";

export function BetDuration({ bet }) {
  if (bet.end_date) {
    return (
      <div>
        {formatMonthYear(bet.start_date)} -{" "}
        {formatMonthYear(bet.end_date)}: <b>{bet.value}€</b>
      </div>
    );
  }
  return (
    <div>
      Ab {formatMonthYear(bet.start_date)}: <b>{bet.value}€</b>
    </div>
  );
}

"use client";

import Combobox, { type ComboGroup } from "./Combobox";
import { CURRENCY_GROUPS, resolveCurrency } from "@/data/currencies";

/* Currency box: type a code or name to filter ("eur", "dirham"), pick one, or type any 3-letter
   ISO code that is not listed. The box holds the code (e.g. EUR); the list shows "EUR – Euro". */

const GROUPS: ComboGroup[] = CURRENCY_GROUPS.map((g) => ({
  label: g.region,
  options: g.currencies.map((c) => ({ value: c.code, label: `${c.code} – ${c.name}` })),
}));

export default function CurrencyInput({ name = "salary_currency", defaultValue = "", placeholder = "Type or choose" }: {
  name?: string; defaultValue?: string; placeholder?: string;
}) {
  return (
    <Combobox
      name={name} groups={GROUPS} defaultValue={defaultValue} placeholder={placeholder} resolve={resolveCurrency}
      emptyText={(typed) => /^[a-z]{3}$/i.test(typed) ? `Not in the list: ${typed.toUpperCase()} will be used.` : "Type a currency name or its 3-letter code, e.g. EUR."}
    />
  );
}

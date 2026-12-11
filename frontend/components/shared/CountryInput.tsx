"use client";

import Combobox, { type ComboGroup } from "./Combobox";
import { JOB_COUNTRY_GROUPS } from "@/data/job-countries";

/* Country box: type to filter the list (grouped by region), pick one, or type a country that is not listed. */

const GROUPS: ComboGroup[] = JOB_COUNTRY_GROUPS.map((g) => ({ label: g.region, options: g.countries.map((c) => ({ value: c })) }));

export default function CountryInput({ name = "country", defaultValue = "", required, placeholder = "Type or choose a country" }: {
  name?: string; defaultValue?: string; required?: boolean; placeholder?: string;
}) {
  return (
    <Combobox
      name={name} groups={GROUPS} defaultValue={defaultValue} required={required} placeholder={placeholder}
      emptyText={(typed) => `Not in the list: “${typed}” will be used.`}
    />
  );
}

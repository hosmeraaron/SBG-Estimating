export const JOB_FIELDS = [
  "job_number",
  "bid_date",
  "bid_time",
  "description",
  "job_type",
  "bid_location",
  "project_number",
  "estimator",
  "company_office",
  "company_office_name",
  "job_status",
  "owner_agency",
  "owner_name",
  "created_label",
  "conditions",
  "proposal_header",
  "proposal_footer",
] as const;

export type JobField = (typeof JOB_FIELDS)[number];

export const LINE_TABLES = {
  "bid-items": {
    table: "bid_items",
    columns: [
      "item",
      "description",
      "quantity",
      "um",
      "unit_cost",
      "total_cost",
      "bid_unit",
      "bid_total",
    ],
  },
  "indirect-items": {
    table: "indirect_items",
    columns: [
      "item",
      "description",
      "quantity",
      "um",
      "unit_cost",
      "total_cost",
      "bid_unit",
      "bid_total",
    ],
  },
  prorates: {
    table: "prorate_items",
    columns: [
      "item",
      "description",
      "quantity",
      "um",
      "unit_cost",
      "total_cost",
      "bid_unit",
      "bid_total",
    ],
  },
  subcontractors: {
    table: "job_subcontractors",
    columns: [
      "vendor_name",
      "code",
      "description",
      "quantity",
      "um",
      "unit_cost",
      "total_cost",
      "listed_bid_amount",
      "markup_percent",
      "markup_amount",
      "percent_of_item",
      "bid_item_description",
    ],
  },
  rounding: {
    table: "rounding_lines",
    columns: [
      "item",
      "description",
      "quantity",
      "um",
      "unit_cost",
      "total_cost",
      "bid_unit",
      "bid_total",
      "rounded_unit",
      "rounded_total",
    ],
  },
} as const;

export type LineKind = keyof typeof LINE_TABLES;

export function parseAmount(value: string): number | null {
  const trimmed = value.trim();
  if (trimmed === "") return null;
  const normalized = trimmed.replace(/,/g, "");
  if (!/^-?\d+(\.\d+)?$/.test(normalized)) return null;
  return Number(normalized);
}

export function formatAmount(value: number): string {
  return value.toLocaleString("en-US", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
}

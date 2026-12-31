"use client";

import { useState } from "react";
import { DataGrid, type GridColumn } from "@/components/DataGrid";

export function TableWorkspace({
  tableKey,
  columns,
  childKey,
  childLabel,
  childColumns,
  childFilterColumn,
}: {
  tableKey: string;
  columns: GridColumn[];
  childKey?: string;
  childLabel?: string;
  childColumns?: GridColumn[];
  childFilterColumn?: string;
}) {
  const [selected, setSelected] = useState<Record<string, string | number> | null>(null);
  const filterValue =
    selected && childFilterColumn ? String(selected[childFilterColumn] ?? "") : "";

  return (
    <div>
      <p className="note">
        Blank cells stay blank. Edit a cell and leave it to save. Vendor costs, area rates,
        and detail lines open from the selected row.
      </p>
      <DataGrid
        endpoint={`/api/tables/${tableKey}`}
        columns={columns}
        emptyLabel="No rows in this table."
        onSelect={setSelected}
        selectedId={typeof selected?.id === "number" ? selected.id : null}
      />
      {childKey && childColumns ? (
        <div style={{ marginTop: 18 }}>
          <h2 className="section-title">
            {childLabel}
            {filterValue ? ` · ${filterValue}` : ""}
          </h2>
          {filterValue ? (
            <DataGrid
              endpoint={`/api/tables/${childKey}`}
              columns={childColumns}
              filter={filterValue}
              filterColumn={
                childKey === "material_vendor_costs"
                  ? "material_code"
                  : childKey === "assembly_details"
                    ? "assembly_code"
                    : childKey === "crew_details"
                      ? "crew_code"
                      : "code"
              }
              emptyLabel="No related rows for this selection."
            />
          ) : (
            <p className="meta">Select a row to see related costs, rates, or detail lines.</p>
          )}
          <p className="meta" style={{ marginTop: 8 }}>
            <a href={`/tables/all/${childKey}`}>Open the full {childLabel?.toLowerCase()} table</a>
          </p>
        </div>
      ) : null}
    </div>
  );
}

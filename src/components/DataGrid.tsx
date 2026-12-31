"use client";

import { useEffect, useMemo, useState } from "react";

export type GridColumn = { key: string; label: string };

type Row = Record<string, string | number> & { id: number };

export function DataGrid({
  endpoint,
  columns,
  filter,
  filterColumn,
  emptyLabel,
  onSelect,
  selectedId,
}: {
  endpoint: string;
  columns: GridColumn[];
  filter?: string;
  filterColumn?: string;
  emptyLabel: string;
  onSelect?: (row: Row) => void;
  selectedId?: number | null;
}) {
  const [rows, setRows] = useState<Row[]>([]);
  const [total, setTotal] = useState(0);
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  const url = useMemo(() => {
    const params = new URLSearchParams();
    if (query.trim()) params.set("q", query.trim());
    if (filter) params.set("filter", filter);
    const suffix = params.toString();
    return suffix ? `${endpoint}?${suffix}` : endpoint;
  }, [endpoint, query, filter]);

  async function load() {
    setLoading(true);
    setError("");
    const response = await fetch(url);
    if (!response.ok) {
      setError("Could not load rows.");
      setLoading(false);
      return;
    }
    const data = (await response.json()) as { rows: Row[]; total: number };
    setRows(data.rows);
    setTotal(data.total);
    setLoading(false);
  }

  useEffect(() => {
    void load();
    // Reload when the request URL changes.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [url]);

  async function save(row: Row, field: string, value: string) {
    setStatus("Saving…");
    setError("");
    const response = await fetch(`${endpoint}/${row.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ field, value }),
    });
    if (!response.ok) {
      setError("Save failed.");
      setStatus("");
      return;
    }
    const data = (await response.json()) as { row: Row };
    setRows((current) => current.map((item) => (item.id === row.id ? data.row : item)));
    setStatus("Saved");
  }

  async function addRow() {
    const response = await fetch(endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(filter && filterColumn ? { [filterColumn]: filter } : {}),
    });
    if (!response.ok) {
      setError("Could not add a row.");
      return;
    }
    await load();
    setStatus("Row added");
  }

  async function removeRow(row: Row) {
    const response = await fetch(`${endpoint}/${row.id}`, { method: "DELETE" });
    if (!response.ok) {
      setError("Could not delete the row.");
      return;
    }
    await load();
    setStatus("Row deleted");
  }

  return (
    <div>
      <div className="toolbar">
        <input
          type="search"
          placeholder="Search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          aria-label="Search rows"
        />
        <button className="btn primary" type="button" onClick={() => void addRow()}>
          Add row
        </button>
        <span className="meta" data-testid="row-count">
          {loading ? "Loading…" : `${rows.length} shown · ${total} imported`}
        </span>
        {status ? <span className="status-ok">{status}</span> : null}
        {error ? <span className="status-err">{error}</span> : null}
      </div>
      <div className="table-wrap">
        <table className="data">
          <thead>
            <tr>
              {columns.map((column) => (
                <th key={column.key}>{column.label}</th>
              ))}
              <th></th>
            </tr>
          </thead>
          <tbody>
            {rows.length === 0 && !loading ? (
              <tr>
                <td colSpan={columns.length + 1} style={{ padding: 12 }}>
                  {emptyLabel}
                </td>
              </tr>
            ) : null}
            {rows.map((row) => (
              <tr
                key={row.id}
                className={selectedId === row.id ? "selected" : undefined}
                onClick={() => onSelect?.(row)}
              >
                {columns.map((column) => (
                  <td key={column.key}>
                    <input
                      aria-label={`${column.label} row ${row.id}`}
                      defaultValue={String(row[column.key] ?? "")}
                      key={`${row.id}-${column.key}-${String(row[column.key] ?? "")}`}
                      onBlur={(event) => {
                        const next = event.target.value;
                        if (next !== String(row[column.key] ?? "")) {
                          void save(row, column.key, next);
                        }
                      }}
                    />
                  </td>
                ))}
                <td>
                  <button
                    className="btn danger"
                    type="button"
                    onClick={(event) => {
                      event.stopPropagation();
                      void removeRow(row);
                    }}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

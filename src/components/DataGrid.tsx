"use client";

import { useEffect, useMemo, useState } from "react";

export type GridColumn = { key: string; label: string };

type Row = Record<string, string | number> & { id: number };

export function DataGrid({
  endpoint,
  columns,
  filter,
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
        <span className="meta" data-testid="row-count">
          {loading ? "Loading…" : `${rows.length} shown · ${total} imported`}
        </span>
        {error ? <span className="status-err">{error}</span> : null}
      </div>
      <div className="table-wrap">
        <table className="data">
          <thead>
            <tr>
              {columns.map((column) => (
                <th key={column.key}>{column.label}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.length === 0 && !loading ? (
              <tr>
                <td colSpan={columns.length} style={{ padding: 12 }}>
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
                    <span className="cell">{String(row[column.key] ?? "")}</span>
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

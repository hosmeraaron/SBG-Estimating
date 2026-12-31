"use client";

import { useEffect, useState } from "react";

type Column = { key: string; label: string };
type Row = Record<string, string | number> & { id: number };

export function JobLines({
  jobId,
  kind,
  columns,
  note,
}: {
  jobId: string;
  kind: string;
  columns: Column[];
  note?: string;
}) {
  const [rows, setRows] = useState<Row[]>([]);
  const [status, setStatus] = useState("");
  const [error, setError] = useState("");
  const endpoint = `/api/jobs/${jobId}/lines/${kind}`;

  async function load() {
    const response = await fetch(endpoint);
    if (!response.ok) {
      setError("Could not load lines.");
      return;
    }
    const data = (await response.json()) as { rows: Row[] };
    setRows(data.rows);
  }

  useEffect(() => {
    void load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [endpoint]);

  async function save(row: Row, field: string, value: string) {
    setStatus("Saving…");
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
    setError("");
    setStatus("Saved");
  }

  async function addRow() {
    const response = await fetch(endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({}),
    });
    if (!response.ok) {
      setError("Could not add a line.");
      return;
    }
    await load();
  }

  async function removeRow(row: Row) {
    await fetch(`${endpoint}/${row.id}`, { method: "DELETE" });
    await load();
  }

  return (
    <div>
      {note ? <p className="note">{note}</p> : null}
      <div className="toolbar">
        <button className="btn primary" type="button" onClick={() => void addRow()}>
          Add line
        </button>
        <span className="meta">{rows.length} lines</span>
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
            {rows.map((row) => (
              <tr key={row.id}>
                {columns.map((column) => (
                  <td key={column.key}>
                    <input
                      aria-label={`${column.label} line ${row.id}`}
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
                  <button className="btn danger" type="button" onClick={() => void removeRow(row)}>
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

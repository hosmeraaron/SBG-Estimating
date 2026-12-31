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

  return (
    <div>
      {note ? <p className="note">{note}</p> : null}
      <div className="toolbar">
        <span className="meta">{rows.length} lines</span>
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
            {rows.map((row) => (
              <tr key={row.id}>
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

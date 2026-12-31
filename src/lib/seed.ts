import { readFile } from "node:fs/promises";
import path from "node:path";
import { parse } from "csv-parse/sync";
import { COMPANY_TABLES, quoteIdent } from "./catalog";
import { sqlRaw } from "./db";

let seeding: Promise<void> | null = null;

export async function seedIfNeeded(): Promise<void> {
  seeding ??= runSeed().catch((error: unknown) => {
    seeding = null;
    throw error;
  });
  await seeding;
}

async function runSeed(): Promise<void> {
  const existing = await sqlRaw<{ table_name: string }>(
    "select table_name from import_log",
  );
  const done = new Set(existing.map((row) => row.table_name));
  for (const table of COMPANY_TABLES) {
    if (done.has(table.key)) continue;
    await importTable(table.key);
  }
  await seedCapturedJob();
}

async function importTable(key: string): Promise<void> {
  const table = COMPANY_TABLES.find((item) => item.key === key);
  if (!table) throw new Error(`Unknown table ${key}`);
  const filePath = path.join(process.cwd(), "data", "rates", table.file);
  const text = await readFile(filePath, "utf8");
  const records = parse(text, {
    columns: false,
    skip_empty_lines: false,
    relax_column_count: true,
    bom: true,
  }) as string[][];
  if (records.length === 0) throw new Error(`${table.file} is empty`);
  const header = records[0].map((cell) => cell.trim());
  const expected = table.columns.map((column) => column.key);
  if (header.join("\u0001") !== expected.join("\u0001")) {
    throw new Error(
      `${table.file} header does not match the captured columns: ${header.join(",")}`,
    );
  }
  const rows = records.slice(1).filter((row) => !(row.length === 1 && row[0] === ""));

  const columnsSql = expected.map(quoteIdent).join(", ");
  for (const raw of rows) {
    const values = expected.map((_, index) => (index < raw.length ? raw[index] : ""));
    const placeholders = values.map((_, index) => `$${index + 1}`).join(", ");
    await sqlRaw(
      `insert into ${quoteIdent(table.key)} (${columnsSql}) values (${placeholders})`,
      values,
    );
  }
  await sqlRaw(
    "insert into import_log (table_name, source_file, row_count) values ($1, $2, $3)",
    [table.key, table.file, rows.length],
  );
}

async function seedCapturedJob(): Promise<void> {
  const jobs = await sqlRaw<{ count: string }>("select count(*)::text as count from jobs");
  if (Number(jobs[0]?.count ?? "0") > 0) return;

  const inserted = await sqlRaw<{ id: number }>(
    `insert into jobs (
      job_number, bid_date, bid_time, description, job_type, bid_location,
      project_number, estimator, company_office, company_office_name, job_status,
      owner_agency, owner_name, created_label, conditions, proposal_header, proposal_footer
    ) values (
      $1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13,$14,$15,$16,$17
    ) returning id`,
    [
      "2606",
      "11/02/2026",
      "12:00PM",
      "WelbeHealth, San Jose - SBG Buyout",
      "Site Package",
      "San Jose",
      "",
      "Aaron Hosmer",
      "SBG",
      "South Bay Grading",
      "ACTIVE",
      "",
      "",
      "May 14, 2026 1:36 PM",
      "",
      "",
      "",
    ],
  );
  const jobId = inserted[0].id;

  await sqlRaw(
    `insert into indirect_items (
      job_id, item, description, quantity, um, unit_cost, total_cost, bid_unit, bid_total, sort_order
    ) values ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10)`,
    [jobId, "ID01", "South Bay Grading Supervision", "7.00", "DAY", "1,392.8571", "9,750.00", "", "", 1],
  );

  const subs: Array<[string, string, string, string, string, string, string, string]> = [
    ["OAOH", "Outside Asphalt Offhaul", "8.0000", "SF", "500.0000", "4,000.00", "4,000.00", "31.51%"],
    ["OCOH", "Outside Concrete Off Haul", "2.0000", "SF", "500.0000", "1,000.00", "1,000.00", "7.88%"],
    ["OSOH", "Outside Soil Off Haul", "2.0000", "CY", "500.0000", "1,000.00", "1,000.00", "40.23%"],
  ];
  let order = 1;
  for (const line of subs) {
    await sqlRaw(
      `insert into job_subcontractors (
        job_id, vendor_name, code, description, quantity, um, unit_cost, total_cost,
        listed_bid_amount, markup_percent, markup_amount, percent_of_item, bid_item_description, sort_order
      ) values ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13,$14)`,
      [
        jobId,
        "Reliable Tree Experts Inc",
        line[0],
        line[1],
        line[2],
        line[3],
        line[4],
        line[5],
        line[6],
        "",
        "",
        line[7],
        "Demo Flatwork",
        order,
      ],
    );
    order += 1;
  }
}

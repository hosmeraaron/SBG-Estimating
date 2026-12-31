export type TableKey =
  | "materials"
  | "material_vendor_costs"
  | "labor"
  | "equipment"
  | "equipment_rates"
  | "subcontractors"
  | "outside_trucking"
  | "outside_trucking_vendor_costs"
  | "other_items"
  | "other_vendor_costs"
  | "joint_venture"
  | "assemblies"
  | "assembly_details"
  | "crews"
  | "crew_details"
  | "owners";

export type ColumnDef = {
  key: string;
  label: string;
};

export type CompanyTable = {
  key: TableKey;
  file: string;
  label: string;
  columns: ColumnDef[];
  parentKey?: TableKey;
  filterColumn?: string;
  parentFilterColumn?: string;
};

const col = (key: string, label: string): ColumnDef => ({ key, label });

export const COMPANY_TABLES: CompanyTable[] = [
  {
    key: "materials",
    file: "materials.csv",
    label: "Materials",
    columns: [
      col("index", "Index"),
      col("group", "Group"),
      col("sub_group", "Sub-Group"),
      col("code", "Code"),
      col("code_note", "Code Note"),
      col("description", "Description"),
      col("um", "UM"),
      col("id_no", "ID No."),
      col("const_mat", "Const. Mat."),
      col("percent_usage", "Percent Usage"),
      col("conv_weight", "Conv. Weight"),
      col("weight_per_unit", "Weight / Unit"),
      col("weight_um", "Weight UM"),
      col("id_width", "ID Width"),
      col("id_height", "ID Height"),
      col("wall_dim", "Wall Dim"),
      col("dim_um", "Dim UM"),
      col("length", "Length"),
      col("vendor_row_count", "Vendor Rows"),
    ],
  },
  {
    key: "material_vendor_costs",
    file: "material-vendor-costs.csv",
    label: "Material Vendor Costs",
    parentKey: "materials",
    filterColumn: "material_code",
    parentFilterColumn: "code",
    columns: [
      col("index", "Index"),
      col("material_code", "Material Code"),
      col("material_description", "Material"),
      col("vendor_code", "Vendor Code"),
      col("vendor_name", "Vendor"),
      col("unit_cost", "Unit Cost"),
      col("last_cost_change", "Last Cost Change"),
      col("taxable", "Taxable"),
      col("name_note", "Name Note"),
    ],
  },
  {
    key: "labor",
    file: "labor.csv",
    label: "Labor",
    columns: [
      col("group", "Group"),
      col("code", "Code"),
      col("description", "Description"),
      col("equipment", "Equipment"),
      col("id_no", "ID No."),
      col("labor_area", "Labor Area"),
      col("labor_area_name", "Labor Area Name"),
      col("trade", "Trade"),
      col("hourly_wage", "Hourly Wage"),
      col("daily_subsidy", "Daily Subsidy"),
    ],
  },
  {
    key: "equipment",
    file: "equipment.csv",
    label: "Equipment",
    columns: [
      col("group", "Group"),
      col("code", "Code"),
      col("description", "Description"),
      col("labor", "Labor"),
      col("id_no", "ID No."),
      col("fuel_usage", "Fuel Use"),
      col("fuel", "Fuel"),
      col("oil_usage", "Oil Use"),
      col("oil", "Oil"),
    ],
  },
  {
    key: "equipment_rates",
    file: "equipment-rates.csv",
    label: "Equipment Area Rates",
    parentKey: "equipment",
    filterColumn: "code",
    parentFilterColumn: "code",
    columns: [
      col("code", "Code"),
      col("description", "Description"),
      col("eqpt_area", "Equipment Area"),
      col("hourly_rate_by_day", "Hourly Rate"),
      col("tax_rate", "Tax Rate"),
      col("fuel", "Fuel"),
      col("fuel_usage", "Fuel Use"),
      col("fuel_unit_cost", "Fuel Unit Cost"),
      col("fuel_hourly_cost", "Fuel Hourly Cost"),
      col("oil", "Oil"),
      col("oil_usage", "Oil Use"),
      col("oil_unit_cost", "Oil Unit Cost"),
      col("oil_hourly_cost", "Oil Hourly Cost"),
      col("owned", "Owned"),
      col("vendor_code", "Vendor Code"),
      col("header_vendor", "Vendor"),
    ],
  },
  {
    key: "subcontractors",
    file: "subcontractors.csv",
    label: "Subcontractor Items",
    columns: [
      col("group", "Group"),
      col("code", "Code"),
      col("description", "Description"),
      col("um", "UM"),
      col("id_no", "ID No."),
    ],
  },
  {
    key: "outside_trucking",
    file: "outside-trucking.csv",
    label: "Outside Trucking",
    columns: [
      col("group", "Group"),
      col("code", "Code"),
      col("description", "Description"),
      col("um", "UM"),
      col("id_no", "ID No."),
      col("vendor_row_count", "Vendor Rows"),
    ],
  },
  {
    key: "outside_trucking_vendor_costs",
    file: "outside-trucking-vendor-costs.csv",
    label: "Outside Trucking Vendor Costs",
    parentKey: "outside_trucking",
    filterColumn: "code",
    parentFilterColumn: "code",
    columns: [
      col("code", "Code"),
      col("description", "Description"),
      col("vendor_code", "Vendor Code"),
      col("vendor_name", "Vendor"),
      col("unit_cost", "Unit Cost"),
      col("last_cost_change", "Last Cost Change"),
    ],
  },
  {
    key: "other_items",
    file: "other.csv",
    label: "Other Items",
    columns: [
      col("index", "Index"),
      col("group", "Group"),
      col("code", "Code"),
      col("description", "Description"),
      col("um", "UM"),
      col("id_no", "ID No."),
      col("vendor_row_count", "Vendor Rows"),
    ],
  },
  {
    key: "other_vendor_costs",
    file: "other-vendor-costs.csv",
    label: "Other Vendor Costs",
    parentKey: "other_items",
    filterColumn: "code",
    parentFilterColumn: "code",
    columns: [
      col("index", "Index"),
      col("code", "Code"),
      col("description", "Description"),
      col("vendor_code", "Vendor Code"),
      col("vendor_name", "Vendor"),
      col("unit_cost", "Unit Cost"),
      col("last_cost_change", "Last Cost Change"),
    ],
  },
  {
    key: "joint_venture",
    file: "joint-venture.csv",
    label: "Joint Venture",
    columns: [
      col("group", "Group"),
      col("code", "Code"),
      col("description", "Description"),
      col("um", "UM"),
      col("id_no", "ID No."),
    ],
  },
  {
    key: "assemblies",
    file: "assemblies.csv",
    label: "Assemblies",
    columns: [
      col("group", "Group"),
      col("sub_group", "Sub-Group"),
      col("code", "Code"),
      col("description", "Description"),
      col("crew", "Crew"),
      col("id_no", "ID No."),
    ],
  },
  {
    key: "assembly_details",
    file: "assembly-details.csv",
    label: "Assembly Details",
    parentKey: "assemblies",
    filterColumn: "assembly_code",
    parentFilterColumn: "code",
    columns: [
      col("assembly_code", "Assembly"),
      col("line", "Line"),
      col("type", "Type"),
      col("code", "Code"),
      col("description", "Description"),
      col("quantity", "Quantity"),
      col("um", "UM"),
    ],
  },
  {
    key: "crews",
    file: "crews.csv",
    label: "Crews",
    columns: [
      col("group", "Group"),
      col("code", "Code"),
      col("description", "Description"),
      col("assembly", "Assembly"),
      col("id_no", "ID No."),
      col("production_per_day", "Production / Day"),
      col("um", "UM"),
    ],
  },
  {
    key: "crew_details",
    file: "crew-details.csv",
    label: "Crew Details",
    parentKey: "crews",
    filterColumn: "crew_code",
    parentFilterColumn: "code",
    columns: [
      col("crew_code", "Crew"),
      col("line", "Line"),
      col("type", "Type"),
      col("code", "Code"),
      col("description", "Description"),
      col("quantity", "Quantity"),
      col("um", "UM"),
    ],
  },
  {
    key: "owners",
    file: "owners.csv",
    label: "Owners",
    columns: [
      col("description", "Description"),
      col("owner_number", "Owner Number"),
      col("tax_rate", "Tax Rate"),
      col("address", "Address"),
      col("city", "City"),
      col("state", "State"),
      col("zip", "Zip"),
      col("phone", "Phone"),
      col("fax", "Fax"),
      col("email", "Email"),
      col("job_defaults_tax_rate", "Job Defaults Tax Rate"),
      col("job_location", "Job Location"),
      col("engineer_name", "Engineer"),
      col("engineer_phone", "Engineer Phone"),
      col("bid_location", "Bid Location"),
      col("bid_time", "Bid Time"),
      col("labor_area", "Labor Area"),
      col("equipment_area", "Equipment Area"),
      col("contact_count", "Contact Count"),
    ],
  },
];

export function tableByKey(key: string): CompanyTable | undefined {
  return COMPANY_TABLES.find((table) => table.key === key);
}

export function quoteIdent(name: string): string {
  if (!/^[a-z_][a-z0-9_]*$/.test(name)) {
    throw new Error("Invalid identifier");
  }
  return `"${name}"`;
}

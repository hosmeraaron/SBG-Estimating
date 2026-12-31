create table if not exists schema_migrations (
  name text primary key,
  applied_at timestamptz not null default now()
);

create table if not exists import_log (
  table_name text primary key,
  source_file text not null,
  row_count integer not null,
  imported_at timestamptz not null default now()
);

create table if not exists materials (
  id serial primary key,
  "index" text not null default '',
  "group" text not null default '',
  sub_group text not null default '',
  code text not null default '',
  code_note text not null default '',
  description text not null default '',
  um text not null default '',
  id_no text not null default '',
  const_mat text not null default '',
  percent_usage text not null default '',
  conv_weight text not null default '',
  weight_per_unit text not null default '',
  weight_um text not null default '',
  id_width text not null default '',
  id_height text not null default '',
  wall_dim text not null default '',
  dim_um text not null default '',
  length text not null default '',
  vendor_row_count text not null default ''
);

create table if not exists material_vendor_costs (
  id serial primary key,
  "index" text not null default '',
  material_code text not null default '',
  material_description text not null default '',
  vendor_code text not null default '',
  vendor_name text not null default '',
  unit_cost text not null default '',
  last_cost_change text not null default '',
  taxable text not null default '',
  name_note text not null default ''
);

create table if not exists labor (
  id serial primary key,
  "group" text not null default '',
  code text not null default '',
  description text not null default '',
  equipment text not null default '',
  id_no text not null default '',
  labor_area text not null default '',
  labor_area_name text not null default '',
  trade text not null default '',
  hourly_wage text not null default '',
  daily_subsidy text not null default ''
);

create table if not exists equipment (
  id serial primary key,
  "group" text not null default '',
  code text not null default '',
  description text not null default '',
  labor text not null default '',
  id_no text not null default '',
  fuel_usage text not null default '',
  fuel text not null default '',
  oil_usage text not null default '',
  oil text not null default ''
);

create table if not exists equipment_rates (
  id serial primary key,
  code text not null default '',
  description text not null default '',
  eqpt_area text not null default '',
  hourly_rate_by_day text not null default '',
  tax_rate text not null default '',
  fuel text not null default '',
  fuel_usage text not null default '',
  fuel_unit_cost text not null default '',
  fuel_hourly_cost text not null default '',
  oil text not null default '',
  oil_usage text not null default '',
  oil_unit_cost text not null default '',
  oil_hourly_cost text not null default '',
  owned text not null default '',
  vendor_code text not null default '',
  header_vendor text not null default ''
);

create table if not exists subcontractors (
  id serial primary key,
  "group" text not null default '',
  code text not null default '',
  description text not null default '',
  um text not null default '',
  id_no text not null default ''
);

create table if not exists outside_trucking (
  id serial primary key,
  "group" text not null default '',
  code text not null default '',
  description text not null default '',
  um text not null default '',
  id_no text not null default '',
  vendor_row_count text not null default ''
);

create table if not exists outside_trucking_vendor_costs (
  id serial primary key,
  code text not null default '',
  description text not null default '',
  vendor_code text not null default '',
  vendor_name text not null default '',
  unit_cost text not null default '',
  last_cost_change text not null default ''
);

create table if not exists other_items (
  id serial primary key,
  "index" text not null default '',
  "group" text not null default '',
  code text not null default '',
  description text not null default '',
  um text not null default '',
  id_no text not null default '',
  vendor_row_count text not null default ''
);

create table if not exists other_vendor_costs (
  id serial primary key,
  "index" text not null default '',
  code text not null default '',
  description text not null default '',
  vendor_code text not null default '',
  vendor_name text not null default '',
  unit_cost text not null default '',
  last_cost_change text not null default ''
);

create table if not exists joint_venture (
  id serial primary key,
  "group" text not null default '',
  code text not null default '',
  description text not null default '',
  um text not null default '',
  id_no text not null default ''
);

create table if not exists assemblies (
  id serial primary key,
  "group" text not null default '',
  sub_group text not null default '',
  code text not null default '',
  description text not null default '',
  crew text not null default '',
  id_no text not null default ''
);

create table if not exists assembly_details (
  id serial primary key,
  assembly_code text not null default '',
  line text not null default '',
  type text not null default '',
  code text not null default '',
  description text not null default '',
  quantity text not null default '',
  um text not null default ''
);

create table if not exists crews (
  id serial primary key,
  "group" text not null default '',
  code text not null default '',
  description text not null default '',
  assembly text not null default '',
  id_no text not null default '',
  production_per_day text not null default '',
  um text not null default ''
);

create table if not exists crew_details (
  id serial primary key,
  crew_code text not null default '',
  line text not null default '',
  type text not null default '',
  code text not null default '',
  description text not null default '',
  quantity text not null default '',
  um text not null default ''
);

create table if not exists owners (
  id serial primary key,
  description text not null default '',
  owner_number text not null default '',
  tax_rate text not null default '',
  address text not null default '',
  city text not null default '',
  state text not null default '',
  zip text not null default '',
  phone text not null default '',
  fax text not null default '',
  email text not null default '',
  job_defaults_tax_rate text not null default '',
  job_location text not null default '',
  engineer_name text not null default '',
  engineer_phone text not null default '',
  bid_location text not null default '',
  bid_time text not null default '',
  labor_area text not null default '',
  equipment_area text not null default '',
  contact_count text not null default ''
);

create table if not exists jobs (
  id serial primary key,
  job_number text not null default '',
  bid_date text not null default '',
  bid_time text not null default '',
  description text not null default '',
  job_type text not null default '',
  bid_location text not null default '',
  project_number text not null default '',
  estimator text not null default '',
  company_office text not null default '',
  company_office_name text not null default '',
  job_status text not null default '',
  owner_agency text not null default '',
  owner_name text not null default '',
  created_label text not null default '',
  conditions text not null default '',
  proposal_header text not null default '',
  proposal_footer text not null default '',
  updated_at timestamptz not null default now()
);

create table if not exists bid_items (
  id serial primary key,
  job_id integer not null references jobs(id) on delete cascade,
  item text not null default '',
  description text not null default '',
  quantity text not null default '',
  um text not null default '',
  unit_cost text not null default '',
  total_cost text not null default '',
  bid_unit text not null default '',
  bid_total text not null default '',
  sort_order integer not null default 0
);

create table if not exists indirect_items (
  id serial primary key,
  job_id integer not null references jobs(id) on delete cascade,
  item text not null default '',
  description text not null default '',
  quantity text not null default '',
  um text not null default '',
  unit_cost text not null default '',
  total_cost text not null default '',
  bid_unit text not null default '',
  bid_total text not null default '',
  sort_order integer not null default 0
);

create table if not exists prorate_items (
  id serial primary key,
  job_id integer not null references jobs(id) on delete cascade,
  item text not null default '',
  description text not null default '',
  quantity text not null default '',
  um text not null default '',
  unit_cost text not null default '',
  total_cost text not null default '',
  bid_unit text not null default '',
  bid_total text not null default '',
  sort_order integer not null default 0
);

create table if not exists job_subcontractors (
  id serial primary key,
  job_id integer not null references jobs(id) on delete cascade,
  vendor_name text not null default '',
  code text not null default '',
  description text not null default '',
  quantity text not null default '',
  um text not null default '',
  unit_cost text not null default '',
  total_cost text not null default '',
  listed_bid_amount text not null default '',
  markup_percent text not null default '',
  markup_amount text not null default '',
  percent_of_item text not null default '',
  bid_item_description text not null default '',
  sort_order integer not null default 0
);

create table if not exists rounding_lines (
  id serial primary key,
  job_id integer not null references jobs(id) on delete cascade,
  source_kind text not null default 'bid',
  source_id integer,
  item text not null default '',
  description text not null default '',
  quantity text not null default '',
  um text not null default '',
  unit_cost text not null default '',
  total_cost text not null default '',
  bid_unit text not null default '',
  bid_total text not null default '',
  rounded_unit text not null default '',
  rounded_total text not null default '',
  sort_order integer not null default 0
);

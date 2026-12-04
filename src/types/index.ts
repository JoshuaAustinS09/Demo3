export type TransactionType = "Income" | "Expense";

export type ReportPeriod =
  | "this_month"
  | "last_month"
  | "last_3_months"
  | "last_6_months"
  | "this_year"
  | "all_time";

export interface DemoWorkspace {
  id: string;
  user_id: string;
  name: string;
  business_profile: string;
  currency: string;
  default_report_period: ReportPeriod;
  created_at: string;
}

export interface Category {
  id: string;
  workspace_id: string;
  name: string;
  type: TransactionType;
  color: string;
  created_at: string;
}

export interface Transaction {
  id: string;
  workspace_id: string;
  category_id: string;
  description: string;
  amount: number;
  type: TransactionType;
  date: string;
  notes: string | null;
  created_at: string;
  updated_at: string;
}

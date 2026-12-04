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

export interface CategoryWithCount extends Category {
  transaction_count: number;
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

export interface TransactionWithCategory extends Transaction {
  category: Pick<Category, "id" | "name" | "type" | "color"> | null;
}

export interface TransactionFiltersState {
  search: string;
  type: "All" | TransactionType;
  categoryId: string;
  dateFrom: string;
  dateTo: string;
  sortBy: "date" | "amount";
  sortOrder: "asc" | "desc";
  page: number;
  pageSize: number;
}

export interface PaginatedResult<T> {
  items: T[];
  total: number;
  page: number;
  pageSize: number;
}

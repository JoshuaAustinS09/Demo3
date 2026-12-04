-- Finora Initial Database Schema & RLS Policies
-- Jalankan script ini di Supabase Dashboard -> SQL Editor

-- 1. Tabel demo_workspaces
CREATE TABLE IF NOT EXISTS public.demo_workspaces (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL UNIQUE DEFAULT auth.uid(),
  name TEXT NOT NULL DEFAULT 'Bisnis Demo Finora',
  business_profile TEXT NOT NULL DEFAULT '',
  currency TEXT NOT NULL DEFAULT 'IDR',
  default_report_period TEXT NOT NULL DEFAULT 'this_month',
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- 2. Tabel categories
CREATE TABLE IF NOT EXISTS public.categories (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  workspace_id UUID NOT NULL REFERENCES public.demo_workspaces(id) ON DELETE CASCADE,
  name TEXT NOT NULL CHECK (char_length(trim(name)) > 0),
  type TEXT NOT NULL CHECK (type IN ('Income', 'Expense')),
  color TEXT NOT NULL DEFAULT '#2563EB',
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  CONSTRAINT uq_categories_workspace_name_type UNIQUE (workspace_id, name, type)
);

-- 3. Tabel transactions
CREATE TABLE IF NOT EXISTS public.transactions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  workspace_id UUID NOT NULL REFERENCES public.demo_workspaces(id) ON DELETE CASCADE,
  category_id UUID NOT NULL REFERENCES public.categories(id) ON DELETE RESTRICT,
  description TEXT NOT NULL CHECK (char_length(trim(description)) > 0),
  amount NUMERIC(15, 2) NOT NULL CHECK (amount > 0),
  type TEXT NOT NULL CHECK (type IN ('Income', 'Expense')),
  date DATE NOT NULL,
  notes TEXT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- 4. Indexes untuk performa filter dan query
CREATE INDEX IF NOT EXISTS idx_demo_workspaces_user_id
  ON public.demo_workspaces(user_id);

CREATE INDEX IF NOT EXISTS idx_categories_workspace_id
  ON public.categories(workspace_id);

CREATE INDEX IF NOT EXISTS idx_categories_workspace_type
  ON public.categories(workspace_id, type);

CREATE INDEX IF NOT EXISTS idx_transactions_workspace_date
  ON public.transactions(workspace_id, date DESC);

CREATE INDEX IF NOT EXISTS idx_transactions_workspace_category
  ON public.transactions(workspace_id, category_id);

CREATE INDEX IF NOT EXISTS idx_transactions_workspace_type
  ON public.transactions(workspace_id, type);

-- 5. Trigger otomatis untuk updated_at pada transactions
CREATE OR REPLACE FUNCTION public.set_updated_at()
RETURNS TRIGGER
LANGUAGE plpgsql
AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS trg_transactions_set_updated_at ON public.transactions;
CREATE TRIGGER trg_transactions_set_updated_at
  BEFORE UPDATE ON public.transactions
  FOR EACH ROW
  EXECUTE FUNCTION public.set_updated_at();

-- 6. Trigger validasi integritas kategori <-> transaksi
CREATE OR REPLACE FUNCTION public.validate_transaction_category()
RETURNS TRIGGER
LANGUAGE plpgsql
AS $$
DECLARE
  cat_workspace UUID;
  cat_type TEXT;
BEGIN
  SELECT workspace_id, type
    INTO cat_workspace, cat_type
    FROM public.categories
   WHERE id = NEW.category_id;

  IF cat_workspace IS NULL THEN
    RAISE EXCEPTION 'Kategori tidak ditemukan.';
  END IF;

  IF cat_workspace <> NEW.workspace_id THEN
    RAISE EXCEPTION 'Kategori tidak berasal dari workspace yang sama.';
  END IF;

  IF cat_type <> NEW.type THEN
    RAISE EXCEPTION 'Tipe kategori (%) harus sesuai dengan tipe transaksi (%).', cat_type, NEW.type;
  END IF;

  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS trg_transactions_validate_category ON public.transactions;
CREATE TRIGGER trg_transactions_validate_category
  BEFORE INSERT OR UPDATE ON public.transactions
  FOR EACH ROW
  EXECUTE FUNCTION public.validate_transaction_category();

-- 7. Aktifkan Row Level Security (RLS)
ALTER TABLE public.demo_workspaces ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.transactions ENABLE ROW LEVEL SECURITY;

-- 8. RLS Policies untuk demo_workspaces
DROP POLICY IF EXISTS "Users can view own workspace" ON public.demo_workspaces;
CREATE POLICY "Users can view own workspace"
  ON public.demo_workspaces
  FOR SELECT
  TO authenticated
  USING (user_id = auth.uid());

DROP POLICY IF EXISTS "Users can create own workspace" ON public.demo_workspaces;
CREATE POLICY "Users can create own workspace"
  ON public.demo_workspaces
  FOR INSERT
  TO authenticated
  WITH CHECK (user_id = auth.uid());

DROP POLICY IF EXISTS "Users can update own workspace" ON public.demo_workspaces;
CREATE POLICY "Users can update own workspace"
  ON public.demo_workspaces
  FOR UPDATE
  TO authenticated
  USING (user_id = auth.uid())
  WITH CHECK (user_id = auth.uid());

DROP POLICY IF EXISTS "Users can delete own workspace" ON public.demo_workspaces;
CREATE POLICY "Users can delete own workspace"
  ON public.demo_workspaces
  FOR DELETE
  TO authenticated
  USING (user_id = auth.uid());

-- 9. RLS Policies untuk categories
DROP POLICY IF EXISTS "Users can view own categories" ON public.categories;
CREATE POLICY "Users can view own categories"
  ON public.categories
  FOR SELECT
  TO authenticated
  USING (
    EXISTS (
      SELECT 1
        FROM public.demo_workspaces w
       WHERE w.id = categories.workspace_id
         AND w.user_id = auth.uid()
    )
  );

DROP POLICY IF EXISTS "Users can create own categories" ON public.categories;
CREATE POLICY "Users can create own categories"
  ON public.categories
  FOR INSERT
  TO authenticated
  WITH CHECK (
    EXISTS (
      SELECT 1
        FROM public.demo_workspaces w
       WHERE w.id = categories.workspace_id
         AND w.user_id = auth.uid()
    )
  );

DROP POLICY IF EXISTS "Users can update own categories" ON public.categories;
CREATE POLICY "Users can update own categories"
  ON public.categories
  FOR UPDATE
  TO authenticated
  USING (
    EXISTS (
      SELECT 1
        FROM public.demo_workspaces w
       WHERE w.id = categories.workspace_id
         AND w.user_id = auth.uid()
    )
  )
  WITH CHECK (
    EXISTS (
      SELECT 1
        FROM public.demo_workspaces w
       WHERE w.id = categories.workspace_id
         AND w.user_id = auth.uid()
    )
  );

DROP POLICY IF EXISTS "Users can delete own categories" ON public.categories;
CREATE POLICY "Users can delete own categories"
  ON public.categories
  FOR DELETE
  TO authenticated
  USING (
    EXISTS (
      SELECT 1
        FROM public.demo_workspaces w
       WHERE w.id = categories.workspace_id
         AND w.user_id = auth.uid()
    )
  );

-- 10. RLS Policies untuk transactions
DROP POLICY IF EXISTS "Users can view own transactions" ON public.transactions;
CREATE POLICY "Users can view own transactions"
  ON public.transactions
  FOR SELECT
  TO authenticated
  USING (
    EXISTS (
      SELECT 1
        FROM public.demo_workspaces w
       WHERE w.id = transactions.workspace_id
         AND w.user_id = auth.uid()
    )
  );

DROP POLICY IF EXISTS "Users can create own transactions" ON public.transactions;
CREATE POLICY "Users can create own transactions"
  ON public.transactions
  FOR INSERT
  TO authenticated
  WITH CHECK (
    EXISTS (
      SELECT 1
        FROM public.demo_workspaces w
       WHERE w.id = transactions.workspace_id
         AND w.user_id = auth.uid()
    )
  );

DROP POLICY IF EXISTS "Users can update own transactions" ON public.transactions;
CREATE POLICY "Users can update own transactions"
  ON public.transactions
  FOR UPDATE
  TO authenticated
  USING (
    EXISTS (
      SELECT 1
        FROM public.demo_workspaces w
       WHERE w.id = transactions.workspace_id
         AND w.user_id = auth.uid()
    )
  )
  WITH CHECK (
    EXISTS (
      SELECT 1
        FROM public.demo_workspaces w
       WHERE w.id = transactions.workspace_id
         AND w.user_id = auth.uid()
    )
  );

DROP POLICY IF EXISTS "Users can delete own transactions" ON public.transactions;
CREATE POLICY "Users can delete own transactions"
  ON public.transactions
  FOR DELETE
  TO authenticated
  USING (
    EXISTS (
      SELECT 1
        FROM public.demo_workspaces w
       WHERE w.id = transactions.workspace_id
         AND w.user_id = auth.uid()
    )
  );

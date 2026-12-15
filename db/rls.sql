-- Row Level Security example (PostgreSQL) for multi-tenant isolation.
CREATE TABLE IF NOT EXISTS orders (
  id UUID PRIMARY KEY,
  tenant_id TEXT NOT NULL,
  customer TEXT NOT NULL,
  total_cents INTEGER NOT NULL CHECK (total_cents >= 0),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS idx_orders_tenant_created ON orders (tenant_id, created_at DESC);
ALTER TABLE orders ENABLE ROW LEVEL SECURITY;
-- The application sets app.tenant_id per session/transaction (SET LOCAL app.tenant_id = '...').
DROP POLICY IF EXISTS orders_tenant_isolation ON orders;
CREATE POLICY orders_tenant_isolation ON orders
  USING (tenant_id = current_setting('app.tenant_id', true))
  WITH CHECK (tenant_id = current_setting('app.tenant_id', true));

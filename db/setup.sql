-- Esegui una sola volta sul tuo database Vercel Postgres
-- (tramite dashboard Vercel > Storage > Query, oppure con psql)

CREATE TABLE IF NOT EXISTS subscribers (
  id          SERIAL PRIMARY KEY,
  email       VARCHAR(254) NOT NULL UNIQUE,
  category    VARCHAR(50)  NOT NULL
                CHECK (category IN ('business_owner','restaurant_operator','certifier')),
  name        VARCHAR(255),
  created_at  TIMESTAMPTZ  NOT NULL DEFAULT NOW()
);

-- Indice per velocizzare le query per categoria
CREATE INDEX IF NOT EXISTS idx_subscribers_category
  ON subscribers (category);

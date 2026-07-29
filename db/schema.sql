-- Schéma PostgreSQL — Capsule Temporelle
-- Chaque capsule = une étoile sur le ciel. position_x / position_y sont
-- des pourcentages (0-100) qui placent l'étoile sur le canvas côté client.

CREATE TABLE IF NOT EXISTS capsules (
  id            SERIAL PRIMARY KEY,
  title         TEXT NOT NULL,               -- titre court affiché au survol
  message       TEXT NOT NULL,                -- le message principal
  media_url     TEXT,                         -- URL d'une photo/vidéo (optionnel)
  unlock_date   DATE NOT NULL,                -- date de déblocage
  position_x    NUMERIC(5,2) NOT NULL,        -- 0.00 - 100.00
  position_y    NUMERIC(5,2) NOT NULL,        -- 0.00 - 100.00
  size          NUMERIC(3,2) NOT NULL DEFAULT 1.0, -- taille relative de l'étoile
  created_at    TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- Ordre de déblocage utilisé pour tracer les lignes de la constellation.
CREATE INDEX IF NOT EXISTS idx_capsules_unlock_date ON capsules (unlock_date);

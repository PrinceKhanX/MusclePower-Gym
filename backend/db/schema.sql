-- MusclePower Gym — PostgreSQL schema (Supabase)
-- Run this in the Supabase SQL Editor to create all tables.

CREATE TABLE IF NOT EXISTS users (
  id            SERIAL PRIMARY KEY,
  name          VARCHAR(120) NOT NULL,
  email         VARCHAR(190) NOT NULL UNIQUE,
  password_hash VARCHAR(255) NOT NULL,
  role          VARCHAR(20)  NOT NULL DEFAULT 'member' CHECK (role IN ('admin', 'member')),
  created_at    TIMESTAMP    NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS members (
  id         SERIAL PRIMARY KEY,
  user_id    INTEGER      NOT NULL UNIQUE REFERENCES users(id) ON DELETE CASCADE,
  phone      VARCHAR(40),
  address    TEXT,
  created_at TIMESTAMP    NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS programs (
  id          SERIAL PRIMARY KEY,
  name        VARCHAR(120) NOT NULL,
  description TEXT,
  created_at  TIMESTAMP    NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS membership_plans (
  id          SERIAL PRIMARY KEY,
  name        VARCHAR(120) NOT NULL,
  description TEXT,
  price       NUMERIC(10, 2) NOT NULL CHECK (price >= 0),
  duration    VARCHAR(40)  NOT NULL,
  created_at  TIMESTAMP    NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS memberships (
  id         SERIAL PRIMARY KEY,
  member_id  INTEGER     NOT NULL REFERENCES members(id) ON DELETE CASCADE,
  plan_id    INTEGER     NOT NULL REFERENCES membership_plans(id),
  start_date DATE        NOT NULL,
  end_date   DATE        NOT NULL,
  status     VARCHAR(20) NOT NULL DEFAULT 'active'
             CHECK (status IN ('active', 'expired', 'cancelled')),
  created_at TIMESTAMP   NOT NULL DEFAULT NOW(),
  CHECK (end_date >= start_date)
);

CREATE INDEX IF NOT EXISTS idx_members_user_id ON members(user_id);
CREATE INDEX IF NOT EXISTS idx_memberships_member_id ON memberships(member_id);
CREATE INDEX IF NOT EXISTS idx_memberships_plan_id ON memberships(plan_id);

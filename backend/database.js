const { Pool } = require("pg");

const connectionString = process.env.DATABASE_URL;
const pool = connectionString
  ? new Pool({
      connectionString,
      ssl: process.env.NODE_ENV === "production" ? { rejectUnauthorized: false } : false,
    })
  : null;

async function connectDatabase() {
  if (!pool) {
    console.warn("DATABASE_URL is not configured; analyses will not be saved.");
    return false;
  }

  await pool.query(`
    CREATE TABLE IF NOT EXISTS resume_analyses (
      id BIGSERIAL PRIMARY KEY,
      original_filename TEXT NOT NULL,
      score INTEGER NOT NULL CHECK (score BETWEEN 0 AND 100),
      skills JSONB NOT NULL DEFAULT '[]'::jsonb,
      suggestions JSONB NOT NULL DEFAULT '[]'::jsonb,
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    )
  `);

  console.log("PostgreSQL connected.");
  return true;
}

async function saveAnalysis({ filename, score, skills, suggestions }) {
  if (!pool) return null;

  const { rows } = await pool.query(
    `INSERT INTO resume_analyses (original_filename, score, skills, suggestions)
     VALUES ($1, $2, $3::jsonb, $4::jsonb)
     RETURNING id, original_filename, score, skills, suggestions, created_at`,
    [filename, score, JSON.stringify(skills), JSON.stringify(suggestions)],
  );

  return rows[0];
}

async function getAnalyses() {
  if (!pool) return [];

  const { rows } = await pool.query(
    `SELECT id, original_filename, score, skills, suggestions, created_at
     FROM resume_analyses
     ORDER BY created_at DESC`,
  );

  return rows;
}

module.exports = { connectDatabase, getAnalyses, saveAnalysis };

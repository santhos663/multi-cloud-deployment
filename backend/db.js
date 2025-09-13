const { Pool } = require("pg");

const pool = new Pool({
  user: process.env.DB_USER || "myuser",
  host: process.env.DB_HOST || "localhost",
  database: process.env.DB_NAME || "notesdb",
  password: process.env.DB_PASS || "mypassword",
  port: process.env.DB_PORT || 5432,
});

module.exports = pool;

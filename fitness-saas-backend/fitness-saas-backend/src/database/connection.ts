import { Pool } from "pg";
import "dotenv/config";

// Configura a conexão com o banco de dados PostgreSQL usando as variáveis de ambiente
export const pool = new Pool({
  host: process.env.DB_HOST,
  port: Number(process.env.DB_PORT),
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
});

pool
  .connect()
  .then(() => {
    console.log("✅ Conectado ao PostgreSQL");
  })
  .catch((err) => {
    console.error("❌ Erro ao conectar no PostgreSQL:", err);
  });

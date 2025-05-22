import { Pool } from "pg";
import dotenv from "dotenv";

// Carrega as variáveis de ambiente do arquivo .env
dotenv.config();
console.log('Senha do banco:', process.env.BD_PASSWORD);
console.log('Banco de dados:', process.env.BD_DATABASE);
console.log('Usuário:', process.env.BD_USER);
console.log('Senha:', process.env.BD_PASSWORD);

export default new Pool({
  host: process.env.BD_HOST,
  user: process.env.BD_USER,
  password: process.env.BD_PASSWORD,
  database: process.env.BD_DATABASE,
  port: Number(process.env.BD_PORT),
});
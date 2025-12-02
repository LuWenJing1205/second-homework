// server/utils/database.js
import mysql from 'mysql2/promise';

const pool = mysql.createPool({
  host: 'localhost',
  user: 'root',           
  password: 'lwj1205',           
  database: 'blog_db',
  waitForConnections: true,
  connectionLimit: 10,
});

export default pool;
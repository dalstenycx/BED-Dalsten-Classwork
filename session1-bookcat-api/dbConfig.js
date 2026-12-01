
require('dotenv').config();

module.exports = {
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  server: 'localhost',
  database: 'NPBookstore',
  port: 1433,
  options: {
    trustServerCertificate: true
  }
};

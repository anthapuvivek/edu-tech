module.exports = {
  database: {
    host: 'localhost',
    user: 'root',
    password: 'vivek',
    database: 'school_demo',
    port: 3306
  },
  server: {
    port: process.env.PORT || 5000
  }
};

const mysql = require('mysql2');
const config = require('./config');

// Create connection pool
const pool = mysql.createPool({
  host: config.database.host,
  user: config.database.user,
  password: config.database.password,
  database: config.database.database,
  port: config.database.port,
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0
});

// Create demo_bookings table if it doesn't exist
const createDemoBookingsTable = () => {
  const createTableQuery = `
    CREATE TABLE IF NOT EXISTS demo_bookings (
      id INT AUTO_INCREMENT PRIMARY KEY,
      name VARCHAR(255) NOT NULL,
      designation VARCHAR(255),
      mobile VARCHAR(20),
      location VARCHAR(100),
      school_name VARCHAR(255),
      student_count INT,
      email VARCHAR(255) NOT NULL,
      landline VARCHAR(20),
      meet_link VARCHAR(255),
      status ENUM('pending', 'confirmed', 'cancelled') DEFAULT 'pending',
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
    )
  `;

  pool.execute(createTableQuery, (err) => {
    if (err) {
      console.error('Error creating demo_bookings table:', err);
    } else {
      console.log('demo_bookings table created or already exists');
    }
  });
};

// Initialize database
createDemoBookingsTable();

module.exports = pool;

import pool from './config/db.js'; // adjust path if needed

const testDbConnection = async () => {
  try {
    const [rows] = await pool.query('SELECT 1 + 1 AS result');
    console.log('✅ DB Connection Test Passed:', rows[0].result === 2);
  } catch (err) {
    console.error('❌ DB Connection Failed:', err.message);
  }

  try {
    const [rows] = await pool.query('SELECT * FROM employees');
    console.log(`✅ Employees table has ${rows.length} rows.`);
  } catch (err) {
    console.error('❌ Failed to query employees table:', err.message);
  }

  process.exit(); // Exit after test
};

testDbConnection();

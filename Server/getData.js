// getData.js
import pool from './config/db.js';

const fetchData = async () => {
  try {
    const [rows] = await pool.query('SELECT * FROM tasks'); // change this
    console.log('Data:', rows);
  } catch (err) {
    console.error('Error fetching data ❌:', err.message);
  } finally {
    process.exit();
  }
};

fetchData();

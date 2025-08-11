import axios from 'axios';

const BASE_URL = 'http://localhost:5000/api/employees';

const runTests = async () => {
  const BASE_URL = 'http://localhost:5000/api/employees';
  try {
    // GET all employees
    let res = await axios.get(`${BASE_URL}`);
    console.log('✅ GET All:', res.data);

    // POST create new employee
    res = await axios.post(`${BASE_URL}`, {
      name: 'Test User',
      email: 'testuser@example.com'
    });
    console.log('✅ POST Create:', res.data);
    const id = res.data.id || res.data.insertId;

    // PUT update
    res = await axios.put(`${BASE_URL}/${id}`, { name: 'Updated User' });
    console.log('✅ PUT Update:', res.data);

    // DELETE
    res = await axios.delete(`${BASE_URL}/${id}`);
    console.log('✅ DELETE:', res.data);

  } catch (err) {
    console.error('❌ API Error:', err.message);
  }

  process.exit();
};

runTests();

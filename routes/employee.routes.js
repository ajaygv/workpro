import express from 'express';
const router = express.Router();

// Dummy data for testing
let employees = [
  { id: 1, name: 'Ajay', email: 'ajay@example.com' }
];

router.get('/', (req, res) => {
  res.json(employees);
});

router.post('/', (req, res) => {
  const { name, email } = req.body;
  const newEmployee = { id: employees.length + 1, name, email };
  employees.push(newEmployee);
  res.status(201).json(newEmployee);
});

router.put('/:id', (req, res) => {
  const { id } = req.params;
  const index = employees.findIndex(emp => emp.id === parseInt(id));
  if (index === -1) return res.status(404).json({ error: 'Employee not found' });

  employees[index] = { ...employees[index], ...req.body };
  res.json(employees[index]);
});

router.delete('/:id', (req, res) => {
  const { id } = req.params;
  const index = employees.findIndex(emp => emp.id === parseInt(id));
  if (index === -1) return res.status(404).json({ error: 'Employee not found' });

  const deleted = employees.splice(index, 1);
  res.json(deleted[0]);
});

export default router;

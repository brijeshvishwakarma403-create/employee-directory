const express = require('express');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;
const HOST = process.env.HOST || '127.0.0.1';
const APP_NAME = 'Employee Directory';

app.use(express.static(path.join(__dirname, 'public')));

const employees = [
  { id: 1, name: 'Aarav Sharma', department: 'Engineering' },
  { id: 2, name: 'Priya Nair', department: 'Operations' },
  { id: 3, name: 'Rohan Kulkarni', department: 'Product' }
];

function renderPage() {
  const rows = employees
    .map((emp) => `<tr><td>${emp.id}</td><td>${emp.name}</td><td>${emp.department}</td></tr>`)
    .join('');

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${APP_NAME}</title>
  <link rel="stylesheet" href="/styles.css" />
</head>
<body>
  <header>
    <h1>${APP_NAME}</h1>
  </header>
  <section class="card">
    <h2>Team Members (${employees.length})</h2>
    <table>
      <thead><tr><th>ID</th><th>Name</th><th>Department</th></tr></thead>
      <tbody>${rows}</tbody>
    </table>
  </section>
</body>
</html>`;
}

app.get('/', (req, res) => {
  res.status(200).send(renderPage());
});

app.get('/employees', (req, res) => {
  if (req.headers.accept && req.headers.accept.includes('application/json')) {
    return res.status(200).json(employees);
  }
  res.status(200).send(renderPage());
});

app.listen(PORT, HOST, () => {
  console.log(`${APP_NAME} listening on http://${HOST}:${PORT}`);
});

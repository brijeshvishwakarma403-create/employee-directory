const express = require('express');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;
const HOST = process.env.HOST || '127.0.0.1';
const APP_NAME = 'Employee Directory';
const APP_VERSION = '1.0.0';

app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

const employees = [
  { id: 1, name: 'Aarav Sharma', department: 'Engineering' },
  { id: 2, name: 'Priya Nair', department: 'Operations' },
  { id: 3, name: 'Rohan Kulkarni', department: 'Product' }
];

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function renderPage(errorMessage = '') {
  const rows = employees
    .map(
      (emp) =>
        `<tr><td>${emp.id}</td><td>${escapeHtml(emp.name)}</td><td>${escapeHtml(emp.department)}</td></tr>`
    )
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
    <span class="badge">v${APP_VERSION}</span>
  </header>

  <section class="card">
    <h2>Add Employee</h2>
    <form method="POST" action="/employees">
      <input type="text" name="name" placeholder="Employee Name" required />
      <input type="text" name="department" placeholder="Department" required />
      <button type="submit">Add</button>
    </form>
    ${errorMessage ? `<p class="error">${escapeHtml(errorMessage)}</p>` : ''}
  </section>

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

app.post('/employees', (req, res) => {
  const name = (req.body.name || '').trim();
  const department = (req.body.department || '').trim();

  if (!name || !department) {
    return res
      .status(400)
      .send(renderPage('Both employee name and department are required.'));
  }

  employees.push({
    id: employees.length + 1,
    name,
    department
  });

  res.redirect('/employees');
});

app.get('/health', (req, res) => {
  res.status(200).json({ status: 'ok', version: APP_VERSION });
});

app.listen(PORT, HOST, () => {
  console.log(`${APP_NAME} v${APP_VERSION} listening on http://${HOST}:${PORT}`);
});

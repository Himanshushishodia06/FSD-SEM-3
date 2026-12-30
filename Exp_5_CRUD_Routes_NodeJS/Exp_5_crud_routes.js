const express = require('express');

const app = express();
const port = process.env.PORT || 3000;

app.use(express.json());

const items = [
  { id: 1, name: 'Laptop', description: 'Portable computer' },
  { id: 2, name: 'Book', description: 'Notebook for class' },
  { id: 3, name: 'Phone', description: 'Mobile phone' },
];
let nextItemId = items.length + 1;

function isNonEmptyString(value) {
  return typeof value === 'string' && value.trim().length > 0;
}

app.get('/items', (req, res) => {
  res.status(200).json(items);
});

app.get('/items/:id', (req, res) => {
  const item = items.find((candidate) => candidate.id === Number(req.params.id));
  if (!item) {
    return res.status(404).json({ error: 'Item not found' });
  }
  return res.status(200).json(item);
});

app.post('/items', (req, res) => {
  const { name, description } = req.body || {};
  if (!isNonEmptyString(name) || !isNonEmptyString(description)) {
    return res.status(400).json({
      error: 'name and description are required non-empty strings',
    });
  }

  const item = {
    id: nextItemId++,
    name: name.trim(),
    description: description.trim(),
  };
  items.push(item);
  return res.status(201).json(item);
});

app.put('/items/:id', (req, res) => {
  const item = items.find((candidate) => candidate.id === Number(req.params.id));
  if (!item) {
    return res.status(404).json({ error: 'Item not found' });
  }

  if (!req.body || typeof req.body !== 'object' || Array.isArray(req.body)) {
    return res.status(400).json({ error: 'A JSON object with item fields is required' });
  }

  const updates = {};
  for (const field of ['name', 'description']) {
    if (req.body[field] !== undefined) {
      if (!isNonEmptyString(req.body[field])) {
        return res.status(400).json({ error: `${field} must be a non-empty string` });
      }
      updates[field] = req.body[field].trim();
    }
  }

  if (Object.keys(updates).length === 0) {
    return res.status(400).json({ error: 'At least one item field is required' });
  }

  Object.assign(item, updates);
  return res.status(200).json(item);
});

app.delete('/items/:id', (req, res) => {
  const itemIndex = items.findIndex(
    (candidate) => candidate.id === Number(req.params.id),
  );
  if (itemIndex === -1) {
    return res.status(404).json({ error: 'Item not found' });
  }

  const [deletedItem] = items.splice(itemIndex, 1);
  return res.status(200).json({
    message: 'Item deleted successfully',
    item: deletedItem,
  });
});

const server = app.listen(port, () => {
  console.log(`Server listening at http://localhost:${port}`);
});

function stopServer() {
  server.close((error) => {
    if (error) {
      console.error('Failed to stop server:', error);
      process.exitCode = 1;
      return;
    }
    console.log('Server stopped.');
  });
}

process.once('SIGINT', stopServer);
process.once('SIGTERM', stopServer);

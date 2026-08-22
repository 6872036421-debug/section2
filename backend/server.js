const path = require('path');
const express = require('express');
const app = express();
const PORT = process.env.PORT || 3000;

// Enable JSON body parsing for incoming requests
app.use(express.json());

// Serve frontend static assets (HTML, CSS, JS)
app.use(express.static(path.join(__dirname, '../frontend')));

// Enable CORS so the frontend can communicate with the backend
app.use((req, res, next) => {
  res.header('Access-Control-Allow-Origin', '*');
  res.header('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');
  res.header('Access-Control-Allow-Headers', 'Content-Type, Authorization');
  if (req.method === 'OPTIONS') {
    return res.sendStatus(200);
  }
  next();
});

// In-memory data store with 3 seed ideas matching frontend schema
let ideas = [
  {
    id: 'sample-1',
    title: 'Natural Language Search & Filtering',
    status: 'Considering',
    description: 'Allow users to search across their records using natural conversational queries rather than rigid exact keyword matches.',
    createdAt: 1718000000000
  },
  {
    id: 'sample-2',
    title: 'Dark Mode & Theme Customization',
    status: 'Selected',
    description: 'Provide an eye-friendly dark mode option with customizable accent colors to enhance working in low light environments.',
    createdAt: 1718100000000
  },
  {
    id: 'sample-3',
    title: 'Weekly Automated Progress Digest',
    status: 'New',
    description: 'Send a concise summary email every Monday morning showing top accomplishments and upcoming milestone dates.',
    createdAt: 1718200000000
  }
];

// Root health check / overview route
app.get('/', (req, res) => {
  res.send(`
    <h1>💡 Idea Board Backend API</h1>
    <p>Server is up and running in-memory.</p>
    <ul>
      <li><a href="/ideas">GET /ideas</a> - View all ideas (JSON)</li>
      <li><a href="/ideas/sample-1">GET /ideas/sample-1</a> - View Idea #1</li>
      <li><a href="/ideas/sample-2">GET /ideas/sample-2</a> - View Idea #2</li>
      <li><a href="/ideas/sample-3">GET /ideas/sample-3</a> - View Idea #3</li>
    </ul>
  `);
});

// GET /ideas (and /api/ideas) - Retrieve all ideas
const getAllIdeas = (req, res) => {
  res.json(ideas);
};
app.get('/ideas', getAllIdeas);
app.get('/api/ideas', getAllIdeas);

// GET /ideas/:id (and /api/ideas/:id) - Retrieve a single idea by ID
const getIdeaById = (req, res) => {
  const { id } = req.params;
  const idea = ideas.find(item => item.id === id);
  if (!idea) {
    return res.status(404).json({ error: `Idea with id '${id}' not found.` });
  }
  res.json(idea);
};
app.get('/ideas/:id', getIdeaById);
app.get('/api/ideas/:id', getIdeaById);

// POST /ideas (and /api/ideas) - Create a new idea
const createIdea = (req, res) => {
  const { title, status, description } = req.body;
  if (!title) {
    return res.status(400).json({ error: 'Title is required.' });
  }

  const newIdea = {
    id: 'idea-' + Date.now() + '-' + Math.random().toString(36).substring(2, 7),
    title,
    status: status || 'New',
    description: description || '',
    createdAt: Date.now()
  };

  ideas.unshift(newIdea);
  res.status(201).json(newIdea);
};
app.post('/ideas', createIdea);
app.post('/api/ideas', createIdea);

// PUT /ideas/:id (and /api/ideas/:id) - Update an existing idea
const updateIdea = (req, res) => {
  const { id } = req.params;
  const { title, status, description } = req.body;

  const index = ideas.findIndex(item => item.id === id);
  if (index === -1) {
    return res.status(404).json({ error: `Idea with id '${id}' not found.` });
  }

  const existing = ideas[index];
  const updatedIdea = {
    ...existing,
    title: title !== undefined ? title : existing.title,
    status: status !== undefined ? status : existing.status,
    description: description !== undefined ? description : existing.description
  };

  ideas[index] = updatedIdea;
  res.json(updatedIdea);
};
app.put('/ideas/:id', updateIdea);
app.put('/api/ideas/:id', updateIdea);

// DELETE /ideas/:id (and /api/ideas/:id) - Delete an idea
const deleteIdea = (req, res) => {
  const { id } = req.params;
  const index = ideas.findIndex(item => item.id === id);
  if (index === -1) {
    return res.status(404).json({ error: `Idea with id '${id}' not found.` });
  }

  ideas.splice(index, 1);
  res.json({ message: `Idea with id '${id}' deleted successfully.`, success: true });
};
app.delete('/ideas/:id', deleteIdea);
app.delete('/api/ideas/:id', deleteIdea);

// Start server
app.listen(PORT, () => {
  console.log(`Idea Board Server is running at http://localhost:${PORT}`);
});

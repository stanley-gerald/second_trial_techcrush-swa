const express = require('express');
const app = express();
const port = 3000;

app.use(express.json());

app.use((req, res, next) => {
  console.log(`hello, its a new day`);
  next();
});  


app.get('/', (req, res) => {
  res.send('My Week 2 API!');
});

app.get('/user/:id', (req, res) => {
  const id = req.params.id; 
  res.send(`User[${id}] profile`);
});

app.post('/user', (req, res) => {
  const { name, email} = req.body;
  if (!name || !email) return res.status(400).json({ error: 'Name and email are required' });
  res.status(201).json({ message: `Hello, ${name}!`});
});

app.listen(port, () => {
  console.log(`API listening at http://localhost:${port}`);
});
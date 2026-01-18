const express = require('express');
const fs = require('fs');
const path = require('path');

const app = express();

const BACKEND_URL = process.env.BACKEND_URL || 'http://localhost:5000/api';

app.get('/', async (req, res) => {
  try {
    // 1. fetch backend data
    const response = await fetch(BACKEND_URL);
    const result = await response.json(); // { data: [...] }

    // 2. read HTML file
    let html = fs.readFileSync(
      path.join(__dirname, 'public', 'index.html'),
      'utf-8'
    );

    // 3. convert array to <li>
    const listItems = result.data
      .map(name => `<li>${name}</li>`)
      .join('');

    // 4. inject data into HTML
    html = html.replace('{{DATA}}', listItems);

    // 5. send final HTML
    res.send(html);

  } catch (err) {
    console.error('SERVER ERROR:', err);
    res.status(500).send('Internal Server Error');
  }
});

app.listen(3000, () => {
  console.log('Ares listening on port 3000');
});

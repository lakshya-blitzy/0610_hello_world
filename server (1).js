const _ = require('lodash');

const app = require('express')();
app.get('/', (req, res) => res.end('Hello, World!\n'));
app.get('/good-evening', (req, res) => res.type('text/plain').send('Good evening\n'));
app.listen(3000, () => console.log('Server running at http://127.0.0.1:3000/'));

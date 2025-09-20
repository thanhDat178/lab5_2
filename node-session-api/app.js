const express = require('express');
const session = require('express-session');
const bodyParser = require('body-parser');
const cookieParser = require('cookie-parser');
require('./db');

const authRouter = require('./routes/auth');

const app = express();

// Middleware
app.use(bodyParser.json());
app.use(cookieParser());
app.use(session({
  name: 'session_id',       
  secret: 'mysecretkey',    
  resave: false,
  saveUninitialized: false,
  cookie: { maxAge: 1000 * 60 * 60, httpOnly: true }
}));

// Route prefix /api
app.use('/api', authRouter);

const PORT = 3000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));

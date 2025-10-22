const dotenv = require('dotenv');
dotenv.config();
const express = require('express');
const app = express();
const mongoose = require('mongoose');
const methodOverride = require('method-override');
const morgan = require('morgan');
const session = require('express-session');

// Import middleware
const isSignedIn = require('./middleware/is-signed-in.js');
const passUserToView = require('./middleware/pass-user-to-view.js');

// Import controllers
const authController = require('./controllers/auth.js');
const foodsController = require('./controllers/foods.js');
const usersController = require('./controllers/users.js'); 

const port = process.env.PORT ? process.env.PORT : '3000';

// Connect to MongoDB
mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/cookbook');

mongoose.connection.on('connected', () => {
  console.log(`Connected to MongoDB ${mongoose.connection.name}.`);
});

mongoose.connection.on('error', (err) => {
  console.log('MongoDB connection error:', err);
});

// Middleware
app.use(express.urlencoded({ extended: false }));
app.use(methodOverride('_method'));
app.use(morgan('dev'));
app.use(express.static('public'));

// Session middleware
app.use(
  session({
    secret: process.env.SESSION_SECRET || 'fallback-secret-key-for-development-12345',
    resave: false,
    saveUninitialized: true,
  })
);


app.use(passUserToView);

// Routes
app.use('/auth', authController);
app.use(isSignedIn); 
app.use('/', foodsController);


// Home route
app.get('/', (req, res) => {
  res.render('index.ejs');
});

app.listen(port, () => {
  console.log(`The express app is ready on port ${port}!`);
});
require('dotenv').config();
const express = require('express');
const methodOverride = require('method-override');
const path = require('path');
const connectDB = require('./config/db');
const errors = require('./middleware/errors');

const app = express();
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views/pages'));
app.use(express.static(path.join(__dirname, 'public')));
app.use(express.urlencoded({ extended: false }));
// HTML forms only send GET/POST; ?_method= enables PUT and DELETE
app.use(methodOverride('_method'));

app.get('/', (req, res) => res.redirect('/items'));
app.use('/items', require('./routes/items'));
app.use('/claims', require('./routes/claims'));
app.use(errors.notFound);
app.use(errors.handle);

connectDB()
  .then(() => app.listen(process.env.PORT || 3000, () => console.log('Server started')))
  .catch((err) => { console.error('Database connection failed:', err.message); process.exit(1); });

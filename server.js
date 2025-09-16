const express = require('express');
const mongoose = require('mongoose');
const bodyParser = require('body-parser');
const passport = require('passport');
const path = require('path');
const cors = require('cors');

const keys = require('./config/keys');
const users = require('./routes/users');
const tickets = require('./routes/tickets');

/* Express */
const app = express();
const port = process.env.PORT || 5000;

/* Body Parser */
app.use(bodyParser.urlencoded({ extended: false }));
app.use(bodyParser.json());

/* MongoDB */
mongoose.connect(keys.mongoURI, { 
    useNewUrlParser: true,
    useFindAndModify: false,
    useCreateIndex: true,
    useUnifiedTopology: true
})
.then(() => console.log('MongoDB connected'))
.catch(err => console.log(err));

/* Passport */
app.use(passport.initialize());
require('./config/passport')(passport);

/* Cors */
app.use(cors());

/* Routes */
app.use('/api/users', users);
app.use('/api/tickets', tickets);

/* Serve static assets if in production */
if (process.env.NODE_ENV === 'production') {
    app.use(express.static('client/build'));
    app.get('*', (req, res) => {
        res.sendFile(path.resolve(__dirname, 'client', 'build', 'index.html'));
    });
}

app.listen(port, () => console.log(`Server running on port ${port}`));
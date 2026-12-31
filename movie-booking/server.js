

const express = require('express');
const logger = require('./middleware/logger');
const authenticate = require('./middleware/authenticate');
const verifyAge = require('./middleware/verify');

const app = express();


app.use(express.json());
app.use(logger);
const movies = [
    { id: 1, title: 'Interstellar', genre: 'Sci-Fi' },
    { id: 2, title: 'Inception', genre: 'Thriller' },
    { id: 3, title: 'The Dark Knight', genre: 'Action' }
];

app.get('/movies', (req, res) => {
    res.status(200).json({
        movies
    });
});

app.post('/book', authenticate, verifyAge, (req, res) => {
    res.status(200).json({
        message: 'Ticket booked successfully'
    });
});

app.listen(3000, () => {
    console.log(`Server is running on http://localhost:3000`);
});
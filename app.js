const express = require('express');
const app = express();

const usersRouter = require('./routers/users.router');

app.use(express.json());

app.get('/', (req, res) => {
    res.send('<h2>Application is running 🚀</h2>');
});

app.use('/users', usersRouter);

const PORT = 3000;
app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});

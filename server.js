const express = require('express');
const cors = require('cors');
const app = express();
const userRoutes = require('./routes/users.js');

app.use(cors());
app.use(express.json());
app.use('/api/users', userRoutes);

app.listen(8080, () => {
    console.log('Server running on port 8080');
});

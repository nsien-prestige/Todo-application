const app = require('./app');
const db = require('./configs/database');

const PORT = process.env.PORT || 3000;

// Connect to the database
db.connectDB();

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
})
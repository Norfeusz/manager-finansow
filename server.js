const express = require('express');
const cors = require('cors');
require('dotenv').config({ path: './.env' });

const expenseRoutes = require('./routes/expenseRoutes');
const transactionRoutes = require('./routes/transactionRoutes'); // <-- NOWA LINIA

const app = express();
const port = process.env.PORT || 3001;

// Middleware
app.use(cors());
app.use(express.json());

// Rejestracja tras
app.use('/api/expenses', expenseRoutes);
app.use('/api/transactions', transactionRoutes); // <-- NOWA LINIA


app.listen(port, () => {
  console.log(`🚀 Serwer nasłuchuje na porcie ${port}`);
});
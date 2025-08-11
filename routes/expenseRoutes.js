const express = require('express');
const router = express.Router();
const { addExpense } = require('../controllers/expenseController');

// Definiujemy tylko trasę POST do dodawania nowego wpisu
router.post('/', addExpense);

module.exports = router;
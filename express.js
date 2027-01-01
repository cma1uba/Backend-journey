import express from 'express';
import dotenv from 'dotenv';
import mongoose from 'mongoose';
import Expense from './expenseSchema.js';
import fs from 'node:fs'
    
dotenv.config();

const app = express();
app.use(express.json())
const PORT = 8080;

app.get('/', (req, res) => {
    res.json({message: 'Hello from express server'});
});

app.get('/api/todos', (req, res) => {
    const todos = JSON.parse(fs.readFileSync('todos.json', 'utf-8'))
    res.json(todos)
})

app.get('/api/expenses', async (req, res) => {
    const expenses = await Expense.find()
    res.json(expenses)
})
app.get('/api/expenses/total', async (req, res) => {
    const expenses = await Expense.find()
    const total = expenses.reduce((sum, e) => sum + e.amount, 0)
    res.json({total: total})
})

app.get('/about', (req, res) => {
    res.send('This is my backend')
})

app.get('/hello/:name', (req, res) => {
    res.send(`Hello ${req.params.name}`)
})

app.post('/api/expenses', async (req, res) => {
    const newExpense = new Expense ({
        name: req.body.name,
        amount: req.body.amount
    })
    await newExpense.save()
    res.json(newExpense)
})

mongoose.connect(process.env.MONGODB_URI)
    .then(() => console.log('Connected to MongoDB'))
    .catch((error) => console.error('Error connecting to MongoDB:', error))

app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`)
})
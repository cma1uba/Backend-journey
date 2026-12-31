import express from 'express';
import fs from 'node:fs'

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

app.get('/api/expenses', (req, res) => {
    const expenses = JSON.parse(fs.readFileSync('expenses.json', 'utf-8'))
    res.json(expenses)
})
app.get('/api/expenses/total', (req, res) => {
    const expenses = JSON.parse(fs.readFileSync('expenses.json', 'utf-8'))
    const total = expenses.reduce((sum, e) => sum + e.amount, 0)
    res.json({total: total})
})

app.get('/about', (req, res) => {
    res.send('This is my backend')
})

app.get('/hello/:name', (req, res) => {
    res.send(`Hello ${req.params.name}`)
})

app.post('/api/expenses', (req, res) => {
    const expenses = JSON.parse(fs.readFileSync('expenses.json', 'utf-8'))
    const newExpense = {
        id: expenses.length + 1,
        name: req.body.name,
        amount: req.body.amount
    }
    expenses.push(newExpense)
    fs.writeFileSync('expenses.json', JSON.stringify(expenses, null, 2))
    res.json(newExpense)
})

app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`)
})
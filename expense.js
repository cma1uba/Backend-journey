import fs from 'node:fs'

const command = process.argv[2]
const name = process.argv[3]
const amount = Number(process.argv[4])

let expenses = []
if (fs.existsSync('expenses.json')) {
    expenses = JSON.parse(fs.readFileSync('expenses.json', 'utf-8'))
}

function save() {
    fs.writeFileSync('expenses.json', JSON.stringify(expenses, null, 2))
}

if (command === 'add' && name && amount) {
    expenses.push({id: expenses.length + 1, name: name, amount: amount})
    console.log(`Added: ${name} - K${amount}`)
    save()
}else if (command === 'list') {
    console.log(expenses)
}else if (command === 'total') {
    const total = expenses.reduce((sum, e) => sum + e.amount, 0)
    console.log(`Total spent: K${total}`)
}else if (command === 'delete') {
    const id = Nummber(name)
    expenses = expenses.filter(t => t.id !== Number(value))
    save()
    console.log(`Deleted ${id}`)
}else{
    console.log('Use: add <name> <amount> / list / total / delete')
}
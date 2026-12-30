import fs from 'node:fs'

const command = process.argv[2]
const value = process.argv[3]

let todos = []
if (fs.existsSync('todos.json')) {
    todos = JSON.parse(fs.readFileSync('todos.json', 'utf-8'))
}

function save() {
    fs.writeFileSync('todos.json', JSON.stringify(todos, null, 2))
}

if (command === 'add' && value) {
    todos.push({id: todos.length + 1, task: value, done: false})
    save()
}else if (command === 'list') {
    console.log(todos)
}else if (command === 'done') {
    const todo = todos.find(t => t.id ===Number(value))
    if (todo) {
        todo.done = true
        save()
        console.log(`Done: ${todo.task}`)
    }
}else if (command === 'delete') {
    todos = todos.filter(t => t.id !== Number(value))
    save()
    console.log(`Delete ${value}`)
}else{
    console.log('Use: add / list / done / delete')
}
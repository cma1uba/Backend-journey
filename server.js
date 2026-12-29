import http from 'node:http'
import dotenv from 'dotenv'

import {users} from './data.js'

dotenv.config()
const PORT = process.env.PORT || 5000

const server = http.createServer((req, res) => {
    if (req.url == '/') {
        res.end('Hello from my server')
    }else if (req.url === '/api/users'){
       res.writeHead(200, {'content-type': 'application/json'})
       res.end(JSON.stringify(users))
    }else if (req.url === `/api/users/1`){
        res.writeHead(200, {'content-type': 'application/json'})
        res.end(JSON.stringify(users[0]))
    }else if (req.url === `/api/users/2`){
        res.writeHead(200, {'content-type': 'application/json'})
        res.end(JSON.stringify(users[1]))
    }else{
        res.writeHead(404, {'content-type': 'application/json'})
        res.end(JSON.stringify({message: 'Not found'}))
    }
})

server.listen(PORT, ()=>{
    console.log(`Server running on http://localhost:${PORT}`)
})
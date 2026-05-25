const express = require('express')
const app = express()
const cors = require('cors')

const hostname = 'localhost'
const PORT = 3000

const eletricoController = require('./controller/eletrico.controller')
const conn = require('./db/conn')

// --- Middleware ---

app.use(express.urlencoded({extended: true}))
app.use(express.json())
app.use(cors())

// --- Rotas ---

app.post('/eletrico', eletricoController.cadastrar)

// --- Configurando o Server ---

conn.sync()
.then(()=>{
    app.listen(PORT,hostname, ()=>{
        console.log(`Servidor rodando em http://${hostname}:${PORT}`)
    })
})

.catch((err)=>{
    console.log('Erro de conexão com o Banco de Dados!', err)
})
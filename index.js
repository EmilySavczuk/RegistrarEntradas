// npm init -> inicia a API
// npm i express -> biblioteca do express
const express = require("express")
const app = express()
const port = 3000
app.use(express.json())

// npm i mysql2
const db = require("./db")

// npm i cors
const cors = require("cors")
app.use(cors())

app.post("/entrar", async (req, res)=>{
  const cliente = req.body
  try {  
    const resultado = await db.pool.query(
    'INSERT INTO visitantes (nome_completo, turma, tipo) VALUES (?, ?, ?)',
    [cliente.nome_completo, cliente.turma, "entrada"]
    )
    res.status(200).send("Entrada registrada!")
  } catch (erro) {
    res.status(500).send("Erro intermo")
    console.log(erro)
  }

})

app.post("/sair", async (req, res)=>{
    const cliente = req.body
    try {  
      const resultado = await db.pool.query(
      'INSERT INTO visitantes (nome_completo, turma, tipo) VALUES (?, ?, ?)',
      [cliente.nome_completo, cliente.turma, "saida"]
      )
      res.status(200).send("Saida Registrada!!")
    } catch (erro) {
      res.status(500).send("Erro intermo")
      console.log(erro)
    }
  
  })


app.get("/clientes", async (req, res)=>{
  try{
    const resultado = await db.pool.query("SELECT * FROM visitantes")
    res.json(resultado[0])
  } catch (erro){
    res.status(500).send("erro")
  }
  
})

app.listen(port, ()=>{
  console.log("API RODANDO NA PORTA" + port)
})

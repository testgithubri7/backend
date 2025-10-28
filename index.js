


require('dotenv').config()

import express from 'express'
const app = express()
const port = process.env.PORT

app.get('/', (req, res) => {
  res.send('Hello World!')
})

app.get('/twitter',(req,res) => {
    res.send('hello guys')
})

app.get('/big',(req,res) =>{
    req.send('i love u')
})

app.get('/small',(req,res) =>{
    req.send('i love u')
})

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})
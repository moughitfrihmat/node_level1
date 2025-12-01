//const express = require('express')
//const app = express()
//const port = 3004
//
//app.get('/', (req, res) => {
//  res.send('<h1>hello!!!!!!!!!</h1>')
//})
//
//app.listen(port, () => {
//  console.log(`http://localhost:3004/`)
//})

const express = require('express')
const app = express()
const port = 3004

app.get('/', (req, res) => {
  res.sendFile("./views/home.html",{root: __dirname});
})

app.listen(port, () => {
  console.log(`http://localhost:${port}/`)
})
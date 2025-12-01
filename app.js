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
const mongoose = require('mongoose');


app.get('/', (req, res) => {
  res.sendFile("./views/home.html",{root: __dirname});
})



//connect==> then ()  noconnect==> catch
mongoose
.connect('mongodb+srv://frihmat10:Dfmtimo21msf@cluster0.9es1pp9.mongodb.net/all-data?appName=Cluster0')
.then(()=>{
    app.listen(port, () => {
    console.log(`http://localhost:${port}/`);
})
})
.catch((err)=>{console.log(err)});
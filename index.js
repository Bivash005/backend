require('dotenv').config({ quiet: false })
const express = require('express')
const app = express()
const port = 3000

app.get('/', (req, res) => {
  res.send('Hello  My World!')
})

app.get('/twitter', (req, res) => {
  res.send('Hello Twitter!')
})

app.get('/facebook',(req,res)=>{
    res.send('just stop scrolling already')
})

app.listen(process.env.port, () => {
  console.log(`Example app listening on port ${port}`)
})

const express = require('express')
const app = express()
const userRouter = require('./route/userRouter')
const dotenv = require('dotenv')
dotenv.config()

const PORT = process.env.PORT
app.use(express.json())
require('./config/database')

app.use(userRouter)

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`)
})

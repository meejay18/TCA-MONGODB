const mongoose = require('mongoose')
const dotenv = require('dotenv')
dotenv.config()
const db = process.env.MONGO_URI

mongoose
  .connect(db)
  .then(() => {
    console.log(`Database connected`)
  })
  .catch((err) => {
    console.log(`Error with connection: ${err.message}`)
  })

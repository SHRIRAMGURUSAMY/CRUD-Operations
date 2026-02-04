const express = require("express")
require("dotenv").config()
const { MongoClient } = require("mongodb")


const app = express()

const { PORT, MONGO_URI } = process.env

const client = new MongoClient(MONGO_URI)

const connectDB = async () => {
  await client.connect()
  console.log("MongoDB connected")
}

module.exports = { client }



const routes = require("./src/routes/commonRoutes")

app.use(express.json())
app.use("/helo", routes)

app.listen(PORT, async () => {
  console.log(`Server running on port ${PORT}`)
  await connectDB()
})
          
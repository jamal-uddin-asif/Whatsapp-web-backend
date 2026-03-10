const express = require('express')
const app = express()
const cors = requere('cors')

// Middleware
app.use(cors())

module.exports = app
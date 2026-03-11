const express = require('express')
const app = express()
const cors = require('cors')
const whatsappService = require('./services/whatsapp.service.js')

// Middleware
app.use(cors())

module.exports = app
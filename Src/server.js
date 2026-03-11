require('dotenv').config();
const http = require('http');
const app = require('./app.js')
const server = http.createServer(app)
const PORT = process.env.PORT || 3000

server.listen(PORT, () => {
  console.log(`Whatsapp web app listening on port ${PORT}`)
})

const whatsappService = require('./services/whatsapp.service')

// whatsappService.initialize()
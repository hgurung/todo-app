const express = require('express')
const cors = require('cors')
const { errors } = require('celebrate')
require('dotenv').config()

const app = express()
const PORT = process.env.PORT || 3030

app.use(express.json())

// Apply cors with domains from .env later
// const corsList = process.env.ORIGINS.split(',') || []
// const corsOptions = {
//   origin: function (origin, callback) {
//     if (!origin) {
//         callback('Origin is not allowed')
//     }
//     if (!corsList.includes(origin)) {
//         callback('Origin is not allowed')
//     }
//     callback(true)
//   }
// }

app.use(cors())

// mongo db connections
const setupDB = require('./db/conn')
setupDB()

// Middleware to check api token in headers
const validateToken = require('./middleware/validate-token')

// Require routes here
const router = require('./router/v1/index')
app.use('/api', validateToken, router)

// Error handling for validations
app.use(errors())

app.get('/', async (req, res) => {
    const todosData = await Todos.find()
    console.log('todosData', todosData)
    res.status(200).send('<h1>Welcome to API Server</h1>')
})

app.listen(PORT, () => {
    console.log(`Application is running at port ${PORT}`)
})

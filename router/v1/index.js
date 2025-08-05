const express = require('express')
const todos = require('./todos/todos')

const router = express.Router()

router.use('/v1', todos)

module.exports = router
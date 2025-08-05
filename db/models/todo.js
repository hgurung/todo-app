const mongoose = require('mongoose')

const todoSchema = new mongoose.Schema({
    title: {
        type: String
    },
    description: {
        type: String
    }
}, {
    timestamps: true
})

const Todos = mongoose.model('Todo', todoSchema)

module.exports = Todos
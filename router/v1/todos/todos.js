const express = require('express')
const router = express.Router()

// load model here
const Todos = require('./../../../db/models/todo')

// Validator here
const { celebrate } = require('celebrate');
const { todosDataValidator, todosPatchValidator, todosIdValidator } = require('./../../../validators/todos/todos')

// Get all todos
router.get('/todos', async (req, res) => {
    try {
        const todos = await Todos.find().sort({'updatedAt': -1})
        res.status(200).json({ data: todos })
    } catch (error) {
        res.status(400).json([{ message: error.message || 'Something went wrong'}])
    }
})

// Post todos
router.post('/todos', celebrate(todosDataValidator), async (req, res) => {
    try {
        const { title, description } = req.body
        const todos = await Todos.create({ title, description })
        res.status(201).json(todos)
    } catch (error) {
        res.status(400).json([{ message: error.message || 'Something went wrong'}])
    }
})

// Patch todos
router.put('/todos/:id', celebrate(todosPatchValidator), async (req, res) => {
    try {
        const { id } = req.params
        const { title, description } = req.body
        const todos = await Todos.findByIdAndUpdate(id, { title, description })
        if (!todos) {
            return res.status(404).json({ message: 'Todo was not found'})
        }
        res.status(200).json(todos)
    } catch (error) {
        res.status(400).json([{ message: error.message || 'Something went wrong'}])
    }
})

// Get todos by id
router.get('/todos/:id', celebrate(todosIdValidator), async (req, res) => {
    try {
        const { id } = req.params
        const todos = await Todos.findById(id)
        res.status(200).json(todos)
    } catch (error) {
        res.status(400).json([{ message: error.message || 'Something went wrong'}])
    }
})

// Delete todos
router.delete('/todos/:id', celebrate(todosIdValidator), async (req, res) => {
    try {
        const { id } = req.params
        const todos = await Todos.findByIdAndDelete(id)
        res.status(200).json(todos)
    } catch (error) {
        res.status(400).json([{ message: error.message || 'Something went wrong'}])
    }
})

module.exports = router
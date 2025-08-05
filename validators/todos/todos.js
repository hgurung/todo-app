const { Joi, Segments } = require('celebrate');

const todosDataValidator = {
    [Segments.BODY]: Joi.object().keys({
        title: Joi.string().min(3).required(),
        description: Joi.string().min(3).required(),
    })
}

const todosPatchValidator = {
    ...todosDataValidator,
    [Segments.PARAMS]: Joi.object().keys({
        id: Joi.string().hex().length(24)
    })
}

const todosIdValidator = {
    [Segments.PARAMS]: Joi.object().keys({
        id: Joi.string().hex().length(24)
    })
}

module.exports = {
    todosDataValidator,
    todosPatchValidator,
    todosIdValidator
}
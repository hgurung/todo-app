const mongoose = require('mongoose')
require('dotenv').config()

const MONGODB_URL = process.env.MONGODB_URL

const setupDB = () => {
    mongoose.connect(MONGODB_URL).then(() => {
        console.log('Database was connected sucessfully')
    }).catch(err => {
        console.error('Database not connected')
    })
}

module.exports = setupDB
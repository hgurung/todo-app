require('dotenv').config()

const validateToken = (req, res, next) => {
    // check token in headers
    const token = req.headers['authorization']
    if (!token) {
        return res.status(401).json({ message: 'Not authenticated'})
    }
    // Now check with headers match with process.env.API_TOKEN
    if (token !== process.env.API_TOKEN) {
        return res.status(401).json({ message: 'Not authenticated'})
    }
    next()
}

module.exports = validateToken
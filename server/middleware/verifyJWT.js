const jwt = require("jsonwebtoken")

const verifyJWT = (req, res, next) => {
    const aouthHeder = req.headers.Authorization || req.headers.authorization

    if (!aouthHeder?.startsWith('Bearer'))
        return res.status(401).json({ Message: "Unauthorized" })

    const token = aouthHeder.split(' ')[1]

    jwt.verify(
        token,
        process.env.ACCESS_TOKEN_SECRET,
        (err, decoded) => {
            if (err) return res.status(403).json({ message: "Forbidden" })
            req.user = decoded
            next()
        }
    )
}

module.exports = verifyJWT

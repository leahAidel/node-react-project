const User = require("../modules/Users")
const bcrypt = require("bcrypt")
const jwt = require("jsonwebtoken")

//register
const register = async (req, res) => {
    const { username, password, name, email, phone } = req.body
    if (!name || !username || !password || !email) {
        return res.status(400).json({ message: "all fields are required" })
    }

    const checkUsername = await User.findOne({ username }).lean()
    if (checkUsername) {
        return res.status(409).json({ message: "username exist" })
    }

    const hashedPwd = await bcrypt.hash(password, 10)
    const userObj = { name, username, email, phone, password: hashedPwd }

    const user = await User.create(userObj)
    if (user) {
        return res.status(201).json({ message: `New user ${user.username} created` })
    } else {
        return res.status(400).json({ message: "Invalid user received" })
    }
}

//login
const login = async (req, res) => {


    const { username1, username2, password1, password2 } = req.body
    //-------------------------------------------------------------------
    console.log("tfgyhjk", username1, username2, password1, password2);
    if (!username1 || !username2 || !password1 || !password2) {
        return res.status(400).json({ message: "All failds are required" })
    }

    const findUser1 = await User.findOne({ username: username1 }).lean()
    const findUser2 = await User.findOne({ username: username2 }).lean()
    //------------------------------------------
    console.log(findUser1, findUser2);

    if (!findUser1 || !findUser2) {
        return res.status(401).json({ message: "Unauthorized 1" })
    }

    const matchUser1 = await bcrypt.compare(password1, findUser1.password)
    const matchUser2 = await bcrypt.compare(password2, findUser2.password)
    if (!matchUser1 || !matchUser2) {
        return res.status(401).json({ message: "Unauthorized 2" })
    }

    const userInfo = {
        _id1: findUser1._id,
        _id2: findUser2._id,
        name1: findUser1.name,
        name2: findUser2.name,
        roles1: findUser1.roles,
        roles2: findUser2.roles,
        username1: findUser1.username,
        username2: findUser2.username,
        email1: findUser1.email,
        email2: findUser2.email
    }

    const accessToken = jwt.sign(userInfo, process.env.ACCESS_TOKEN_SECRET)
    res.json({ accessToken })
}

module.exports = { login, register }
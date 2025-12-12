const Game = require("../modules/Game")
const User = require("../modules/Users")
const fs = require("fs")
//start game
const startGame = async (req, res) => {
    console.log("asdfghj");

    const userId1 = req.user._id1
    const userId2 = req.user._id2
    console.log(userId1, userId2);

    if (!userId1 || !userId2) {
        return res.status(400).json({ message: "users are required" })
    }
    const findUser1 = await User.findOne({ _id: userId1 }).lean()
    const findUser2 = await User.findOne({ _id: userId2 }).lean()
    if (!findUser1 || !findUser2) {
        return res.status(401).json({ message: "users are not defind" })
    }

    const randNam = () => Math.floor(Math.random() * 100)
    const player1Start = randNam()
    const player2Start = randNam()
    const player1Target = randNam()
    const player2Target = randNam()

    const newGame = await Game.create({ player1: userId1, player2: userId2 })
    if (newGame) {
        return res.status(201).json(
            {
                message: `New game started`,
                player1Start,
                player2Start,
                player1Target,
                player2Target
            })
    } else {
        return res.status(400).json({ message: "Invalid user received" })
    }
}

//עדכון מנצח
const updateWinner = async (req, res) => {
    const { winnerId } = req.body
    const userId1 = req.user._id1
    const userId2 = req.user._id2

    if (!winnerId || !userId1 || !userId2) {
        return res.status(400).json({ message: "user is required" })
    }

    const game = await Game.findOne({ player1: userId1, player2: userId2 })
    if (!game) {
        return res.status(400).json({ message: "game not found" })
    }
    game.winner = winnerId
    await game.save()

    //כתיבה ללוג
    const player1 = await User.findById(userId1);
    const player2 = await User.findById(userId2);
    const winner = await User.findById(winnerId);


    fs.appendFile('./log', `\nUser1:${player1.name} \nUser2:${player2.name} \nwinner:${winner.name}\ndate:${game.updatedAt}`, (err) => {
        if (err) throw err
    })

    res.json(game)

}
module.exports = { startGame, updateWinner }
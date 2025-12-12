import { useState } from "react";
import { Button } from 'primereact/button';
import useAuth from '../auth/useAuth';
import { useEffect } from "react";
import { classNames } from "primereact/utils";
const { useStartGameMutation, useUpdateWinnerMutation } = require("./gameApiSlice")

const StartGame = () => {

    //משתנים מהתוקן
    const [loading, setLoading] = useState(false);
    const token = useAuth()
    let [player1Start, setPlayer1Start] = useState()
    let [player2Start, setPlayer2Start] = useState()
    const [player1Target, setPlayer1Target] = useState()
    const [player2Target, setPlayer2Target] = useState()

    //התחלת משחק
    const [startGame, { isSuccess, data }] = useStartGameMutation()
    const [gameOver, setGameOver] = useState(false);
    const [tor, setTor] = useState("player1")
    const [updateWinner,{isError,error}] = useUpdateWinnerMutation()
    //מתי לאפשר את כפתור התחלת המשחק
    const [visible, setVisible] = useState(false)

    const [able, setAble] = useState(true)
    console.log(token);

    const load = () => {
        setLoading(true);
        startGame()
        setTimeout(() => {
            setLoading(false);
        }, 2000);
    };
    useEffect(() => {
        if (isSuccess) {
            setPlayer1Start(data.player1Start)
            setPlayer2Start(data.player2Start)
            setPlayer1Target(data.player1Target)
            setPlayer2Target(data.player2Target)
            setVisible(true)
        }
    }, [isSuccess])

    const hundlePluse = (value, setValue, tor) => {
        setValue(value + 1)
        setTor(tor)
    }
    const hundleMinus = (value, setValue, tor) => {
        setValue(value - 1)
        setTor(tor)
    }
    const hundleCefel = (value, setValue, tor) => {
        setValue(value * 2)
        setTor(tor)
    }
    const hundleChiluk = (value, setValue, tor) => {
        setValue(Math.floor(value / 2))
        setTor(tor)
    }

    useEffect(() => {
        if (player1Start >= 0 && player2Start >= 0) {
            if (player1Start == player1Target) {
                
                updateWinner({winnerId:token[0]._id1})
                setGameOver(true)
            }
            if (player2Start == player2Target) {
                updateWinner({winnerId:token[0]._id2})
                setGameOver(true)
            }
        }
    }, [player1Start, player2Start])

    return (
        <>
            {/* <h1>  {token[0].name2} ול {token[0].name1}ברוכים הבאים ל </h1> */}
            <div className="card flex flex-wrap justify-content-center gap-3">
                <Button label="בא נתחיל לשחק" icon="pi pi-check" loading={loading}
                    onClick={
                        load
                    } disabled={visible} />
            </div>
            {isError && JSON.stringify(error)}
            {visible && <>
                <div >
                    <h2>{token[0].name1}</h2>
                    <h3>היעד שלך הוא:{data.player1Target}</h3>
                    <div style={{ backgroundColor: tor == "player1" ? "lightpink" : "lightgray" }}>
                        <label>{player1Start}</label>

                        <Button disabled={gameOver || tor !== "player1"} rounded severity="success" onClick={() => hundlePluse(player1Start, setPlayer1Start, "player2")}>+1</Button>
                        <Button disabled={gameOver || tor !== "player1"} rounded severity="success" onClick={() => hundleMinus(player1Start, setPlayer1Start, "player2")}>-1</Button>
                        <Button disabled={gameOver || tor !== "player1"} rounded severity="success" onClick={() => hundleCefel(player1Start, setPlayer1Start, "player2")}>*2</Button>
                        <Button disabled={gameOver || tor !== "player1"} rounded severity="success" onClick={() => hundleChiluk(player1Start, setPlayer1Start, "player2")}>/2</Button>

                    </div>
                </div>
                <div>
                    <h2>{token[0].name2}</h2>
                    <h3>היעד שלך הוא:{data.player2Target}</h3>
                    <div>
                        <label>{player2Start}</label>
                        <div style={{ backgroundColor: tor == "player2" ? "lightpink" : "lightgray" }}>
                            <Button disabled={gameOver || tor !== "player2"} rounded severity="success" onClick={() => hundlePluse(player2Start, setPlayer2Start, "player1")}>+1</Button>
                            <Button disabled={gameOver || tor !== "player2"} rounded severity="success" onClick={() => hundleMinus(player2Start, setPlayer2Start, "player1")}>-1</Button>
                            <Button disabled={gameOver || tor !== "player2"} rounded severity="success" onClick={() => hundleCefel(player2Start, setPlayer2Start, "player1")}>*2</Button>
                            <Button disabled={gameOver || tor !== "player2"} rounded severity="success" onClick={() => hundleChiluk(player2Start, setPlayer2Start, "player1")}>/2</Button>
                        </div>
                    </div>
                </div>
            </>}
        </>
    )
}
export default StartGame
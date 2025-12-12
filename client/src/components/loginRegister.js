import React, { useState } from 'react';
import { Button } from 'primereact/button';
import Login from '../features/auth/login';
import Register from '../features/auth/register';

const LoginRegister = () => {
    const [showLogin, setShowLogin] = useState(true)
    const [showRegister, setShowRegister] = useState(false)

    const hundleClickLogin = () => {
        setShowLogin(!showLogin)
        setShowRegister(false)
    }
    const hundleClickRegister = () => {
        setShowRegister(!showRegister)
        setShowLogin(false)
    }

    return (
        <div className="card flex flex-wrap justify-content-center gap-3">
            {!showLogin&&<Button label="התחבר" severity="login" outlined onClick={hundleClickLogin} />}
            {!showRegister&&<Button label="? עדיין אינך רשום" severity="register" outlined onClick={hundleClickRegister} />}
            {showLogin && <Login />}
            {showRegister && <Register />}
        </div>
    )
}

export default LoginRegister
import { useLoginMutation } from "./authApiSlice"
import React, { useState, useEffect } from "react";
import { InputText } from "primereact/inputtext";
import { Button } from 'primereact/button';
import { useDispatch } from "react-redux";
import { setToken } from "./authSlice";
import { useNavigate } from "react-router-dom";


const Login = () => {

    const [login, { isError, isLoading, isSuccess, error, data }] = useLoginMutation()
    const dispatch = useDispatch()
    const [formData, setFormData] = useState({
        username1: "",
        username2: "",
        password1: "",
        password2: ""
    })
    const [loading, setLoading] = useState(false);

    const navigate = useNavigate()
    const load = () => {
        setLoading(true);
        setTimeout(() => {
            setLoading(false);
        }, 2000);
    };

    useEffect(() => {
        if (isSuccess) {
            dispatch(setToken({ token: data.accessToken }))
            navigate("/start")
        }
    }, [isSuccess])

    const hundleSubmit = (e) => {
        e.preventDefault();
        //------------------------
        console.log(formData);
        login(formData)
    }

    const hundleChange = (e) => {
        const { name, value } = e.target
        setFormData({
            ...formData,
            [name]: value
        })
    }

    return (
        <div className="card flex justify-content-center">
            <form onSubmit={(e) => hundleSubmit(e)}>
                {isError && JSON.stringify(error)}
                <div className="flex flex-column gap-2">
                    <label htmlFor="username1">שחקן 1</label>
                    <InputText id="username1" aria-describedby="username1-help" name="username1" type="text" required
                        onChange={(e) => hundleChange(e)} />
                </div>
                <div className="flex flex-column gap-2">
                    <label htmlFor="username2">שחקן 2</label>
                    <InputText id="username2" aria-describedby="username2-help" name="username2" type="text" required
                        onChange={(e) => hundleChange(e)} />
                </div>
                <div className="flex flex-column gap-2">
                    <label htmlFor="password1">סיסמא של שחקן 1</label>
                    <InputText id="password1" aria-describedby="password1-help" name="password1" type="password1" required
                        onChange={(e) => hundleChange(e)} />
                </div>
                <div className="flex flex-column gap-2">
                    <label htmlFor="password2">סיסמא של שחקן 2</label>
                    <InputText id="password2" aria-describedby="password-help" name="password2" type="password2" required
                        onChange={(e) => hundleChange(e)} />
                </div>
                <div className="card flex flex-wrap justify-content-center gap-3">
                    <Button label="כניסה" icon="pi pi-check" loading={loading} type="submit" />
                </div>
            </form>
        </div>
    )
}

export default Login
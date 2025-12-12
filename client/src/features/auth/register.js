import { useRegisterMutation } from "./authApiSlice"
import { useEffect, useState } from 'react';
import { InputText } from "primereact/inputtext";
import { useNavigate } from "react-router-dom";
import { Button } from 'primereact/button';

const Register = () => {
    const [register, { isError, isSuccess, data, error, isLoading }] = useRegisterMutation()
    const navigate = useNavigate()
    const [count, setCount] = useState(0)

    const [formData, setFormData] = useState({
        username: "",
        name: "",
        password: "",
        phone: "",
        email: ""
    })

    const [loading, setLoading] = useState(false);
    const load = () => {
        setLoading(true);

        setTimeout(() => {
            setLoading(false);
        }, 2000);
    };

    useEffect(() => {
        if (isSuccess) {
            if (count === 0) {
                setCount(count + 1)
            }
            navigate("/login")
        }
    }, [isSuccess])

    const hundleChange = (e) => {
        const { name, value } = e.target
        setFormData({
            ...formData,
            [name]: value
        })
    }
    const hundleSubmit = (e) => {
        e.preventDefault();
        register(formData)
    }

    return (
        <div className="card flex justify-content-center">
            {isError && JSON.stringify(error)}
            <form onSubmit={(e) => hundleSubmit(e)} className="register-form">
                <div className="flex flex-column gap-2">
                    <label htmlFor="username">שם משתמש</label>
                    <InputText id="username" aria-describedby="username-help"
                        onChange={(e) => hundleChange(e)}
                        name="username" type="text" required />
                </div>
                <div className="flex flex-column gap-2">
                    <label htmlFor="name">שם פרטי</label>
                    <InputText id="name" aria-describedby="name-help"
                        onChange={(e) => hundleChange(e)}
                        name="name" type="text" required />
                </div>
                <div className="flex flex-column gap-2">
                    <label htmlFor="password">סיסמא</label>
                    <InputText id="password" aria-describedby="password-help"
                        onChange={(e) => hundleChange(e)}
                        name="password" type="password" required />
                </div>
                <div className="flex flex-column gap-2">
                    <label htmlFor="phone">טלפון</label>
                    <InputText id="phone" aria-describedby="phone-help"
                        onChange={(e) => hundleChange(e)}
                        name="phone" type="text" required />
                </div>
                <div className="flex flex-column gap-2">
                    <label htmlFor="email">מייל</label>
                    <InputText id="email" aria-describedby="email-help"
                        onChange={(e) => hundleChange(e)}
                        name="email" type="email" required />
                </div>
                <div className="card flex flex-wrap justify-content-center gap-3">
                    <Button type="submit" label="הרשמה" icon="pi pi-check" loading={loading} />
                </div>
            </form>
        </div>
    )
}

export default Register
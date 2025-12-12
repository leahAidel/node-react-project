import { Outlet } from 'react-router-dom';
import { useState } from 'react';
import { Sidebar } from 'primereact/sidebar';
import Mybasket from '../features/basket/myBasket';
import LoginRegister from './loginRegister';
import Navbar from './Navbar';

export default function Layout() {

    const [visibleRight, setVisibleRight] = useState(false);
    const [visible, setVisible] = useState(false);

    return (
        <div className="card">
            <Navbar onCartClick={() => setVisible(true)} onLoginClick={() => setVisibleRight(true)} />

            <Sidebar visible={visible} onHide={() => setVisible(false)} className="w-full md:w-20rem lg:w-30rem">
                <h2>עגלת קניות</h2>
                <Mybasket />
            </Sidebar>

            {/* <Sidebar visible={visibleRight} position="right" onHide={() => setVisibleRight(false)}>
                <h2>הרשמה/התחברות</h2>
                <LoginRegister />
            </Sidebar> */}

            <main>
                <Outlet />
            </main>
        </div>
    )
}
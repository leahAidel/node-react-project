import { TabMenu } from 'primereact/tabmenu';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { removeToken } from '../features/auth/authSlice';
import useAuth from '../features/auth/useAuth';

export default function Navbar({ onCartClick, onLoginClick }) {
    const { isUserLoggedIn } = useSelector((state) => state.auth);
    const roles = useAuth();
    console.log(roles);
    
    const isAdmin = roles && roles[0].roles === "Admin";
    const dispatch = useDispatch();
    const navigate = useNavigate();

    const handleLogout = () => {
        dispatch(removeToken());
        navigate("/login");
    };

    const items = [
        isUserLoggedIn && !isAdmin && { label: 'משחק', icon: 'pi pi-discord', command: () => navigate('/start') },
        { label: 'התחברות', icon: 'pi pi-users', command: () => navigate('/login-register') }
        // isUserLoggedIn && isAdmin && { label: 'מנהל', icon: '', command: () => navigate('/maneger-page') },
        // isUserLoggedIn && { label: 'דף הבית', icon: '', command: () => navigate('/home-page') }
    ].filter(Boolean);

    return (
        <div>
            <div style={{ display: "grid", gridTemplateColumns: 'repeat(3, 1fr)', justifyContent: "space-evenly", paddingBottom: "1rem", alignItems: "flex-end", flexWrap: "wrap", flexDirection: "row-reverse" }}>
                <div style={{ display: 'flex', justifyContent: 'flex-end', padding: '1rem' }}></div>

                {/* <div style={{ flex: 1, textAlign: 'center' }} >
                    <img src="image/logo-main.png" alt="logo" style={{ width: "25%" }} />
                </div> */}

                <div style={{ display: 'flex', justifyContent: 'flex-end', padding: '1rem', gap: "10px" }}>
                    {/* {!isAdmin && isUserLoggedIn && <button
                        onClick={onCartClick}
                        className="p-button p-button-rounded p-button-outlined"
                        style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '1rem', flexDirection: 'row-reverse' }}
                    >
                        <i className="pi pi-shopping-cart"></i>
                    </button>} */}
                    {/* <button
                        onClick={onLoginClick}
                        className="p-button p-button-rounded p-button-outlined"
                        style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '1rem', flexDirection: 'row-reverse' }}
                    >
                        <i className="pi pi-user"></i>
                    </button> */}
                    {isUserLoggedIn && <button
                        onClick={handleLogout}
                        className="p-button p-button-rounded p-button-outlined"
                        style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '1rem', flexDirection: 'row-reverse' }}
                    >
                        <i className="pi pi-sign-out"></i>
                    </button>}
                </div>
            </div>

            <div style={{ display: 'flex', justifyContent: 'center', paddingBottom: '1rem' }}>
                <TabMenu model={items} />
            </div>
        </div>
    );
}
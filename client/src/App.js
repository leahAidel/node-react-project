import './App.css';
import "primereact/resources/themes/lara-light-cyan/theme.css";
import { Route, Routes, BrowserRouter } from "react-router-dom"
import Layout from './components/Layout';
import LoginRegister from './components/loginRegister';
import 'primeicons/primeicons.css';
import SortingDemo from './components/manegerPage';
import ProductsList from './features/products/productsList';
import Login from './features/auth/login';
import Register from './features/auth/register';
import ManegerPage from './components/manegerPage';
import HomePage from './components/HomePage';
import StartGame from './features/game/startGame';


function App() {
  return (
    <div className="App">
      <BrowserRouter>
        <Routes>
          <Route path='/' element={<Layout />}>
            <Route path='/login' element={<Login />}></Route>
            <Route path='/register' element={<Register />}></Route>
            <Route path='/all-products' element={<ProductsList />}></Route>
            <Route path='/maneger-page' element={<ManegerPage />}></Route>
            <Route path='/login-register' element={<LoginRegister />}></Route>
            {/* <Route path='/game' element={<Game/>}></Route> */}
            <Route path='/start' element={<StartGame/>}></Route>
            {/* <Route path='home-page' element={<HomePage/>}></Route> */}
          </Route>
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;
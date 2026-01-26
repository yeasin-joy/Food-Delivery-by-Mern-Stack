import { Routes, Route, Navigate } from 'react-router-dom';
import './App.css';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Login from './pages/Login';
import SignUp from './pages/SignUp';
import Profile from './pages/Profile';
import ChangePassword from './pages/ChangePassword';
import AdminDashboard from './pages/AdminDashboard';
import AdminLogin from './pages/AdminLogin';
import Cart from './pages/Cart';
import Checkout from './pages/Checkout';
import Orders from './pages/Orders';
import AdminOrders from './pages/AdminOrders';

function App() {
  const isUserSignedIn = !!localStorage.getItem('token');
  const isAdmin = localStorage.getItem('role') === 'admin';

  return (
    <div className="App">
      <Navbar />

      <Routes>
        {/* PUBLIC ROUTES */}
        <Route path='/' element={<Home />} />
        <Route path='/login' element={<Login />} />
        <Route path='/signup' element={<SignUp />} />
        <Route path='/admin-login' element={<AdminLogin />} />
        <Route path="/cart" element={isUserSignedIn ? <Cart /> : <Navigate to="/login" />}/>
        <Route path="/checkout" element={isUserSignedIn ? <Checkout /> : <Navigate to="/login" />}/>
        <Route path="/orders" element={isUserSignedIn ? <Orders /> : <Navigate to="/login" />}/>
        <Route path="/admin/orders" element={isAdmin ? <AdminOrders /> : <Navigate to="/admin-login" />}/>



        {/* USER PROTECTED ROUTES */}
        <Route
          path='/profile'
          element={isUserSignedIn ? <Profile /> : <Navigate to='/login' />}
        />

        <Route
          path='/change-password'
          element={isUserSignedIn ? <ChangePassword /> : <Navigate to='/login' />}
        />

        {/* ADMIN PROTECTED ROUTE */}
        <Route
          path='/admin'
          element={isAdmin ? <AdminDashboard /> : <Navigate to='/admin-login' />}
        />
      </Routes>
    </div>
  );
}

export default App;

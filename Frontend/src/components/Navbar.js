import React from 'react';
import { Link } from 'react-router-dom';

function Navbar() {
    const isLoggedIn = !!localStorage.getItem('token');
    const isAdmin = localStorage.getItem('role') === 'admin';

    const handleSignOut = () => {
        localStorage.clear();
        window.location.href = '/login';
    };

    return (
        <nav className="flex justify-around p-3 border-b border-zinc-800 items-center bg-[#1a1a1a]/90 text-zinc-300">
            <Link to="/"><h1 className="text-3xl">TastyTracks</h1></Link>

            <ul className="flex gap-6 items-center">
                {isLoggedIn ? (
                    <>
                        <Link to="/profile"><li>Profile</li></Link>
                        <Link to="/cart"><li>Cart</li></Link>
                        <Link to="/orders"><li>Orders</li></Link>

                        {/* ADMIN ONLY */}
                        {isAdmin && <Link to="/admin/orders"><li>Admin Orders</li></Link>}
                        {isAdmin && <Link to="/admin"><li>Admin</li></Link>}

                        <li>
                            <button onClick={handleSignOut}>Logout</button>
                        </li>
                    </>
                ) : (
                    <>
                        <Link to="/login"><li>Login</li></Link>
                        <Link to="/signup"><li>Signup</li></Link>
                    </>
                )}
            </ul>
        </nav>
    );
}

export default Navbar;

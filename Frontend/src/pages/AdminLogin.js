import React, { useState } from 'react';
import axios from 'axios';

function AdminLogin() {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');

    const handleLogin = async (e) => {
        e.preventDefault();

        try {
            const res = await axios.post('http://localhost:3001/admin/login', {
                username,
                password
            });

            // SAVE ADMIN SESSION
            localStorage.setItem('token', res.data.token);
            localStorage.setItem('role', 'admin');

            // FORCE FULL RELOAD SO NAVBAR UPDATES
            window.location.href = '/admin';

        } catch (error) {
            console.error(error);
            alert('Admin login failed');
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-900 text-white">
            <div className="bg-gray-800 p-8 rounded-lg w-96 shadow-lg">
                
                {/* HEADING */}
                <h2 className="text-2xl mb-4 text-center font-bold text-teal-400">
                    Admin Login
                </h2>

                {/* DEMO CREDENTIALS */}
                <div className="mb-4 p-3 rounded bg-gray-700 text-sm text-center">
                    <p className="text-teal-300 font-semibold mb-1">
                        Demo Admin Credentials
                    </p>
                    <p>
                        Username: <span className="text-white font-mono">admin</span>
                    </p>
                    <p>
                        Password: <span className="text-white font-mono">admin123</span>
                    </p>
                </div>

                {/* LOGIN FORM */}
                <form onSubmit={handleLogin}>
                    <input
                        type="text"
                        className="w-full p-2 mb-4 bg-gray-700 rounded focus:outline-none focus:ring-2 focus:ring-teal-500"
                        placeholder="Admin Username"
                        value={username}
                        onChange={(e) => setUsername(e.target.value)}
                        required
                    />

                    <input
                        type="password"
                        className="w-full p-2 mb-4 bg-gray-700 rounded focus:outline-none focus:ring-2 focus:ring-teal-500"
                        placeholder="Password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                    />

                    <button
                        type="submit"
                        className="w-full bg-teal-600 p-2 rounded font-semibold hover:bg-teal-700 transition"
                    >
                        Login
                    </button>
                </form>
            </div>
        </div>
    );
}

export default AdminLogin;

import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate, Link } from 'react-router-dom';

function Login() {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();

    const handleLogin = async (e) => {
        e.preventDefault();
        try {
            setLoading(true);

            const response = await axios.post(
                'http://localhost:3001/login',
                { username, password }
            );

            localStorage.setItem('token', response.data.token);

            alert('Login successful 🎉');
            navigate('/');
            window.location.reload();

        } catch (error) {
            console.error('Login Error', error);
            alert('Invalid username or password');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-900 via-gray-800 to-black text-white px-4">

            <div className="w-full max-w-md bg-gray-800/90 backdrop-blur-md p-8 rounded-2xl shadow-2xl border border-gray-700">

                {/* HEADER */}
                <h2 className="text-3xl font-bold text-center text-teal-400 mb-2">
                    Welcome Back
                </h2>
                <p className="text-center text-gray-400 mb-6 text-sm">
                    Login to continue ordering delicious food 🍔
                </p>

                {/* FORM */}
                <form onSubmit={handleLogin} className="space-y-5">

                    <input
                        type="text"
                        placeholder="Username"
                        className="input-field"
                        value={username}
                        onChange={(e) => setUsername(e.target.value)}
                        required
                    />

                    <input
                        type="password"
                        placeholder="Password"
                        className="input-field"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                    />

                    <button
                        type="submit"
                        disabled={loading}
                        className="w-full bg-teal-600 hover:bg-teal-700 p-3 rounded-xl font-semibold transition shadow-lg disabled:opacity-50"
                    >
                        {loading ? 'Logging in...' : 'Login'}
                    </button>
                </form>

                {/* FOOTER */}
                <p className="text-center text-sm text-gray-400 mt-6">
                    Don’t have an account?{' '}
                    <Link
                        to="/signup"
                        className="text-teal-400 hover:underline"
                    >
                        Sign Up
                    </Link>
                </p>
            </div>

            {/* Shared input styling */}
            <style>{`
                .input-field {
                    width: 100%;
                    padding: 0.75rem;
                    background-color: #374151;
                    border-radius: 0.75rem;
                    outline: none;
                    color: white;
                    border: 1px solid #4b5563;
                }
                .input-field:focus {
                    border-color: #14b8a6;
                    box-shadow: 0 0 0 1px #14b8a6;
                }
            `}</style>
        </div>
    );
}

export default Login;

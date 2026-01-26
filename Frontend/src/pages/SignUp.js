import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

function SignUp() {
    const [email, setEmail] = useState('');
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [phoneNumber, setPhoneNumber] = useState('');
    const [houseNo, setHouseNo] = useState('');
    const [area, setArea] = useState('');
    const [city, setCity] = useState('');
    const [fullName, setFullName] = useState('');

    const navigate = useNavigate();

    const handleSubmit = (e) => {
        e.preventDefault();

        const userData = {
            email,
            username,
            password,
            phoneNumber,
            fullName,
            address: { houseNo, area, city }
        };

        axios.post('http://localhost:3001/register', userData)
            .then(() => {
                alert('Registration Successful 🎉');
                navigate('/login');
            })
            .catch(err => {
                console.error(err);
                alert('Registration failed');
            });
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-900 via-gray-800 to-black text-white px-4">
            
            <div className="w-full max-w-lg bg-gray-800/90 backdrop-blur-md p-8 rounded-2xl shadow-2xl border border-gray-700">
                
                {/* HEADER */}
                <h2 className="text-3xl font-bold text-center text-teal-400 mb-2">
                    Create Account
                </h2>
                <p className="text-center text-gray-400 mb-6 text-sm">
                    Join TastyTracks and start ordering delicious food 🍽️
                </p>

                <form onSubmit={handleSubmit} className="space-y-5">

                    {/* PERSONAL INFO */}
                    <div className="bg-gray-900 p-4 rounded-xl border border-gray-700">
                        <h3 className="text-sm font-semibold text-teal-300 mb-3">
                            Personal Information
                        </h3>

                        <input
                            className="input-field"
                            type="text"
                            placeholder="Full Name"
                            value={fullName}
                            onChange={(e) => setFullName(e.target.value)}
                            required
                        />

                        <input
                            className="input-field mt-3"
                            type="email"
                            placeholder="Email Address"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                        />

                        <input
                            className="input-field mt-3"
                            type="text"
                            placeholder="Username"
                            value={username}
                            onChange={(e) => setUsername(e.target.value)}
                            required
                        />

                        <input
                            className="input-field mt-3"
                            type="password"
                            placeholder="Password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            required
                        />

                        <input
                            className="input-field mt-3"
                            type="text"
                            placeholder="Phone Number"
                            value={phoneNumber}
                            onChange={(e) => setPhoneNumber(e.target.value)}
                            required
                        />
                    </div>

                    {/* ADDRESS INFO */}
                    <div className="bg-gray-900 p-4 rounded-xl border border-gray-700">
                        <h3 className="text-sm font-semibold text-teal-300 mb-3">
                            Delivery Address
                        </h3>

                        <input
                            className="input-field"
                            type="text"
                            placeholder="House No"
                            value={houseNo}
                            onChange={(e) => setHouseNo(e.target.value)}
                            required
                        />

                        <input
                            className="input-field mt-3"
                            type="text"
                            placeholder="Area"
                            value={area}
                            onChange={(e) => setArea(e.target.value)}
                            required
                        />

                        <input
                            className="input-field mt-3"
                            type="text"
                            placeholder="City"
                            value={city}
                            onChange={(e) => setCity(e.target.value)}
                            required
                        />
                    </div>

                    {/* SUBMIT */}
                    <button
                        type="submit"
                        className="w-full bg-teal-600 hover:bg-teal-700 p-3 rounded-xl font-semibold transition shadow-lg"
                    >
                        Create Account
                    </button>

                    <p className="text-center text-sm text-gray-400">
                        Already have an account?{' '}
                        <span
                            onClick={() => navigate('/login')}
                            className="text-teal-400 cursor-pointer hover:underline"
                        >
                            Login
                        </span>
                    </p>
                </form>
            </div>

            {/* Tailwind helper */}
            <style>{`
                .input-field {
                    width: 100%;
                    padding: 0.6rem;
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

export default SignUp;

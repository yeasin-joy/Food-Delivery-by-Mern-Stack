import React, { useState } from 'react';
import axios from 'axios';

function ChangePassword() {
    const [formData, setFormData] = useState({
        email: '',
        currentPassword: '',
        newPassword: ''
    });

    const [error, setError] = useState('');
    const [successMessage, setSuccessMessage] = useState('');

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            const res = await axios.post(
                'http://localhost:3001/change-password',
                formData
            );

            setSuccessMessage(res.data.message);
            setError('');

            setFormData({
                email: '',
                currentPassword: '',
                newPassword: ''
            });
        } catch (err) {
            console.error(err);
            setError('Current password is incorrect or something went wrong');
            setSuccessMessage('');
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-900 text-white">
            <div className="bg-gray-800 p-8 rounded-lg w-96 shadow-lg">

                {/* HEADING */}
                <h2 className="text-2xl mb-6 text-center font-bold text-teal-400">
                    Change Password
                </h2>

                {/* ERROR / SUCCESS */}
                {error && (
                    <p className="mb-4 text-sm text-red-400 text-center">
                        {error}
                    </p>
                )}
                {successMessage && (
                    <p className="mb-4 text-sm text-green-400 text-center">
                        {successMessage}
                    </p>
                )}

                {/* FORM */}
                <form onSubmit={handleSubmit}>
                    <input
                        type="email"
                        name="email"
                        placeholder="Email"
                        value={formData.email}
                        onChange={handleChange}
                        className="w-full p-2 mb-4 bg-gray-700 rounded focus:outline-none focus:ring-2 focus:ring-teal-500"
                        required
                    />

                    <input
                        type="password"
                        name="currentPassword"
                        placeholder="Current Password"
                        value={formData.currentPassword}
                        onChange={handleChange}
                        className="w-full p-2 mb-4 bg-gray-700 rounded focus:outline-none focus:ring-2 focus:ring-teal-500"
                        required
                    />

                    <input
                        type="password"
                        name="newPassword"
                        placeholder="New Password"
                        value={formData.newPassword}
                        onChange={handleChange}
                        className="w-full p-2 mb-6 bg-gray-700 rounded focus:outline-none focus:ring-2 focus:ring-teal-500"
                        required
                    />

                    <button
                        type="submit"
                        className="w-full bg-teal-600 p-2 rounded font-semibold hover:bg-teal-700 transition"
                    >
                        Update Password
                    </button>
                </form>
            </div>
        </div>
    );
}

export default ChangePassword;

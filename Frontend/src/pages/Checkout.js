import React, { useState } from 'react';
import axios from 'axios';

function Checkout() {
    const token = localStorage.getItem('token');

    // ✅ SAFE CART LOAD (WORKS FOR BUY NOW + CART)
    const cartItems = (() => {
        const cart = localStorage.getItem('checkoutCart');
        return cart ? JSON.parse(cart) : [];
    })();

    const [description, setDescription] = useState('');
    const [address, setAddress] = useState('');
    const [paymentMethod, setPaymentMethod] = useState('Cash on Delivery');
    const [loading, setLoading] = useState(false);

    // ✅ SAFE TOTAL
    const total = cartItems.reduce(
        (sum, item) => sum + item.price * item.quantity,
        0
    );

    const placeOrder = async () => {
        // 🔴 BLOCK EMPTY ORDER
        if (cartItems.length === 0) {
            alert('No items to order');
            return;
        }

        if (!address.trim()) {
            alert('Please enter delivery address');
            return;
        }

        try {
            setLoading(true);

            // 1️⃣ CREATE ORDER
            await axios.post(
                'http://localhost:3001/orders',
                {
                    items: cartItems,
                    address,
                    description,
                    paymentMethod
                },
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            // 2️⃣ CLEAR BACKEND CART
            await axios.delete(
                'http://localhost:3001/cart/clear',
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            // 3️⃣ CLEAR FRONTEND STORAGE
            localStorage.removeItem('checkoutCart');
            localStorage.removeItem('buyNowItem');

            alert('Order placed successfully 🎉');

            // 4️⃣ REDIRECT
            window.location.href = '/orders';

        } catch (error) {
            console.error('Checkout error:', error);
            alert('Failed to place order');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-gray-900 text-white flex justify-center items-center">
            <div className="bg-gray-800 p-6 rounded-lg w-96 shadow-lg">
                <h2 className="text-2xl text-teal-400 font-bold mb-4 text-center">
                    Checkout
                </h2>

                {/* ITEMS PREVIEW */}
                <div className="mb-4 text-sm">
                    {cartItems.map(item => (
                        <div key={item.foodId} className="flex justify-between">
                            <span>{item.name} × {item.quantity}</span>
                            <span>৳ {item.price * item.quantity}</span>
                        </div>
                    ))}
                </div>

                <textarea
                    placeholder="Order description (optional)"
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    className="w-full p-2 mb-3 bg-gray-700 rounded"
                />

                <textarea
                    placeholder="Delivery Address"
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    className="w-full p-2 mb-3 bg-gray-700 rounded"
                />

                <select
                    value={paymentMethod}
                    onChange={(e) => setPaymentMethod(e.target.value)}
                    className="w-full p-2 mb-4 bg-gray-700 rounded"
                >
                    <option>Cash on Delivery</option>
                    <option>Online Payment</option>
                </select>

                <p className="mb-4 font-bold text-center">
                    Total: ৳ {total.toFixed(2)}
                </p>

                <button
                    onClick={placeOrder}
                    disabled={loading}
                    className="w-full bg-teal-600 p-2 rounded font-semibold hover:bg-teal-700 transition disabled:opacity-50"
                >
                    {loading ? 'Placing Order...' : 'Confirm & Buy'}
                </button>
            </div>
        </div>
    );
}

export default Checkout;

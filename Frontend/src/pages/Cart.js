import React, { useEffect, useState } from 'react';
import axios from 'axios';

function Cart() {
    const [cart, setCart] = useState({ items: [] });
    const token = localStorage.getItem('token');

    useEffect(() => {
        fetchCart();
    }, []);

    const fetchCart = async () => {
        try {
            const res = await axios.get('http://localhost:3001/cart', {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            });
            setCart(res.data);
        } catch (err) {
            console.error('Fetch cart error:', err);
        }
    };

    /* ============ REMOVE ITEM ============ */
    const removeItem = async (foodId) => {
        try {
            await axios.delete(
                `http://localhost:3001/cart/remove/${foodId}`,
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            fetchCart(); // refresh cart
        } catch (err) {
            console.error('Remove item error:', err);
            alert('Failed to remove item');
        }
    };

    const goToCheckout = () => {
        localStorage.setItem('checkoutCart', JSON.stringify(cart.items));
        window.location.href = '/checkout';
    };

    const total = cart.items.reduce(
        (sum, item) => sum + item.price * item.quantity,
        0
    );

    return (
        <div className="min-h-screen bg-gray-900 text-white p-6">
            <div className="max-w-4xl mx-auto">
                <h1 className="text-3xl mb-6 text-teal-400 font-bold">
                    Your Cart
                </h1>

                {cart.items.length === 0 ? (
                    <p>Your cart is empty</p>
                ) : (
                    <>
                        {cart.items.map(item => (
                            <div
                                key={item.foodId}
                                className="flex justify-between items-center bg-gray-800 p-4 rounded mb-3"
                            >
                                <div>
                                    <p className="font-semibold">{item.name}</p>
                                    <p className="text-sm">
                                        ৳ {item.price} × {item.quantity}
                                    </p>
                                </div>

                                <div className="flex items-center gap-4">
                                    <p className="font-bold">
                                        ৳ {item.price * item.quantity}
                                    </p>

                                    <button
                                        onClick={() => removeItem(item.foodId)}
                                        className="bg-red-600 hover:bg-red-700 px-3 py-1 rounded text-sm"
                                    >
                                        Remove
                                    </button>
                                </div>
                            </div>
                        ))}

                        <div className="mt-4 text-right font-bold">
                            Total: ৳ {total}
                        </div>

                        <button
                            onClick={goToCheckout}
                            className="mt-6 w-full bg-teal-600 p-2 rounded font-semibold hover:bg-teal-700 transition"
                        >
                            Buy Now
                        </button>
                    </>
                )}
            </div>
        </div>
    );
}

export default Cart;

import React, { useEffect, useState, useCallback } from 'react';
import axios from 'axios';

function Orders() {
    const [orders, setOrders] = useState([]);
    const token = localStorage.getItem('token');

    const fetchOrders = useCallback(async () => {
        const res = await axios.get(
            'http://localhost:3001/orders',
            {
                headers: { Authorization: `Bearer ${token}` }
            }
        );
        setOrders(res.data);
    }, [token]);

    useEffect(() => {
        fetchOrders();
    }, [fetchOrders]);

    return (
        <div className="min-h-screen bg-gray-900 text-white p-6">
            <h1 className="text-3xl font-bold text-teal-400 mb-6">
                My Orders
            </h1>

            {orders.length === 0 && <p>No orders yet</p>}

            {orders.map(order => {
                const total = order.items.reduce(
                    (sum, item) => sum + item.price * item.quantity,
                    0
                );

                return (
                    <div
                        key={order._id}
                        className="bg-gray-800 p-4 rounded mb-4"
                    >
                        <p className="font-bold text-teal-400">
                            Status: {order.status}
                        </p>

                        <p className="text-sm text-gray-400">
                            Address: {order.address}
                        </p>

                        <div className="mt-2">
                            {order.items.map(item => (
                                <div
                                    key={item.foodId}
                                    className="flex justify-between text-sm"
                                >
                                    <span>
                                        {item.name} × {item.quantity}
                                    </span>
                                    <span>
                                        ৳ {item.price * item.quantity}
                                    </span>
                                </div>
                            ))}
                        </div>

                        {/* ✅ TOTAL */}
                        <p className="mt-3 font-bold text-right text-teal-300">
                            Total: ৳ {total.toFixed(2)}
                        </p>
                    </div>
                );
            })}
        </div>
    );
}

export default Orders;

import React, { useEffect, useState, useCallback } from 'react';
import axios from 'axios';

function AdminOrders() {
    const [orders, setOrders] = useState([]);
    const token = localStorage.getItem('token');

    const fetchOrders = useCallback(async () => {
        const res = await axios.get(
            'http://localhost:3001/admin/orders',
            {
                headers: { Authorization: `Bearer ${token}` }
            }
        );
        setOrders(res.data);
    }, [token]);

    useEffect(() => {
        fetchOrders();
    }, [fetchOrders]);

    const updateStatus = async (orderId, status) => {
        await axios.put(
            `http://localhost:3001/admin/orders/${orderId}/status`,
            { status },
            { headers: { Authorization: `Bearer ${token}` } }
        );
        fetchOrders();
    };

    return (
        <div className="min-h-screen bg-gray-900 text-white p-6">
            <h1 className="text-3xl font-bold text-teal-400 mb-6">
                Admin Orders
            </h1>

            {orders.map(order => (
                <div
                    key={order._id}
                    className="bg-gray-800 p-4 rounded mb-4"
                >
                    <p className="font-bold">
                        Status:
                        <span className="text-yellow-400 ml-2">
                            {order.status}
                        </span>
                    </p>

                    <p className="text-sm text-gray-400">
                        Address: {order.address}
                    </p>

                    <div className="mt-2">
                        {order.items.map(item => (
                            <p key={item.foodId}>
                                {item.name} × {item.quantity}
                            </p>
                        ))}
                    </div>

                    <div className="mt-3 flex gap-2">
                        <button
                            onClick={() => updateStatus(order._id, 'Delivered')}
                            className="bg-blue-600 px-3 py-1 rounded"
                        >
                            Mark Delivered
                        </button>

                        <button
                            onClick={() => updateStatus(order._id, 'Completed')}
                            className="bg-green-600 px-3 py-1 rounded"
                        >
                            Mark Completed
                        </button>
                    </div>
                </div>
            ))}
        </div>
    );
}

export default AdminOrders;

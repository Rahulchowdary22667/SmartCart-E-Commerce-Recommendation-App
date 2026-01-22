import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import { removeFromCart } from '../features/cartSlice';
import { Trash2 } from 'lucide-react';

const CartScreen = () => {
    const dispatch = useDispatch();
    const { cartItems } = useSelector((state) => state.cart);

    const removeFromCartHandler = (id) => {
        dispatch(removeFromCart(id));
    };

    const checkoutHandler = () => {
        alert('Proceeding to checkout...');
    };

    return (
        <div className="max-w-7xl mx-auto p-6">
            <h1 className="text-3xl font-bold mb-8">Shopping Cart</h1>
            {cartItems.length === 0 ? (
                <div className="bg-blue-50 border-l-4 border-blue-500 p-4 text-blue-700" role="alert">
                    <p className="font-bold">Your cart is empty</p>
                    <p> <Link to="/" className="underline">Go Back</Link></p>
                </div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    <div className="md:col-span-2 space-y-4">
                        {cartItems.map((item) => (
                            <div key={item.product} className="flex items-center justify-between bg-white p-4 rounded-lg shadow-sm border border-gray-200">
                                <div className="flex items-center space-x-4">
                                    <img src={item.image} alt={item.name} className="w-20 h-20 object-cover rounded-md" />
                                    <Link to={`/product/${item.product}`} className="text-lg font-medium text-blue-600 hover:underline">
                                        {item.name}
                                    </Link>
                                </div>
                                <div className="flex items-center space-x-6">
                                    <span className="font-bold text-gray-900">${item.price}</span>
                                    {/* Qty selector could go here */}
                                    <button
                                        type="button"
                                        onClick={() => removeFromCartHandler(item.product)}
                                        className="text-red-500 hover:text-red-700 p-2 rounded-full hover:bg-red-50 transition-colors"
                                    >
                                        <Trash2 className="w-5 h-5" />
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className="md:col-span-1">
                        <div className="bg-white p-6 rounded-lg shadow-md border border-gray-200 sticky top-4">
                            <h2 className="text-xl font-bold mb-4 border-b pb-2">Order Summary</h2>
                            <div className="flex justify-between items-center mb-2">
                                <span className="text-gray-600">Items:</span>
                                <span className="font-medium">{cartItems.reduce((acc, item) => acc + item.qty, 0)}</span>
                            </div>
                            <div className="flex justify-between items-center mb-6">
                                <span className="text-gray-800 font-bold text-lg">Total:</span>
                                <span className="text-gray-900 font-bold text-xl">
                                    ${cartItems.reduce((acc, item) => acc + item.qty * item.price, 0).toFixed(2)}
                                </span>
                            </div>
                            <button
                                type="button"
                                onClick={checkoutHandler}
                                disabled={cartItems.length === 0}
                                className="w-full bg-gray-800 text-white py-3 rounded-md font-bold hover:bg-gray-900 transition-colors disabled:bg-gray-400"
                            >
                                Proceed To Checkout
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default CartScreen;

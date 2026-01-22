import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link, useNavigate } from 'react-router-dom';
import { ShoppingCart, User, LogOut } from 'lucide-react';
import { logout } from '../features/userSlice';

const Navbar = () => {
    const dispatch = useDispatch();
    const navigate = useNavigate();

    const { userInfo } = useSelector((state) => state.userLogin);
    const { cartItems } = useSelector((state) => state.cart);

    const logoutHandler = () => {
        dispatch(logout());
        navigate('/');
    };

    return (
        <nav className="bg-gray-800 text-white shadow-lg sticky top-0 z-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-16">
                    <div className="flex items-center">
                        <Link to="/" className="text-2xl font-bold text-blue-400 hover:text-blue-300 transition duration-300">
                            SmartCart
                        </Link>
                    </div>
                    <div className="hidden md:block">
                        <div className="ml-10 flex items-baseline space-x-6">
                            <Link to="/cart" className="relative p-2 hover:bg-gray-700 rounded-md flex items-center transition duration-300 group">
                                <ShoppingCart className="h-6 w-6 group-hover:text-blue-400" />
                                {cartItems.length > 0 && (
                                    <span className="absolute -top-1 -right-1 inline-flex items-center justify-center px-2 py-1 text-xs font-bold leading-none text-white transform bg-red-600 rounded-full">
                                        {cartItems.reduce((acc, item) => acc + item.qty, 0)}
                                    </span>
                                )}
                                <span className="ml-2 group-hover:text-blue-400">Cart</span>
                            </Link>

                            {userInfo ? (
                                <div className="flex items-center space-x-4">
                                    <span className="font-medium text-gray-300">Hello, {userInfo.name}</span>
                                    <button
                                        onClick={logoutHandler}
                                        className="p-2 hover:bg-gray-700 rounded-md flex items-center text-gray-300 hover:text-white transition duration-300"
                                        title="Logout"
                                    >
                                        <LogOut className="h-5 w-5" />
                                    </button>
                                </div>
                            ) : (
                                <Link to="/login" className="p-2 hover:bg-gray-700 rounded-md flex items-center text-gray-300 hover:text-white transition duration-300">
                                    <User className="h-5 w-5 mr-1" /> Sign In
                                </Link>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;

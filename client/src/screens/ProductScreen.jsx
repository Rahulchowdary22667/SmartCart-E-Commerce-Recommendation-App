import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useParams, Link } from 'react-router-dom';
import { listProductDetails } from '../features/productSlice';
import { addToCart } from '../features/cartSlice';

const ProductScreen = () => {
    const { id } = useParams();
    const dispatch = useDispatch();

    const { product, loading, error } = useSelector((state) => state.productList);

    useEffect(() => {
        dispatch(listProductDetails(id));
    }, [dispatch, id]);

    const addToCartHandler = () => {
        dispatch(addToCart({ ...product, product: product._id, qty: 1 }));
        alert('Item added to cart!');
    };

    if (loading) return <div className="p-8">Loading...</div>;
    if (error) return <div className="p-8 text-red-500">Error: {error}</div>;
    if (!product) return null;

    return (
        <div className="max-w-7xl mx-auto p-6 bg-white shadow-lg rounded-lg mt-10">
            <Link to="/" className="btn btn-light my-3 text-blue-500 hover:text-blue-700">
                Go Back
            </Link>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-6">
                <div className="flex justify-center">
                    <img
                        src={product.image}
                        alt={product.name}
                        className="w-full h-auto max-h-96 object-contain rounded-md"
                    />
                </div>
                <div className="flex flex-col justify-between">
                    <div>
                        <h2 className="text-3xl font-semibold text-gray-800">{product.name}</h2>
                        <div className="flex items-center mt-2 mb-4">
                            <span className="text-yellow-500 font-bold text-lg">{product.rating} ★</span>
                            <span className="text-gray-500 ml-2 text-sm">{product.numReviews} reviews</span>
                        </div>
                        <p className="text-2xl font-bold text-gray-900 border-b pb-4 mb-4">
                            ${product.price}
                        </p>
                        <p className="text-gray-700 leading-relaxed mb-6">
                            {product.description}
                        </p>
                    </div>

                    <div className="border-t pt-6">
                        <div className="flex justify-between items-center mb-4">
                            <span className="font-semibold text-gray-700">Status:</span>
                            <span className={product.countInStock > 0 ? "text-green-600 font-bold" : "text-red-600 font-bold"}>
                                {product.countInStock > 0 ? 'In Stock' : 'Out of Stock'}
                            </span>
                        </div>

                        <button
                            onClick={addToCartHandler}
                            disabled={product.countInStock === 0}
                            className={`w-full py-3 px-4 rounded-md font-bold text-white transition-colors duration-200
                                ${product.countInStock > 0
                                    ? 'bg-blue-600 hover:bg-blue-700 shadow-md'
                                    : 'bg-gray-400 cursor-not-allowed'}`}
                        >
                            {product.countInStock > 0 ? 'Add to Cart' : 'Out of Stock'}
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ProductScreen;

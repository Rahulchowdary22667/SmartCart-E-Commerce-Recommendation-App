import { useDispatch, useSelector } from 'react-redux';
import { listProducts } from '../features/productSlice';
import { Link } from 'react-router-dom';
import { useEffect } from 'react';

const HomeScreen = () => {
    const dispatch = useDispatch();
    const productList = useSelector((state) => state.productList);
    const { products, loading, error } = productList;

    useEffect(() => {
        dispatch(listProducts());
    }, [dispatch]);

    if (loading) return <div className="p-8">Loading...</div>;
    if (error) return <div className="p-8 text-red-500">Error: {error}</div>;

    return (
        <div>
            <h1 className="text-3xl font-semibold mb-6">Latest Products</h1>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                {products.map((product) => (
                    <div key={product._id} className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-300">
                        <Link to={`/product/${product._id}`}>
                            <img
                                src={product.image}
                                alt={product.name}
                                className="w-full h-48 object-cover"
                            />
                        </Link>
                        <div className="p-4">
                            <Link to={`/product/${product._id}`}>
                                <h3 className="text-lg font-medium text-gray-900 truncate hover:text-blue-600">
                                    {product.name}
                                </h3>
                            </Link>
                            <div className="flex items-center mt-2 mb-4">
                                {/* Rating placeholder */}
                                <span className="text-yellow-500 font-bold">{product.rating} ★</span>
                                <span className="text-gray-600 text-sm ml-2">({product.numReviews} reviews)</span>
                            </div>
                            <div className="flex items-center justify-between">
                                <span className="text-xl font-bold text-gray-900">${product.price}</span>
                                <button className="bg-blue-600 text-white px-3 py-1 rounded-md hover:bg-blue-700 text-sm">
                                    Add to Cart
                                </button>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default HomeScreen;

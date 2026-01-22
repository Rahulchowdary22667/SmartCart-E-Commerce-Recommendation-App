const asyncHandler = require('express-async-handler');
const Product = require('../models/Product');
const Order = require('../models/Order');

// @desc    Get product recommendations
// @route   GET /api/recommendations
// @access  Private
const getRecommendations = asyncHandler(async (req, res) => {
    // 1. Get user's order history
    const orders = await Order.find({ user: req.user._id }).populate('orderItems.product');

    if (!orders || orders.length === 0) {
        // If no orders, return top rated products
        const products = await Product.find({}).sort({ rating: -1 }).limit(5);
        return res.json(products);
    }

    // 2. Extract categories from purchased items
    const categories = new Set();
    const purchasedProductIds = new Set();

    orders.forEach(order => {
        order.orderItems.forEach(item => {
            if (item.product) {
                categories.add(item.product.category);
                purchasedProductIds.add(item.product._id.toString());
            }
        });
    });

    // 3. Find products in similar categories, excluding already purchased ones
    // We want products that are IN the categories but NOT IN purchasedProductIds
    let recommendations = await Product.find({
        category: { $in: Array.from(categories) },
        _id: { $nin: Array.from(purchasedProductIds) }
    }).limit(10);

    // If not enough recommendations, fill with top rated
    if (recommendations.length < 5) {
        const topRated = await Product.find({
            _id: { $nin: [...purchasedProductIds, ...recommendations.map(p => p._id)] }
        }).sort({ rating: -1 }).limit(5 - recommendations.length);

        recommendations = [...recommendations, ...topRated];
    }

    res.json(recommendations);
});

module.exports = { getRecommendations };

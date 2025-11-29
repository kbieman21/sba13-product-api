const Product = require('../models/Product')

//create
const createProduct = async (req, res) => {
    try {
        const product = await Product.create(req.body);
        res.status(201).json(product);
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
};


// getProductById
const getProductById = async (req, res) => {
    try {
        const product = await Product.findById(req.params.id);

        if (!product) {
            return res.status(404).json({ error: "Product not found" });
        }

        res.json(product);
    } catch (error) {
        res.status(400).json({ error: "Invalid ID format" });
    }
};


//update
const updateProduct = async (req, res) => {
    try {
        const productUpdated = await Product.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true, runValidators: true }
        );

        if (!productUpdated) {
            return res.status(404).json({ error: "Product not found" });
        }

        res.json(productUpdated);
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
};


//delete
const deleteProduct = async (req, res) => {
    try {
        const deletedProduct = await Product.findByIdAndDelete(req.params.id);

        if (!deletedProduct) {
            return res.status(404).json({ error: 'Product not found' });
        }

        res.json({
            message: "Product deleted successfully",
            deletedProduct
        });
    } catch (error) {
        res.status(500).json({ error: 'Failed to delete product' });
    }
}


const getAllProducts = async (req, res) => {
    try {
        // 1. Build dynamic query
        let query = {};

        if (req.query.category) {
            query.category = req.query.category;
        }

        if (req.query.minPrice || req.query.maxPrice) {
            query.price = {};
            if (req.query.minPrice) query.price.$gte = Number(req.query.minPrice);
            if (req.query.maxPrice) query.price.$lte = Number(req.query.maxPrice);
        }

        // 2. Sorting
        let sort = {};
        if (req.query.sortBy === "price_asc") sort.price = 1;
        if (req.query.sortBy === "price_desc") sort.price = -1;

        // 3. Pagination
        const page = Number(req.query.page) || 1;
        const limit = Number(req.query.limit) || 5;
        const skip = (page - 1) * limit;

        // 4. Count total documents that match the filters
        const total = await Product.countDocuments(query);

        // 5. Fetch paginated products
        const products = await Product.find(query)
            .sort( )
            .skip(skip)
            .limit(limit);

        // 6. Return enhanced response
        res.json({
            total,                                  // total matching products
            page,                                   // current page
            limit,                                  // limit per page
            totalPages: Math.ceil(total / limit),   // total number of pages
            products                                // actual results
        });

    } catch (error) {
        console.error(error);
        res.status(500).json({ error: "Failed to fetch products" });
    }
};



module.exports = {createProduct, getProductById, updateProduct, deleteProduct, getAllProducts}
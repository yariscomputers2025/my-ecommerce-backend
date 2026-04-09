import { Request, Response } from 'express';
import Product from '../models/productModel';
import { uploadImages } from '../utils/cloudinary';
import { generateSlug } from '../utils/slugify';

// Create a new product
export const createProduct = async (req: Request, res: Response) => {
    try {
        const { name, brand, price, discountPrice, description, category, stock, specifications } = req.body;
        const images = await uploadImages(req.files); // Assuming req.files is an array of images

        const product = new Product({
            name,
            slug: generateSlug(name),
            brand,
            price,
            discountPrice,
            description,
            category: category || 'smartphone',
            stock,
            images,
            specifications,
            createdBy: req.user.id // Assuming req.user is populated by auth middleware
        });

        await product.save();
        res.status(201).json({ message: 'Product created successfully', product });
    } catch (error) {
        res.status(500).json({ message: 'Error creating product', error: error.message });
    }
};

// Get all products with pagination and filtering
export const getProducts = async (req: Request, res: Response) => {
    try {
        const { page = 1, limit = 10, brand, minPrice, maxPrice, search } = req.query;

        const query: any = {};
        if (brand) query.brand = brand;
        if (search) query.name = { $regex: search, $options: 'i' };
        if (minPrice || maxPrice) {
            query.price = {};
            if (minPrice) query.price.$gte = minPrice;
            if (maxPrice) query.price.$lte = maxPrice;
        }

        const products = await Product.find(query)
            .skip((page - 1) * limit)
            .limit(Number(limit));

        const total = await Product.countDocuments(query);
        res.status(200).json({ products, total, page: Number(page), totalPages: Math.ceil(total / limit) });
    } catch (error) {
        res.status(500).json({ message: 'Error retrieving products', error: error.message });
    }
};

// Get a single product by slug
export const getProductBySlug = async (req: Request, res: Response) => {
    try {
        const product = await Product.findOne({ slug: req.params.slug });
        if (!product) return res.status(404).json({ message: 'Product not found' });
        res.status(200).json(product);
    } catch (error) {
        res.status(500).json({ message: 'Error retrieving product', error: error.message });
    }
};

// Update a product
export const updateProduct = async (req: Request, res: Response) => {
    try {
        const { name, brand, price, discountPrice, description, category, stock, specifications } = req.body;
        const updates: any = { name, brand, price, discountPrice, description, category, stock, specifications };

        if (req.files) {
            const images = await uploadImages(req.files);
            updates.images = images;
        }

        const product = await Product.findByIdAndUpdate(req.params.id, updates, { new: true });
        if (!product) return res.status(404).json({ message: 'Product not found' });
        res.status(200).json({ message: 'Product updated successfully', product });
    } catch (error) {
        res.status(500).json({ message: 'Error updating product', error: error.message });
    }
};

// Delete a product
export const deleteProduct = async (req: Request, res: Response) => {
    try {
        const product = await Product.findByIdAndDelete(req.params.id);
        if (!product) return res.status(404).json({ message: 'Product not found' });
        res.status(200).json({ message: 'Product deleted successfully' });
    } catch (error) {
        res.status(500).json({ message: 'Error deleting product', error: error.message });
    }
};
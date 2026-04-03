

// controllers/productController.js
// models expected: ../models/product.js
import productData from "../models/product.js";
import shopData from "../models/shop.js";

export const addProduct = async (req, res) => {
  try {
    const { name, description, price, category, productId, productShopId } = req.body;
    const image = req.file ? req.file.filename : null;

    const newProduct = await productData.create({
      productName: name,
      description,
      price,
      category,
      productId,
      productShopId,
      image,
    });

    return res.status(201).json({ message: "Product added successfully", product: newProduct });
  } catch (error) {
    console.error("product.addProduct:", error);
    return res.status(500).json({ message: "Failed to add product" });
  }
};

export const getProductsByShop = async (req, res) => {
  console.log('jjj');
  
  try {
    const { shopId } = req.params;
    console.log(shopId);
    
    const products = await productData.find({ productShopId: shopId })
    // if (!products || products.length === 0) return res.status(404).json({ message: "No products found for this shop" });
    // const shop = await shopData.findById(shopId);
    res.status(200).json({ products });
  } catch (error) {
    console.error("product.getProductsByShop:", error);
    res.status(500).json({ message: "Error fetching products by shop", error });
  }
};

export const getAllProducts = async (req, res) => {
  try {
    const products = await productData.find({});
    res.status(200).json(products);
  } catch (error) {
    console.error("product.getAllProducts:", error);
    res.status(500).json({ message: "Server error" });
  }
};

export const getProductById = async (req, res) => {
  try {
    const { id } = req.params;
    const product = await productData.findById(id);
    if (!product) return res.status(404).json({ message: "Product not found" });
    res.status(200).json(product);
  } catch (error) {
    console.error("product.getProductById:", error);
    res.status(500).json({ message: "Server error" });
  }
};

export const updateProduct = async (req, res) => {
  try {
    const id = req.params.id;
    const { productName, description, price, category } = req.body;
    const updatedProduct = await productData.findOneAndUpdate({ _id: id }, { productName, description, price, category }, { new: true });
    if (!updatedProduct) return res.status(404).json({ message: "Product not found" });
    res.json({ message: "Product updated successfully", product: updatedProduct });
  } catch (error) {
    console.error("product.updateProduct:", error);
    res.status(500).json({ message: "Error updating product", error });
  }
};

export const deleteProductByProductId = async (req, res) => {
  try {
    const { id } = req.params; // id refers to productId (not _id) as per original code
    console.log(id);
    
    const deletedProduct = await productData.findByIdAndDelete(  id );
    if (!deletedProduct) return res.status(404).json({ message: "Product not found" });
    res.json({ message: "Product deleted successfully" });
  } catch (error) {
    console.error("product.deleteProductByProductId:", error);
    res.status(500).json({ message: "Error deleting product", error });
  }
};

export const rateProduct = async (req, res) => {
  try {
    const { productId } = req.params;
    const { rating, comment, userId } = req.body;
console.log(productId);

    if (!rating || rating < 1 || rating > 5) {
      return res.status(400).json({ error: "Rating must be between 1 and 5." });
    }

    const product = await productData.findById(productId);
    if (!product) {
      return res.status(404).json({ error: "Product not found." });
    }

    // ❌ prevent multiple reviews by same user (recommended)
    const alreadyReviewed = product.reviews.find(
      (r) => r.userId.toString() === userId
    );

    if (alreadyReviewed) {
      return res.status(400).json({ message: "You already reviewed this product" });
    }

    // ✅ update rating calculation
    const newTotalRatings = product.rating.totalRatings + 1;
    const newAverageRating =
      (product.rating.averageRating * product.rating.totalRatings + rating) /
      newTotalRatings;

    product.rating.averageRating = newAverageRating;
    product.rating.totalRatings = newTotalRatings;

    // ✅ add review
    product.reviews.push({
      userId,
      rating,
      comment,
    });

    await product.save();

    return res.status(200).json({
      message: "Rating & review submitted successfully",
      rating: product.rating,
      review: product.reviews[product.reviews.length - 1],
    });
  } catch (error) {
    console.error("product.rateProduct:", error);
    return res.status(500).json({ error: "Internal server error." });
  }
};

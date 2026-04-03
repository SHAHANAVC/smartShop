// controllers/shopController.js
// models expected: ../models/shop.js, ../models/login.js, ../models/review.js
import shopData from "../models/shop.js";
import loginData from "../models/login.js";
import reviewData from "../models/review.js";
import bcrypt from "bcryptjs";

export const createShop = async (req, res) => {
  try {
    const {
      shopId,
      shopName,
      ownerName,
      shopEmail,
      shopPassword,
      shopState,
      shopCity,
      location
    } = req.body;

    const shopImage = req.file ? req.file.filename : null;

    const existShop = await loginData.findOne({ username: shopEmail });
    if (existShop) return res.status(400).json({ message: "Shop already exists" });

    const hashedPassword = await bcrypt.hash(shopPassword, 10);
    const login = await loginData.create({
      username: shopEmail,
      password: hashedPassword,
      role: "shop",
    });

    const created = await shopData.create({
      commonKey: login._id,
      shopId,
      shopName,
      ownerName,
      shopEmail,
      shopState,
      shopCity,
      location,
      shopImage
    });

    return res.status(201).json({ message: "Shop registered successfully", shopId: created._id });
  } catch (error) {
    console.error("shop.createShop:", error);
    return res.status(500).json({ message: "Failed to register shop" });
  }
};

export const getShopByCommonKey = async (req, res) => {
  try {
    const { id } = req.params; // commonKey
    const shop = await shopData.findOne({ commonKey: id });
    return res.status(200).json(shop);
  } catch (error) {
    console.error("shop.getShopByCommonKey:", error);
    return res.status(500).json({ message: "Server error" });
  }
};

export const getAllShops = async (req, res) => {
  try {
    const shops = await shopData.find({}).populate("commonKey");
    res.status(200).json(shops);
  } catch (error) {
    console.error("shop.getAllShops:", error);
    res.status(500).json({ message: "Error accessing shops", error: error.message });
  }
};

// admin verification toggle (works for both shop and login collection entries)
export const toggleVerification = async (req, res) => {
  try {
    const { id } = req.params; // login _id
    const login = await loginData.findById(id);
    if (!login) return res.status(404).json({ message: "not found." });

    login.verify = !login.verify;
    await login.save();

    res.status(200).json({ message: `verification status updated to ${login.verify}` });
  } catch (error) {
    console.error("shop.toggleVerification:", error);
    res.status(500).json({ message: "An error occurred while updating verification." });
  }
};

// submit shop review (keeps average and totalRatings in shop document updated)
export const submitShopReview = async (req, res) => {
  try {
    const { shopId } = req.params;
    const { user, rating, comment } = req.body;
    if (!user || !rating || !comment) return res.status(400).json({ error: "User, rating, and comment are required." });
    if (rating < 1 || rating > 5) return res.status(400).json({ error: "Rating must be between 1 and 5." });

    const shop = await shopData.findById(shopId);
    if (!shop) return res.status(404).json({ error: "Shop not found." });

    const newReview = await reviewData.create({ user, shop: shopId, rating: Number(rating), comment });

    const reviews = await reviewData.find({ shop: shopId });
    const totalRatings = reviews.length;
    const sumRatings = reviews.reduce((sum, r) => sum + r.rating, 0);
    const averageRating = Number((sumRatings / totalRatings).toFixed(2));

    const updatedShop = await shopData.findByIdAndUpdate(shopId, { averageRating, totalRatings }, { new: true });

    return res.status(201).json({
      message: "Review submitted successfully.",
      review: newReview,
      updatedShopRating: { averageRating: updatedShop.averageRating, totalRatings: updatedShop.totalRatings },
    });
  } catch (error) {
    console.error("shop.submitShopReview:", error);
    return res.status(500).json({ error: "Internal server error." });
  }
};

export const getShopReviews = async (req, res) => {
  try {
    const { shopId } = req.params;
    const reviews = await reviewData.find({ shop: shopId }).populate("user", "userFullname userEmail").sort({ createdAt: -1 });
    res.status(200).json(reviews);
  } catch (error) {
    console.error("shop.getShopReviews:", error);
    res.status(500).json({ error: "Internal server error." });
  }
};
// get only verified shops
export const getVerifiedShops = async (req, res) => {
  console.log("hit");
  
  try {
    const verifiedShops = await shopData
      .find({})
      .populate({
        path: "commonKey",
        match: { verify: true }, // only verified logins
        select: "username verify role",
      });

    // populate with match will keep unverified shops as null → filter them out
    const filteredShops = verifiedShops.filter(
      (shop) => shop.commonKey !== null
    );

    res.status(200).json(filteredShops);
  } catch (error) {
    console.error("shop.getVerifiedShops:", error);
    res.status(500).json({ message: "Error fetching verified shops" });
  }
};

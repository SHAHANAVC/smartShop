import mongoose, { Schema } from "mongoose";

const productSchema = new Schema({
  productName: {
    type: String,
    // required: true,
  },
  productId: {
    type: String,
    // required: true,
  },
  productShopId: {
    type: String,
    required: true,
  },
  description: {
    type: String,
    required: true,
  },
  price: {
    type: Number,
    required: true,
  },
  category: {
    type: String,
    required: true,
    // enum: ["electronics", "clothing", "books", "home"] // Optional: restrict to specific categories
  },
  image: {
    type: String, // Store the image filename or URL
    required: false,
  },
 
 
  rating: {
    averageRating: {
      type: Number,
      default: 0,
    },
    totalRatings: {
      type: Number,
      default: 0,
    },
  },

  // ✅ REVIEWS
  reviews: [
    {
      userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
      },
      rating: {
        type: Number,
        min: 1,
        max: 5,
        required: true,
      },
      comment: {
        type: String,
        trim: true,
      },
      createdAt: {
        type: Date,
        default: Date.now,
      },
    },
  ],
});
const productData = mongoose.model("Product", productSchema);
export default productData

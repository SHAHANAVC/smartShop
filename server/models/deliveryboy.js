import mongoose from "mongoose";

const deliveryBoySchema = new mongoose.Schema(
  {
    // Link to login collection
    commonKey: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "login",
      required: true,
    },

    // Basic details
    name: {
      type: String,
      required: true,
      trim: true,
    },

    phoneNumber: {
      type: String,
      required: true,
      trim: true,
    },

    email: {
      type: String,
      required: true,
      lowercase: true,
      trim: true,
    },

    // Shop reference
    shopId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Shop",
      required: true,
    },

    // Profile image filename
    image: {
      type: String,
      default: null,
    },

    // Status control (optional but useful)
    isActive: {
      type: Boolean,
      default: true,
    },
  },
  {
    timestamps: true, // adds createdAt & updatedAt
  }
);

export default mongoose.model("DeliveryBoy", deliveryBoySchema);

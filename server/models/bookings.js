

// import mongoose from "mongoose";

// const bookingSchema = new mongoose.Schema({
//   productId: { type: mongoose.Schema.Types.ObjectId, ref: "Product" },
//   userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
//   startDate: { type: Date, required: true },
//   endDate: { type: Date, required: true },
 

// });

// // module.exports = mongoose.model("Booking", bookingSchema);
// const Booking= mongoose.model("Booking",bookingSchema);
// export default Booking;


// models/bookings.js
// import mongoose from "mongoose";

// const bookingSchema = new mongoose.Schema(
//   {
//     productId: {
//       type: mongoose.Schema.Types.ObjectId,
//       ref: "Product",
//       required: true,
//     },
//     userId: {
//       type: mongoose.Schema.Types.ObjectId,
//       ref: "User",
//       required: true,
//     },
//     status: {
//       type: String,
//       // enum: ["pending", "approved", "rejected"],
//       default: "pending",
//     },
//   },
//   { timestamps: true }
// );

// export default mongoose.model("Booking", bookingSchema);
import mongoose from "mongoose";

const bookingSchema = new mongoose.Schema(
  {
    productId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Product",
      required: true,
    },

    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    // delivery boy assigned by shop
    deliveryBoyId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "DeliveryBoy",
      default: null,
    },
       otp: {
      type: String,
      default: null,
    },
     // ✅ PAYMENT STATUS
    paymentStatus: {
      type: String,
      enum: ["paid", "unpaid", "refunded"],
      default: "paid", // user ALWAYS pays while booking
    },

    // optional but useful
    paymentMethod: {
      type: String,
      default: "online",
    },

    // booking workflow
    status: {
      type: String,
      
      default: "pending",
    },
  },
  { timestamps: true }
);

export default mongoose.model("Booking", bookingSchema);

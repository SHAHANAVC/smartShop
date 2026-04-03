// // controllers/bookingController.js
// // models expected: ../models/bookings.js, ../models/product.js
// import Booking from "../models/bookings.js";
// import productData from "../models/product.js";
// import mongoose from "mongoose";

// export const getBookedDatesAll = async (req, res) => {
//   try {
//     const bookings = await Booking.find({}, "productId startDate endDate");
//     const bookedDates = {};
//     bookings.forEach((booking) => {
//       if (!bookedDates[booking.productId]) bookedDates[booking.productId] = [];
//       bookedDates[booking.productId].push({ startDate: booking.startDate, endDate: booking.endDate });
//     });

//     res.json(bookedDates);
//   } catch (error) {
//     console.error("booking.getBookedDatesAll:", error);
//     res.status(500).json({ error: "Error fetching booked dates" });
//   }
// };

// export const bookProduct = async (req, res) => {
//   try {
//     let { productId, userId, startDate, endDate } = req.body;
//     if (!productId || !userId || !startDate || !endDate) return res.status(400).json({ message: "Missing required fields" });

//     startDate = new Date(startDate);
//     endDate = new Date(endDate);

//     // normalize UTC day boundaries
//     startDate.setUTCHours(0, 0, 0, 0);
//     endDate.setUTCHours(23, 59, 59, 999);

//     const existingBookings = await Booking.find({
//       productId,
//       $or: [{ startDate: { $lt: endDate }, endDate: { $gt: startDate } }],
//     });

//     if (existingBookings.length > 0) {
//       return res.status(400).json({ message: "Selected dates are unavailable." });
//     }

//     const newBooking = await Booking.create({ productId, userId, startDate, endDate, status: "pending" });
//     return res.status(201).json({ message: "Product successfully booked!", booking: newBooking });
//   } catch (error) {
//     console.error("booking.bookProduct:", error);
//     return res.status(500).json({ message: "Server error" });
//   }
// };

// export const getUserBookings = async (req, res) => {
//   try {
//     const { userId } = req.query;
//     if (!userId) return res.status(400).json({ message: "userId required" });

//     const bookings = await Booking.find({ userId }).populate("productId");
//     res.json(bookings);
//   } catch (error) {
//     console.error("booking.getUserBookings:", error);
//     res.status(500).json({ message: "Error fetching bookings" });
//   }
// };

// export const shopBookings = async (req, res) => {
//   try {
//     const { shopId } = req.params;
//     if (!mongoose.isValidObjectId(shopId)) return res.status(400).json({ error: "Invalid Shop ID" });

//     const shopExists = await productData.findOne({ productShopId: shopId });
//     if (!shopExists) {
//       // still allow empty array but return 404 as original logic wanted shop check
//       // returning 404 to be consistent
//       return res.status(404).json({ error: "Shop not found." });
//     }

//     const bookings = await Booking.find().populate({ path: "productId", select: "productShopId" }).populate("userId");
//     const filteredBookings = bookings.filter(b => b.productId?.productShopId?.toString() === shopId);
//     res.status(200).json(filteredBookings);
//   } catch (error) {
//     console.error("booking.shopBookings:", error);
//     res.status(500).json({ error: "Internal Server Error" });
//   }
// };

// export const cancelBooking = async (req, res) => {
//   try {
//     const { bookingId } = req.params;
//     if (!mongoose.isValidObjectId(bookingId)) return res.status(400).json({ message: "Invalid booking id" });
//     await Booking.findByIdAndDelete(bookingId);
//     res.json({ message: "Booking canceled successfully." });
//   } catch (error) {
//     console.error("booking.cancelBooking:", error);
//     res.status(500).json({ message: "Error canceling booking." });
//   }
// };



// controllers/bookingController.js
import Booking from "../models/bookings.js";
import productData from "../models/product.js";
import mongoose from "mongoose";

/* ----------- BOOK PRODUCT ----------- */
// export const bookProduct = async (req, res) => {
//   try {
//     console.log(req.body);
    
//     const { productId, userId } = req.body;

//     if (!productId || !userId) {
//       return res.status(400).json({ message: "productId and userId are required" });
//     }

//     const booking = await Booking.create({
//       productId,
//       userId,
//       status: "pending",
//     });

//     res.status(201).json({
//       message: "Product booked successfully",
//       booking,
//     });
//   } catch (error) {
//     console.error("bookProduct:", error);
//     res.status(500).json({ message: "Server error" });
//   }
// };
export const bookProduct = async (req, res) => {
  try {
    const { productId, userId } = req.body;

    if (!productId || !userId) {
      return res.status(400).json({
        message: "productId and userId are required",
      });
    }

    const booking = await Booking.create({
      productId,
      userId,
      status: "pending",

      // ✅ payment info (always paid)
      paymentStatus: "paid",
      paymentMethod: "online",
    });

    return res.status(201).json({
      message: "Product booked successfully",
      booking,
    });
  } catch (error) {
    console.error("bookProduct:", error);
    return res.status(500).json({ message: "Server error" });
  }
};

/* ----------- USER BOOKINGS ----------- */
export const getUserBookings = async (req, res) => {
  try {
    const { userId } = req.params;
    console.log(userId);
    
    if (!userId) return res.status(400).json({ message: "userId required" });

    const bookings = await Booking.find({ userId }).populate("productId");
    res.json(bookings);
  } catch (error) {
    console.error("getUserBookings:", error);
    res.status(500).json({ message: "Error fetching bookings" });
  }
};

/* ----------- SHOP BOOKINGS ----------- */
export const shopBookings = async (req, res) => {
  try {
    const { shopId } = req.params;

    if (!mongoose.isValidObjectId(shopId)) {
      return res.status(400).json({ error: "Invalid shop id" });
    }

    const bookings = await Booking.find()
      .populate({ path: "productId" })
      .populate("userId");

    const shopBookings = bookings.filter(
      b => b.productId?.productShopId?.toString() === shopId
    );

    res.json(shopBookings);
  } catch (error) {
    console.error("shopBookings:", error);
    res.status(500).json({ error: "Server error" });
  }
};

/* ----------- CANCEL BOOKING ----------- */
// export const cancelBooking = async (req, res) => {
//   try {
//     const { bookingId } = req.params;

//     if (!mongoose.isValidObjectId(bookingId)) {
//       return res.status(400).json({ message: "Invalid booking id" });
//     }

//     await Booking.findByIdAndDelete(bookingId);
//     res.json({ message: "Booking cancelled successfully" });
//   } catch (error) {
//     console.error("cancelBooking:", error);
//     res.status(500).json({ message: "Error cancelling booking" });
//   }
// };
export const cancelBooking = async (req, res) => {
  try {
    const { bookingId } = req.params;

    if (!mongoose.isValidObjectId(bookingId)) {
      return res.status(400).json({ message: "Invalid booking id" });
    }

    const booking = await Booking.findById(bookingId);
    if (!booking) {
      return res.status(404).json({ message: "Booking not found" });
    }

    // ❌ Cannot cancel after delivery
    if (booking.status === "delivered") {
      return res.status(400).json({
        message: "Delivered booking cannot be cancelled",
      });
    }

    booking.status = "cancelled";
   

    // 💰 refund logic (simple)
    booking.paymentStatus = "refunded";

    await booking.save();

    return res.json({
      message: "Booking cancelled and refunded successfully",
      booking,
    });
  } catch (error) {
    console.error("cancelBooking:", error);
    return res.status(500).json({ message: "Error cancelling booking" });
  }
};

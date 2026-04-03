// controllers/deliveryBoyController.js
// models expected: ../models/deliveryBoy.js, ../models/login.js, ../models/bookings.js
import DeliveryBoy from "../models/deliveryBoy.js";
import loginData from "../models/login.js";
import bcrypt from "bcryptjs";
import Booking from "../models/bookings.js";
import mongoose from "mongoose";

export const addDeliveryBoy = async (req, res) => {
  try {
    const { name, phoneNumber, email, password, shopId } = req.body;
    if (!name || !phoneNumber || !email || !password || !shopId) {
      return res.status(400).json({ message: "All fields are required" });
    }

    const existingLogin = await loginData.findOne({ username: email });
    if (existingLogin) return res.status(400).json({ message: "Email already registered" });

    const hashedPassword = await bcrypt.hash(password, 10);
    const savedLogin = await loginData.create({ username: email, password: hashedPassword, role: "deliveryBoy" });

    const deliveryBoyData = await DeliveryBoy.create({
      commonKey: savedLogin._id,
      name,
      phoneNumber,
      email,
      shopId,
      image: req.file ? req.file.filename : null,
    });

    res.status(201).json({ message: "Delivery boy added successfully", id: deliveryBoyData._id });
  } catch (error) {
    console.error("delivery.addDeliveryBoy:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};

export const getDeliveryBoysByShop = async (req, res) => {
  try {
    const { shopId } = req.params;
    const deliveryBoys = await DeliveryBoy.find({ shopId });
    res.status(200).json(deliveryBoys);
  } catch (error) {
    console.error("delivery.getDeliveryBoysByShop:", error);
    res.status(500).json({ message: "Failed to fetch delivery boys" });
  }
};

export const deleteDeliveryBoy = async (req, res) => {
  try {
    const { id } = req.params;
    await DeliveryBoy.findByIdAndDelete(id);
     
    res.status(200).json({ message: "Delivery boy deleted successfully" });
  } catch (error) {
    console.error("delivery.deleteDeliveryBoy:", error);
    res.status(500).json({ message: "Failed to delete delivery boy" });
  }
};

export const getDeliveryBoyById = async (req, res) => {
  try {
    const { id } = req.params;
    const deliveryBoy = await DeliveryBoy.findById(id);
    if (!deliveryBoy) return res.status(404).json({ message: "Delivery boy not found" });
    res.status(200).json(deliveryBoy);
  } catch (error) {
    console.error("delivery.getDeliveryBoyById:", error);
    res.status(500).json({ message: "Failed to fetch delivery boy details" });
  }
};

export const updateDeliveryBoy = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, phoneNumber, email } = req.body;
    const image = req.file ? req.file.filename : null;

    const updatedData = { name, phoneNumber, email };
    if (image) updatedData.image = image;

    const updatedBoy = await DeliveryBoy.findByIdAndUpdate(id, updatedData, { new: true });
    if (!updatedBoy) return res.status(404).json({ message: "Delivery boy not found" });

    res.status(200).json({ message: "Delivery boy updated successfully", updatedBoy });
  } catch (error) {
    console.error("delivery.updateDeliveryBoy:", error);
    res.status(500).json({ message: "Failed to update delivery boy" });
  }
};

// assign delivery boy to booking
export const assignDeliveryBoy = async (req, res) => {
  const { bookingId, deliveryBoyId } = req.body;
console.log(req.body);

  if (!bookingId || !deliveryBoyId) {
    return res.status(400).json({
      message: "Booking ID and Delivery Boy ID are required",
    });
  }

  try {
    if (
      !mongoose.Types.ObjectId.isValid(bookingId) ||
      !mongoose.Types.ObjectId.isValid(deliveryBoyId)
    ) {
      return res.status(400).json({ message: "Invalid IDs" });
    }

    const booking = await Booking.findById(bookingId);
    if (!booking)
      return res.status(404).json({ message: "Booking not found" });

    const deliveryBoy = await DeliveryBoy.findById(deliveryBoyId);
    if (!deliveryBoy)
      return res.status(404).json({ message: "Delivery boy not found" });

    booking.deliveryBoyId = deliveryBoyId;
    booking.status = "assigned"; // ✅ FIXED
    await booking.save();

    res.status(200).json({
      message: "Delivery boy assigned successfully",
      booking,
    });
  } catch (error) {
    console.error("delivery.assignDeliveryBoy:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};
export const ordersForDeliveryBoy = async (req, res) => {
  try {
    const { deliveryBoyId } = req.params;
    const bookings = await Booking.find({ deliveryBoyId }).populate("productId userId");
    // if (!bookings.length) return res.status(404).json({ message: "No bookings found for this delivery boy." });
    return res.status(200).json(bookings);
  } catch (error) {
    console.error("delivery.ordersForDeliveryBoy:", error);
    return res.status(500).json({ message: "Server error" });
  }
};

export const updateOrderStatus = async (req, res) => {
  try {
    const { bookingId, status } = req.body;
    if (!bookingId || !status) return res.status(400).json({ message: "bookingId and status required" });

    const booking = await Booking.findByIdAndUpdate(bookingId, { status }, { new: true });
    if (!booking) return res.status(404).json({ message: "Booking not found" });
    return res.status(200).json({ message: "Booking status updated", booking });
  } catch (error) {
    console.error("delivery.updateOrderStatus:", error);
    return res.status(500).json({ message: "Server error" });
  }
};

export const generateDeliveryOtp = async (req, res) => {
  try {
    const { bookingId } = req.params;
    const booking = await Booking.findById(bookingId);
    if (!booking) return res.status(404).json({ message: "Booking not found" });
    if (booking.status === "delivered") return res.status(400).json({ message: "Booking already delivered" });

    const otp = Math.floor(1000 + Math.random() * 9000).toString();
    booking.otp = otp;
    await booking.save();

    // TODO: send OTP by SMS/email in production
    return res.status(200).json({ message: "OTP generated", otp, booking });
  } catch (error) {
    console.error("delivery.generateDeliveryOtp:", error);
    return res.status(500).json({ message: "Server error" });
  }
};

export const confirmDelivery = async (req, res) => {
  try {
    const { bookingId, otp } = req.body;
    const booking = await Booking.findById(bookingId);
    if (!booking) return res.status(404).json({ message: "Booking not found" });

    if (booking.otp === otp) {
      booking.status = "delivered";
      booking.deliveryConfirmed = true;
      booking.otp = null;
      await booking.save();
      return res.status(200).json({ message: "Success", booking });
    } else {
      return res.status(400).json({ message: "Invalid OTP" });
    }
  } catch (error) {
    console.error("delivery.confirmDelivery:", error);
    return res.status(500).json({ message: "Server error" });
  }
};

export const getDeliveryBoyByCommonKey = async (req, res) => {
  try {
    const { commonKey } = req.params;

    if (!mongoose.Types.ObjectId.isValid(commonKey)) {
      return res.status(400).json({ message: "Invalid commonKey" });
    }

    const deliveryBoy = await DeliveryBoy.findOne({ commonKey });

    if (!deliveryBoy) {
      return res.status(404).json({ message: "Delivery boy not found" });
    }

    return res.status(200).json(deliveryBoy);
  } catch (error) {
    console.error("delivery.getByCommonKey:", error);
    return res.status(500).json({ message: "Server error" });
  }
};

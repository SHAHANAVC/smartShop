import express from "express";
import {
  bookProduct,
  getUserBookings,
  shopBookings,
  // getShopBookings,
  // updateBookingStatus,

  // confirmDelivery
} from "../controllers/bookingController.js";
import { confirmDelivery, generateDeliveryOtp } from "../controllers/deliveryBoyController.js";

const router = express.Router();

router.post("/",bookProduct);
router.get("/user/:userId", getUserBookings);
router.get("/shop/:shopId", shopBookings);
// router.put("/update-status", updateBookingStatus);
router.post("/generateotp/:bookingId", generateDeliveryOtp);
router.post("/confirmdelivery", confirmDelivery);

export default router;

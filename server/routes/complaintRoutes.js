import express from "express";
import {
  submitComplaint,
  getUserComplaints,
  getShopComplaints,
  replyToComplaint,
} from "../controllers/complaintController.js";

const router = express.Router();

/**
 * USER ROUTES
 */

// Submit a complaint
// POST /complaints/submit
router.post("/submit", submitComplaint);

// Get complaints by user + shop
// GET /complaints/user?userId=&shopId=
router.get("/user", getUserComplaints);

/**
 * SHOP ROUTES
 */

// Get all complaints for a shop
// GET /complaints/shop?shopId=
router.get("/shop", getShopComplaints);

// Reply to a complaint
// POST /complaints/reply
router.post("/reply", replyToComplaint);

export default router;

import complaintData from "../models/Complaint.js";
import mongoose from "mongoose";

/**
 * USER: Submit a complaint
 * POST /submitComplaint
 */
export const submitComplaint = async (req, res) => {
  try {
    console.log('hittttt');
    
    const { shopId, userId, complaintText,bookingId } = req.body;

    if (!shopId || !userId || !complaintText||!bookingId) {
      return res.status(400).json({ message: "All fields are required" });
    }

    const complaint = await complaintData.create({
      shopId,
      userId,
      complaintText,
      bookingId
    });

    res.status(201).json({
      message: "Complaint submitted successfully",
      complaint,
    });
  } catch (error) {
    console.error("complaint.submitComplaint:", error);
    res.status(500).json({ message: "Failed to submit complaint" });
  }
};

/**
 * USER: Get complaints by user + shop
 * GET /getUserComplaints?userId=&shopId=
 */
export const getUserComplaints = async (req, res) => {
  try {
    const { userId, bookingId } = req.body;

  // GET /getUserComplaints?userId=&bookingId=
const complaints = await complaintData.find({
  userId,
  bookingId,
}).sort({ dateSubmitted: -1 });

    res.status(200).json(complaints);
  } catch (error) {
    console.error("complaint.getUserComplaints:", error);
    res.status(500).json({ message: "Error fetching complaints" });
  }
};

/**
 * SHOP: Get all complaints for a shop
 * GET /getShopComplaints?shopId=
 */
export const getShopComplaints = async (req, res) => {
  try {
    const { shopId } = req.query;

    if (!mongoose.Types.ObjectId.isValid(shopId)) {
      return res.status(400).json({ message: "Invalid shopId" });
    }

    const complaints = await complaintData
      .find({ shopId })
      .populate("userId", "userFullname userEmail")
      .sort({ dateSubmitted: -1 });

    res.status(200).json(complaints);
  } catch (error) {
    console.error("complaint.getShopComplaints:", error);
    res.status(500).json({ message: "Error fetching shop complaints" });
  }
};

/**
 * SHOP: Reply to a complaint
 * POST /reply
 */
export const replyToComplaint = async (req, res) => {
  try {
    const { complaintId, replyText } = req.body;

    if (!complaintId || !replyText) {
      return res.status(400).json({ message: "Reply text is required" });
    }

    const complaint = await complaintData.findByIdAndUpdate(
      complaintId,
      {
        reply: {
          text: replyText,
          dateReplied: new Date(),
        },
      },
      { new: true }
    );

    if (!complaint) {
      return res.status(404).json({ message: "Complaint not found" });
    }

    res.status(200).json({
      message: "Reply sent successfully",
      complaint,
    });
  } catch (error) {
    console.error("complaint.replyToComplaint:", error);
    res.status(500).json({ message: "Failed to send reply" });
  }
};
     
import express from "express";

import {
  createShop,
  getShopByCommonKey,
  getAllShops,
  toggleVerification,
  getVerifiedShops,
  // verifyShop
} from "../controllers/shopController.js";
import upload from "../middleware/upload.js";

const router = express.Router();

router.post("/register", upload.single("shopImage"), createShop);
router.patch("/verify/:id", toggleVerification);
router.get("/allshops", getVerifiedShops);

router.get("/home/:id", getShopByCommonKey);
router.get("/", getAllShops);

export default router; 


import express from "express";
import upload from "../middleware/upload.js";
import {
  addDeliveryBoy,
  getDeliveryBoysByShop,
  getDeliveryBoyById,
  updateDeliveryBoy,
  deleteDeliveryBoy,
  assignDeliveryBoy,
  getDeliveryBoyByCommonKey,
  ordersForDeliveryBoy
} from "../controllers/deliveryBoyController.js";

const router = express.Router();

router.post("/", upload.single("image"), addDeliveryBoy);
router.get("/shop/:shopId", getDeliveryBoysByShop);
router.put("/assign", assignDeliveryBoy);
router.get("/home/:commonKey",getDeliveryBoyByCommonKey)
router.get("/:id", getDeliveryBoyById);
router.get('/orders/:deliveryBoyId',ordersForDeliveryBoy)
router.put("/:id", upload.single("image"), updateDeliveryBoy);
router.delete("/:id", deleteDeliveryBoy);

export default router;

import express from "express";
import upload from "../middleware/upload.js";
import {
  addProduct,
  getProductsByShop,
  getProductById,
  updateProduct,
  deleteProductByProductId,
  rateProduct,
  getAllProducts
} from "../controllers/productController.js";

const router = express.Router();

router.post("/", upload.single("image"), addProduct);
router.get("/shop/:shopId", getProductsByShop);
router.get("/all",getAllProducts)
router.get("/:id", getProductById);
router.put("/:id", updateProduct);
router.delete("/:id", deleteProductByProductId);
router.patch("/rate/:productId", rateProduct);

export default router;

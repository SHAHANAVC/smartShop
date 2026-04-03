import express from "express";
import {
  registerUser,
  getUserHome,
  getAllUsers,
  getUserById
} from "../controllers/userController.js";

const router = express.Router();

// register
router.post("/reg", registerUser);

// user home by commonKey
router.get("/home/:id", getUserHome);

// optional routes
router.get("/all", getAllUsers);
router.get("/:id", getUserById);

export default router;

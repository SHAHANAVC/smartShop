// controllers/authController.js
// models expected: ../models/login.js
import loginData from "../models/login.js";
import bcrypt from "bcryptjs";
import userData from "../models/user.js";
import shopData from "../models/shop.js";
// import jwt from "jsonwebtoken";

// const JWT_SECRET = process.env.JWT_SECRET || "secret_dev_key";



export const login = async (req, res) => {
  try {
    const { username, password } = req.body;
    if (!username || !password) return res.status(400).json({ message: "username and password required" });

    const user = await loginData.findOne({ username });
    if (!user) return res.status(404).json({ message: "user not found" });

    const match = await bcrypt.compare(password, user.password);
    if (!match) return res.status(401).json({ message: "invalid password" });

    // const token = jwt.sign({ id: user._id, role: user.role }, JWT_SECRET, { expiresIn: "7d" });
    res.status(200).json({ message: "Login successful", user });
  } catch (error) {
    console.error("auth.login:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};
export const getCounts = async (req, res) => {
  try {
    const usersCount = await userData.countDocuments();
    const shopsCount = await shopData.countDocuments();

    res.status(200).json({
      users: usersCount,
      shops: shopsCount,
    });
  } catch (error) {
    console.error("Error fetching counts:", error);
    res.status(500).json({ message: "Server Error" });
  }
};

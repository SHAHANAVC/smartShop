// controllers/userController.js
// models expected: ../models/user.js, ../models/login.js
import userData from "../models/user.js";
import loginData from "../models/login.js";
import bcrypt from "bcryptjs";

export const registerUser = async (req, res) => {
  try {
    const {
      userFullname,
      userEmail,
      userPassword,
      city,
      phoneNumber,
      userLocation,
    } = req.body;
    const lat = userLocation?.lat;
    const lng = userLocation?.lng;
console.log(req.body,lat,lng);

    if (
      !userFullname ||
      !userEmail ||
     
      !userPassword ||
      !city ||
      
      !phoneNumber ||
      !lat ||
      !lng
    ) {
      return res
        .status(400)
        .json({ message: "Please provide all required fields." });
    }

    const existingUser = await userData.findOne({ userEmail });
    const existUsername = await loginData.findOne({ username: userEmail });
    if (existingUser || existUsername) {
      return res
        .status(400)
        .json({ message: "User already exists with this email or username." });
    }

    const hashedPassword = await bcrypt.hash(userPassword, 10);

    const login = await loginData.create({
      username: userEmail,
      password: hashedPassword,
      role: "user",
    });

    const created = await userData.create({
      commonKey: login._id,
      userFullname,
      userEmail,
      city,

      phoneNumber,
      userLocation: { lat, lng },
    });

    return res
      .status(201)
      .json({ message: "User registered successfully.", userId: created._id });
  } catch (error) {
    console.error("user.registerUser:", error);
    return res.status(500).json({ message: "Error registering user." });
  }
};

export const getUserHome = async (req, res) => {
  try {
    const { id } = req.params; // expects commonKey
    console.log(id);
    
    const user = await userData.findOne({ commonKey: id });
    return res.status(200).json(user);
  } catch (error) {
    console.error("user.getUserHome:", error);
    return res.status(500).json({ message: "Server error" });
  }
};

export const getAllUsers = async (req, res) => {
  try {
    const data = await userData.find({}).populate("commonKey");
    res.status(200).json(data);
  } catch (error) {
    console.error("user.getAllUsers:", error);
    res.status(500).json({ message: "An error occurred" });
  }
};

export const getUserById = async (req, res) => {
  try {
    const { id } = req.params;
    const user = await userData.findById(id).populate("commonKey");
    if (!user) return res.status(404).json({ message: "User not found" });
    res.json(user);
  } catch (error) {
    console.error("user.getUserById:", error);
    res.status(500).json({ message: "Server error" });
  }
};


import express from "express"
import { getCounts, login } from "../controllers/authController.js";


const router = express.Router();


router.post('/',login)
router.get('/counts',getCounts)
export default router

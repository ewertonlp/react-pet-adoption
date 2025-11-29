import { Router } from "express";
import auth from "../middleware/authMiddleware.js";
import {
  getProfile,
  updateProfile,
  updatePassword,
  deleteAccount,
  completeProfile,
} from "../controllers/userController.js";

const router = Router();

router.get("/me", auth, getProfile);
router.put("/me", auth, updateProfile);
router.put("/me/password", auth, updatePassword);
router.delete("/me", auth, deleteAccount);
router.put("/complete-profile", auth, completeProfile)

export default router;
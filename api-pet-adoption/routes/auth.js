import { Router } from "express";
import AuthController from "../controllers/authController.js";
import AuthMiddleware from '../middleware/authMiddleware.js'

const router = Router();

router.post("/register", AuthController.register);

router.post("/login", AuthController.login);

router.post("/refresh", AuthController.refreshToken);

router.post("/logout", AuthController.logout);

router.put("/complete-profile", AuthMiddleware, AuthController.completeProfile)

router.get("/me", AuthMiddleware, (req, res) => {
    res.json(req.user)
})

export default router;

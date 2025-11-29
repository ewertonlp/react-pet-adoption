import { Router } from "express";
import * as DonationController from "../controllers/donation.controller.js";
import auth from "../middlewares/authMiddleware.js";

const router = Router;

// Usuário quer doar um animal
router.post("/", auth, DonationController.createDonation);

// Listar animais doados por mim
router.get("/my-donations", auth, DonationController.myDonations);

// Processar adoção de animal doado
router.put("/:id/approve-adoption", auth, DonationController.approveDonationAdoption);

export default router;

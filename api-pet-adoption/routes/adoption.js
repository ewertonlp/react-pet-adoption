import { Router } from "express";
import * as AdoptionController from "../controllers/adoption.controller.js";
import auth from "../middlewares/authMiddleware.js";

const router = Router();

// Adotar um pet
router.post("/:petId", auth, AdoptionController.requestAdoption);

// Ver solicitações do usuário logado
router.get("/my-requests", auth, AdoptionController.myAdoptionRequests);

// Aprovar ou rejeitar (ONG)
router.put("/:id/approve", auth, AdoptionController.approveRequest);
router.put("/:id/reject", auth, AdoptionController.rejectRequest);

export default router;

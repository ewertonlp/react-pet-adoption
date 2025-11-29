import { Router } from "express";
import PetController from "../controllers/petController.js";
import auth from "../middleware/authMiddleware.js";

const router = Router();

router.get("/", PetController.list);

// // Listar pets disponíveis para adoção
// router.get("/available", PetController.listAvailablePets);

// Criar pet (ONG ou doador)
router.post("/", auth, PetController.create);

// Buscar um pet por ID
router.get("/:id", PetController.getById);

// Atualizar informações do pet
router.put("/:id", auth, PetController.update);

// Delete (caso a ONG precise remover)
router.delete("/:id", auth, PetController.remove);

export default router;

import PetHistory from "../models/PetHistory.js";
import Pet from "../models/pet.js";

export default {
  // POST /api/pets/:id/history
  async addHistory(req, res) {
    try {
      const petId = req.params.id;
      const { title, description, date } = req.body;
      const userId = req.user.id;

      const pet = await Pet.findById(petId);
      if (!pet) return res.status(404).json({ message: "Pet not found" });

      // only owner or admin
      if (pet.owner.toString() !== userId && req.user.role !== "admin") {
        return res.status(403).json({ message: "Not allowed" });
      }

      const hist = await PetHistory.create({
        pet: petId,
        title,
        description,
        date: date ? new Date(date) : new Date(),
        createdBy: userId
      });

      return res.status(201).json(hist);
    } catch (err) {
      return res.status(500).json({ message: "Error adding history", error: err.message });
    }
  },

  // GET /api/pets/:id/history
  async listHistory(req, res) {
    try {
      const petId = req.params.id;
      const list = await PetHistory.find({ pet: petId }).sort({ date: -1 });
      return res.json(list);
    } catch (err) {
      return res.status(500).json({ message: "Error listing history", error: err.message });
    }
  }
};

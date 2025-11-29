import AdoptionRequest from "../models/adoptionRequest.js";
import Pet from "../models/pet.js";

export default {
  // POST /api/pets/:id/request
  async requestAdoption(req, res) {
    try {
      const petId = req.params.id;
      const { message } = req.body;
      const adopterId = req.user.id;

      const pet = await Pet.findById(petId);
      if (!pet) return res.status(404).json({ message: "Pet not found" });
      if (pet.status !== "available") return res.status(400).json({ message: "Pet not available" });

      const exists = await AdoptionRequest.findOne({ pet: petId, adopter: adopterId, status: "pending" });
      if (exists) return res.status(400).json({ message: "You already have a pending request for this pet" });

      const request = await AdoptionRequest.create({
        pet: petId,
        adopter: adopterId,
        owner: pet.owner,
        message
      });

      // Optionally bump a counter
      pet.adoptionRequestsCount = (pet.adoptionRequestsCount || 0) + 1;
      await pet.save();

      return res.status(201).json(request);
    } catch (err) {
      return res.status(500).json({ message: "Error creating adoption request", error: err.message });
    }
  },

  // GET /api/users/me/requests  (both as requester and owner)
  async listMyRequests(req, res) {
    try {
      const uid = req.user.id;
      const asRequester = await AdoptionRequest.find({ adopter: uid }).populate("pet").sort({ createdAt: -1 });
      const asOwner = await AdoptionRequest.find({ owner: uid }).populate("pet").sort({ createdAt: -1 });
      return res.json({ asRequester, asOwner });
    } catch (err) {
      return res.status(500).json({ message: "Error listing requests", error: err.message });
    }
  },

  // PATCH /api/requests/:id  body { status: 'approved' | 'rejected' }
  async changeStatus(req, res) {
    try {
      const { status } = req.body;
      const reqId = req.params.id;
      const userId = req.user.id;

      const request = await AdoptionRequest.findById(reqId);
      if (!request) return res.status(404).json({ message: "Request not found" });

      // Only owner of pet or admin can change
      if (request.owner.toString() !== userId && req.user.role !== "admin") {
        return res.status(403).json({ message: "Not allowed" });
      }

      request.status = status;
      await request.save();

      if (status === "approved") {
        // mark pet adopted
        const pet = await Pet.findById(request.pet);
        pet.status = "adopted";
        await pet.save();
      }

      return res.json(request);
    } catch (err) {
      return res.status(500).json({ message: "Error changing status", error: err.message });
    }
  }
};

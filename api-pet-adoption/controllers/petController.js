import Pet from "../models/pet.js";



function buildFilter(query) {
  const filter = {};
  if (query.species) filter.species = query.species;
  if (query.city) filter["location.city"] = query.city;
  if (query.state) filter["location.state"] = query.state;
  if (query.isUrgent) filter.isUrgent = query.isUrgent === "true";
  if (query.status) filter.status = query.status;
  return filter;
}

export default {
  // GET /api/pets?species=&city=&state=&isUrgent=true
  async list(req, res) {
    try {
      const filter = buildFilter(req.query);
      const pets = await Pet.find(filter)
        .sort({ createdAt: -1 })
        .limit(100)
        .populate("owner", "name role city state");
      return res.json(pets);
    } catch (err) {
      return res
        .status(500)
        .json({ message: "Error listing pets", error: err.message });
    }
  },

  // GET /api/pets/:id
  async getById(req, res) {
    try {
      const pet = await Pet.findById(req.params.id).populate(
        "owner",
        "name email phone role"
      );
      if (!pet) return res.status(404).json({ message: "Pet not found" });
      return res.json(pet);
    } catch (err) {
      return res
        .status(500)
        .json({ message: "Error fetching pet", error: err.message });
    }
  },

  // POST /api/pets
  async create(req, res) {
    console.log("USER NO CREATE:", req.user);
    try {
      const uid = req.user._id;
      const role = req.user.role.toLowerCase();
      if (!["donor", "ong", "admin"].includes(role)) {
        return res.status(403).json({ message: "Not allowed to create pets" });
      }

      const payload = {
        ...req.body,
        owner: uid,
      };

      const pet = await Pet.create(payload);
      return res.status(201).json(pet);
    } catch (err) {
      return res
        .status(500)
        .json({ message: "Error creating pet", error: err.message });
    }
  },

  // PUT /api/pets/:id
  async update(req, res) {
    try {
      const pet = await Pet.findById(req.params.id);
      if (!pet) return res.status(404).json({ message: "Pet not found" });

      const { id: uid, role } = req.user;
      if (pet.owner.toString() !== uid && role !== "admin") {
        return res.status(403).json({ message: "Not owner" });
      }

      Object.assign(pet, req.body);
      await pet.save();
      return res.json(pet);
    } catch (err) {
      return res
        .status(500)
        .json({ message: "Error updating pet", error: err.message });
    }
  },

  // DELETE /api/pets/:id
  async remove(req, res) {
    try {
      const pet = await Pet.findById(req.params.id);
      if (!pet) return res.status(404).json({ message: "Pet not found" });

      const { id: uid, role } = req.user;
      if (pet.owner.toString() !== uid && role !== "admin") {
        return res.status(403).json({ message: "Not owner" });
      }

      await pet.deleteOne();
      return res.json({ message: "Pet removed" });
    } catch (err) {
      return res
        .status(500)
        .json({ message: "Error removing pet", error: err.message });
    }
  },
};

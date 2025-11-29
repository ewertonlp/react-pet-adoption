import Favorite from "../models/favoritePet.js";
import Pet from "../models/pet.js";

export default {
  // POST /api/pets/:id/favorite
  async toggleFavorite(req, res) {
    try {
      const petId = req.params.id;
      const userId = req.user.id;

      const existing = await Favorite.findOne({ user: userId, pet: petId });
      if (existing) {
        await existing.deleteOne();
        return res.json({ message: "Removed from favorites" });
      }

      const fav = await Favorite.create({ user: userId, pet: petId });
      return res.status(201).json(fav);
    } catch (err) {
      return res.status(500).json({ message: "Error toggling favorite", error: err.message });
    }
  },

  // GET /api/users/me/favorites
  async listMyFavorites(req, res) {
    try {
      const userId = req.user.id;
      const favs = await Favorite.find({ user: userId }).populate("pet").sort({ createdAt: -1 });
      return res.json(favs);
    } catch (err) {
      return res.status(500).json({ message: "Error listing favorites", error: err.message });
    }
  }
};

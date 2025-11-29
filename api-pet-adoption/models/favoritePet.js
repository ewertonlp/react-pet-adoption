import mongoose from "mongoose";

const favoriteSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true
    },

    pet: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Pet",
      required: true
    },

    createdAt: { type: Date, default: Date.now }
  }
);

favoriteSchema.index({ user: 1, pet: 1 }, { unique: true }); // impede duplicados


const FavoritePetSchema = mongoose.model("Favorite", favoriteSchema);
export default FavoritePetSchema 

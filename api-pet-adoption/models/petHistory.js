import mongoose from "mongoose";

const petHistorySchema = new mongoose.Schema(
  {
    pet: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Pet",
      required: true
    },

    title: { type: String, required: true },

    description: { type: String },

    date: { type: Date, default: Date.now },

    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User"
    }
  }
);

const PetHistory = mongoose.model("PetHistory", petHistorySchema);

export default PetHistory

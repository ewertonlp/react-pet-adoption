import mongoose from "mongoose";

const petSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },

    species: { type: String, required: true }, // dog | cat | rabbit etc

    breed: { type: String },

    age: { type: Number }, 

    gender: { type: String, enum: ["male", "female"] },

    size: { 
      type: String, 
      enum: ["small", "medium", "large"] 
    },

    description: { type: String },

    photos: [{ type: String }], // URLs das imagens

    // Quem cadastrou (ONG ou doador)
    owner: { 
      type: mongoose.Schema.Types.ObjectId, 
      ref: "User", 
      required: true 
    },

    // status do animal na plataforma
    status: {
      type: String,
      enum: ["available", "pending", "adopted"],
      default: "available"
    },

    createdAt: { type: Date, default: Date.now }
  }
);


const Pet =  mongoose.model("Pet", petSchema);

export default Pet

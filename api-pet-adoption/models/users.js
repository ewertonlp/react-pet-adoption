import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },

    // perfil do usuário
    role: {
      type: String,
      enum: ["Adotante", "Doador", "Ong", "Admin"],
      default: "Adotante",
    },

    phone: { type: String },

    address: {
      street: String,
      number: Number,
      city: String,
      state: String,
      zipcode: String,
    },
    profileCompleted: { type: Boolean, default: false },
    createdAt: { type: Date, default: Date.now },
  },
  { timestamps: true }
);

const User = mongoose.model("User", userSchema);

export default User;

import User from "../models/users.js";
import bcrypt from "bcryptjs";

// GET /api/users/me
export const getProfile = async (req, res) => {
  try {
    const user = await User.findById(req.usuario.id).select("-password");
    if (!user) return res.status(404).json({ message: "User not found" });

    res.json(user);
  } catch (error) {
    res.status(500).json({ message: "Server error", error });
  }
};

// PUT /api/users/me (atualizar informações de perfil)
export const updateProfile = async (req, res) => {
  try {
    const updates = req.body;

    const user = await User.findByIdAndUpdate(
      req.usuario.id,
      { $set: updates },
      { new: true }
    ).select("-password");

    res.json(user);
  } catch (error) {
    res.status(500).json({ message: "Server error", error });
  }
};

// PUT /api/users/me/password
export const updatePassword = async (req, res) => {
  try {
    const { currentPassword, newPassword } = req.body;

    const user = await User.findById(req.usuario.id);
    if (!user) return res.status(404).json({ message: "User not found" });

    const valid = await bcrypt.compare(currentPassword, user.password);
    if (!valid)
      return res.status(400).json({ message: "Current password incorrect" });

    const hashed = await bcrypt.hash(newPassword, 10);

    user.password = hashed;
    await user.save();

    res.json({ message: "Password updated successfully" });
  } catch (error) {
    res.status(500).json({ message: "Server error", error });
  }
};

// DELETE /api/users/me
export const deleteAccount = async (req, res) => {
  try {
    await User.findByIdAndDelete(req.usuario.id);
    res.json({ message: "Account deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: "Server error", error });
  }
};


export const completeProfile = async (req, res) => {
  console.log("BODY RECEBIDO:", req.body);
  try {
    const userId = req.user.id;

    const {
      name,
      phone,
      role,
      address,
      number,
      city,
      state,
      zipcode
    } = req.body;

    const updatedUser = await User.findByIdAndUpdate(
      userId,
      {
        name,
        phone,
        role,
        profileCompleted: true,   // <----- AQUI
        address: {
          street: address,
          number,
          city,
          state,
          zipcode
        }
      },
      { new: true }
    ).select("-password"); 

    res.json(updatedUser);
  } catch (error) {
    console.error("Erro ao completar perfil:", error);
    res.status(500).json({ error: "Erro ao completar perfil" });
  }
};

// export const completeProfile = async (req, res) => {
//     try {
//         const updates = req.body;
        
//         updates.profileCompleted = true; 

//         // 2. O ID do usuário vem do token JWT, anexado pelo middleware
//         // Nota: Você está usando 'req.usuario.id'. Vou manter isso por consistência.
//         const userId = req.usuario.id; 

//         const user = await User.findByIdAndUpdate(
//             userId,
//             { $set: updates },
//             { new: true, runValidators: true } 
//         ).select("-password");

//         if (!user) {
//             return res.status(404).json({ message: "User not found" });
//         }

//         res.status(200).json(user);
//     } catch (error) {
       
//         console.error('Erro ao completar perfil:', error);
//         res.status(500).json({ message: "Server error", error });
//     }
// };

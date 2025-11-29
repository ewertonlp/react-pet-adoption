import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import User from "../models/users.js";

const ACCESS_EXPIRES = "1h";
const REFRESH_EXPIRES = "7d";

function generateAccessToken(user) {
  const secretKey = process.env.JWT_SECRET.trim(); // 💡 APLIQUE .trim()
  return jwt.sign({ id: user._id, role: user.role }, secretKey, { expiresIn: ACCESS_EXPIRES });
}

function generateRefreshToken(user) {
  return jwt.sign({ id: user._id }, process.env.JWT_REFRESH_SECRET, { expiresIn: REFRESH_EXPIRES });
}

export default {
  async register(req, res) {
  try {
    const { name, email, password, role } = req.body;
    if (!name || !email || !password)
      return res.status(400).json({ message: "Missing fields" });

    const exists = await User.findOne({ email });
    if (exists)
      return res.status(400).json({ message: "Email already registered" });

    const allowedRoles = ["Adotante", "Doador", "Ong", "Admin"];
    const roleSafe = allowedRoles.includes(role) ? role : "Adotante";

    const hashed = await bcrypt.hash(password, 10);

    const user = await User.create({
      name,
      email,
      password: hashed,
      role: roleSafe,
    });

    return res.status(201).json({
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
      },
    });
  } catch (err) {
    return res
      .status(500)
      .json({ message: "Register error", error: err.message });
  }
},

  async login(req, res) {
    try {
      const { email, password } = req.body;
      if (!email || !password) return res.status(400).json({ message: "Missing email or password" });

      const user = await User.findOne({ email });
      if (!user) return res.status(400).json({ message: "User or password not valid" });

      const valid = await bcrypt.compare(password, user.password);
      if (!valid) return res.status(400).json({ message: "User or password not valid" });

      const accessToken = generateAccessToken(user);
      const refreshToken = generateRefreshToken(user);

      const userSafe = { id: user._id, name: user.name, email: user.email, role: user.role };

      // NOTE: For a simple implementation we return the refresh token in the response.
      // For increased security, store refresh tokens in httpOnly cookie or on server DB.
      return res.json({ accessToken, refreshToken, user: userSafe });
    } catch (err) {
      return res.status(500).json({ message: "Login error", error: err.message });
    }
  },

  async refreshToken(req, res) {
    try {
      const { refreshToken } = req.body;
      if (!refreshToken) return res.status(401).json({ message: "Refresh token required" });

      const decoded = jwt.verify(refreshToken, process.env.JWT_REFRESH_SECRET);
      const user = await User.findById(decoded.id);
      if (!user) return res.status(401).json({ message: "Invalid refresh token (user not found)" });

      const accessToken = generateAccessToken(user);
      return res.json({ accessToken });
    } catch (err) {
      return res.status(403).json({ message: "Invalid refresh token", error: err.message });
    }
  },

  // optional simple logout (if you store refresh tokens server-side implement token revocation)
  logout(req, res) {
    // If refresh tokens are stored server-side, remove it here.
    return res.json({ message: "Logged out" });
  },

  
  async completeProfile(req, res) {
    try {
      const userId = req.user.id;
      const updates = req.body;

      const user = await User.findById(userId);
      if (!user) return res.status(404).json({ message: "User not found" });

      // Atualiza somente os campos permitidos
      user.name = updates.name ?? user.name;
      user.phone = updates.phone ?? user.phone;
      user.role = updates.role ?? user.role;
      user.city = updates.city ?? user.city;
      user.state = updates.state ?? user.state;

      user.profileCompleted = true;

      await user.save();

      return res.json({ message: "Profile completed successfully" });
    } catch (err) {
      return res.status(500).json({ message: "Error updating profile", error: err.message });
    }
  }
}


import jwt from "jsonwebtoken";
import User from "../models/users.js";

async function auth(req, res, next) {
  const authHeader = req.headers.authorization;

  if (!authHeader)
    return res.status(401).json({ message: "Token not provided" });

  const token = authHeader.split(" ")[1];

  
  try {
    const secretKey = process.env.JWT_SECRET.trim()
    const decoded = jwt.verify(token, secretKey);
    const user = await User.findById(decoded.id).select('-password');

    if (!user) {
      return res.status(404).json({message: "User not found"})
    }

    // req.user = decoded; 
    req.user = user
    next();
  } catch (error) {
    if (error.name === "TokenExpiredError") {
      return res.status(401).json({ message: "Access token expired" });
    }
    return res.status(401).json({ message: "Invalid token" });
  }
}

export default auth;

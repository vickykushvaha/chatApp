
import jwt from "jsonwebtoken";

export const isRegister = (req, res, next) => {
  try {
    const token = req.cookies?.token;

    if (!token) {
      return res.status(401).json({ message: "Unauthorized" });
    }

    const tokenData = jwt.verify(token, process.env.JWT_SECRET);
    req.user = tokenData;

    next();
  } catch (error) {
    return res.status(401).json({ message: "Invalid token" });
  }
};
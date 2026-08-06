import jwt from "jsonwebtoken";
import User from "./../models/User.js";
import { ENV } from "../lib/env.js";

export const protectRoute = async (req, res, next) => {
  try {
    const token = req.cookies.jwt;
    if (!token)
      return res.status(401).json({
        message: "Unauthorized - No Token Provided.",
      });

    // throws on an expired or tampered token - handled by the catch below
    const decoded = jwt.verify(token, ENV.JWT_SECRET); // {userId, iat, exp}

    const user = await User.findById(decoded.userId).select("-password");
    // a valid token for a deleted user is an auth failure, not a missing page
    if (!user) return res.status(401).json({ message: "User not found." });

    req.user = user;
    next();
  } catch (error) {
    console.log("Error in protectRoute middleware", error.message);
    return res.status(401).json({
      message: "Unauthorized Invalid Token.",
    });
  }
};

import { Request, Response, NextFunction } from "express";
import admin from "../config/firebaseAdmin";

export async function verifyAdmin(req: Request, res: Response, next: NextFunction) {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return res.status(401).json({ message: "Unauthorized: No token provided" });
    }

    const token = authHeader.split(" ")[1];
    const decodedToken = await admin.auth().verifyIdToken(token);

    if (decodedToken.role !== "admin") {
      return res.status(403).json({ message: "Forbidden: Admin access required" });
    }

    next(); // ✅ User is admin
  } catch (error) {
    console.error("Admin verification error:", error);
    res.status(401).json({ message: "Unauthorized: Invalid token" });
  }
}

import { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";
import prisma from "../lib/prisma"; // <-- make sure this path is correct

export interface AuthRequest extends Request {
  userId?: number;
}

export function isAuth(req: AuthRequest, res: Response, next: NextFunction) {
  const auth = req.headers.authorization;
  if (!auth) return res.status(401).json({ message: "Missing token" });
  const token = auth.split(" ")[1];
  try {
    const payload: any = jwt.verify(token, process.env.JWT_SECRET as string);
    req.userId = payload.userId;
    next();
  } catch (err) {
    res.status(401).json({ message: "Invalid token" });
  }
}

// 🛡️ Admin verification middleware
export async function isAdmin(req: AuthRequest, res: Response, next: NextFunction) {
  try {
    if (!req.userId) {
      return res.status(401).json({ message: "Not authenticated" });
    }

    const user = await prisma.user.findUnique({
      where: { id: req.userId },
    });

    if (!user) return res.status(404).json({ message: "User not found" });
    if (user.role !== "ADMIN") {
      return res.status(403).json({ message: "Access denied. Admins only." });
    }

    next();
  } catch (error) {
    console.error("Admin check failed:", error);
    res.status(500).json({ message: "Server error verifying admin status" });
  }
}

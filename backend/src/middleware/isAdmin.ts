import { Request, Response, NextFunction } from "express";
import { PrismaClient } from "@prisma/client";
import jwt from "jsonwebtoken";

const prisma = new PrismaClient();

export async function isAdmin(req: Request, res: Response, next: NextFunction) {
  const auth = req.headers.authorization;

  if (!auth) {
    return res.status(401).json({ message: "Missing token" });
  }

  const token = auth.split(" ")[1];

  try {
    const payload: any = jwt.verify(token, process.env.JWT_SECRET as string);

    // Find user by ID from token
    const user = await prisma.user.findUnique({
      where: { id: payload.userId },
    });

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    if (user.role !== "ADMIN") {
      return res.status(403).json({ message: "Access denied. Admins only." });
    }

    // Attach user info to request
    (req as any).user = user;

    next();
  } catch (err) {
    res.status(401).json({ message: "Invalid token" });
  }
}

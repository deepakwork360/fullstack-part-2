import express from "express";
import { isAuth, isAdmin } from "../middleware/auth";
import prisma from "../lib/prisma";

const router = express.Router();

// ✅ Admin Dashboard (test)
router.get("/dashboard", isAuth, isAdmin, (req, res) => {
  res.json({ message: "✅ Welcome Admin! You have full access." });
});

// ✅ Get all users (Admin only)
router.get("/users", isAuth, isAdmin, async (req, res) => {
  try {
    const users = await prisma.user.findMany({
      select: {
        id: true,
        name: true,
        email: true,
        role: true,
        createdAt: true,
      },
    });
    res.json(users);
  } catch (error) {
    console.error("Error fetching users:", error);
    res.status(500).json({ message: "Server error while fetching users" });
  }
});

export default router;

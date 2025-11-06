import express from "express";
import { PrismaClient } from "@prisma/client";
import { isAuth, isAdmin } from "../middleware/auth";

const router = express.Router();
const prisma = new PrismaClient();

// ✅ Get all users
router.get("/users", isAuth, isAdmin, async (req, res) => {
  try {
    const users = await prisma.user.findMany({
      select: { id: true, email: true, role: true, createdAt: true },
    });
    res.json(users);
  } catch (err) {
    console.error("Error fetching users:", err);
    res.status(500).json({ error: "Failed to fetch users" });
  }
});

// ✅ Get all orders
router.get("/orders", isAuth, isAdmin, async (req, res) => {
  try {
    const orders = await prisma.order.findMany({
      include: { user: true, items: { include: { product: true } } },
    });
    res.json(orders);
  } catch (err) {
    console.error("Error fetching orders:", err);
    res.status(500).json({ error: "Failed to fetch orders" });
  }
});

export default router;

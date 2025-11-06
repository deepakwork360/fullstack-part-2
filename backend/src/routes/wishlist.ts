import { Router } from "express";
import { PrismaClient } from "@prisma/client";
import { isAuth, AuthRequest } from "../middleware/auth";
const prisma = new PrismaClient();
const router = Router();

// get wishlist for user
router.get("/", isAuth, async (req: AuthRequest, res) => {
  const userId = req.userId!;
  const items = await prisma.wishlist.findMany({
    where: { userId },
    include: { product: true }
  });
  res.json(items);
});

// add to wishlist
router.post("/", isAuth, async (req: AuthRequest, res) => {
  const userId = req.userId!;
  const { productId } = req.body;
  try {
    const item = await prisma.wishlist.create({ data: { userId, productId }});
    res.json(item);
  } catch (err) {
    res.status(400).json({ message: "Could not add (maybe exists)" });
  }
});

// remove
router.delete("/:productId", isAuth, async (req: AuthRequest, res) => {
  const userId = req.userId!;
  const productId = Number(req.params.productId);
  await prisma.wishlist.deleteMany({ where: { userId, productId }});
  res.json({ success: true });
});

export default router;

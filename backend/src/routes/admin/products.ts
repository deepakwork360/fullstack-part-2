import express from "express";
import { PrismaClient } from "@prisma/client";
import { isAdmin } from "../../middleware/isAdmin";

const router = express.Router();
const prisma = new PrismaClient();

// 🔒 Create a new product (Admin only)
router.post("/", isAdmin, async (req, res) => {
  const { name, description, price, images, categoryId } = req.body;

  try {
    const product = await prisma.product.create({
      data: {
        name,
        description,
        price,
        images,
        category: { connect: { id: categoryId } },
      },
    });

    res.status(201).json({ message: "Product created successfully", product });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Failed to create product" });
  }
});

// 🔒 Update a product (Admin only)
router.put("/:id", isAdmin, async (req, res) => {
  const id = Number(req.params.id);
  const { name, description, price, images, categoryId } = req.body;

  try {
    const product = await prisma.product.update({
      where: { id },
      data: { name, description, price, images, categoryId },
    });

    res.json({ message: "Product updated successfully", product });
  } catch (err) {
    res.status(500).json({ message: "Failed to update product" });
  }
});

// 🔒 Delete a product (Admin only)
router.delete("/:id", isAdmin, async (req, res) => {
  const id = Number(req.params.id);

  try {
    await prisma.product.delete({ where: { id } });
    res.json({ message: "Product deleted successfully" });
  } catch (err) {
    res.status(500).json({ message: "Failed to delete product" });
  }
});

export default router;

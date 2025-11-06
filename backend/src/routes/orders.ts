import express, { Request, Response, NextFunction } from "express";
import { PrismaClient } from "@prisma/client";
import jwt, { JwtPayload } from "jsonwebtoken";

const prisma = new PrismaClient();
const router = express.Router();

// ✅ Custom type for authenticated request
interface AuthRequest extends Request {
  user?: { id: number } | JwtPayload;
}

// ✅ Middleware to verify JWT
const verifyToken = (req: AuthRequest, res: Response, next: NextFunction) => {
  const authHeader = req.headers["authorization"];
  const token = authHeader && authHeader.split(" ")[1]; // "Bearer <token>"

  if (!token) return res.status(401).json({ error: "No token provided" });

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET!) as JwtPayload;
    req.user = decoded;
    next();
  } catch (err) {
    return res.status(403).json({ error: "Invalid token" });
  }
};

// ✅ Create Order route
router.post("/create", verifyToken, async (req: AuthRequest, res: Response) => {
  try {
    const { items, total }: { items: { productId: number; quantity: number }[]; total: number } = req.body;
    const userId = (req.user as any)?.userId;

    if (!userId || !items || items.length === 0) {
      return res.status(400).json({ error: "Invalid order data" });
    }

    // Fetch products to obtain unit prices and validate existence
    const productIds = items.map((i) => i.productId);
    const products = await prisma.product.findMany({
      where: {
        id: { in: productIds },
      },
    });

    const productsMap = new Map(products.map((p) => [p.id, p]));

    for (const id of productIds) {
      if (!productsMap.has(id)) {
        return res.status(400).json({ error: `Product with id ${id} not found` });
      }
    }

    const order = await prisma.order.create({
      data: {
        userId,
        total,
        items: {
          create: items.map((item) => ({
            quantity: item.quantity,
            unitPrice: productsMap.get(item.productId)!.price,
            product: { connect: { id: item.productId } },
          })),
        },
      },
      include: {
        items: true,
      },
    });

    return res.status(201).json({ message: "Order created", order });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ error: "Error creating order" });
  }
});

export default router;
import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { PrismaClient } from "@prisma/client"; // <-- import Prisma
import authRoutes from "./routes/auth";
import productRoutes from "./routes/products";
import wishlistRoutes from "./routes/wishlist";
import orderRoutes from "./routes/orders";
import adminProductRoutes from "./routes/admin/products";
import adminRoutes from "./routes/adminRoutes";



dotenv.config();
const app = express();
const prisma = new PrismaClient(); // <-- initialize Prisma client

app.use(cors({ origin: process.env.FRONTEND_URL || "http://localhost:3000" }));
app.use(express.json());

// ✅ Test DB connection on startup
async function testDbConnection() {
  try {
    await prisma.$connect();
    console.log("✅ Connected to database successfully");
  } catch (error) {
    console.error("❌ Database connection failed:", error);
  }
}
testDbConnection();

// Root route
app.get("/", (req, res) => {
  res.send("🚀 Backend API is running! Visit /api/products or /api/auth");
});

// API routes
app.use("/api/auth", authRoutes);
app.use("/api/products", productRoutes);
app.use("/api/wishlist", wishlistRoutes);
app.use("/api/orders", orderRoutes);
app.use("/api/admin/products", adminProductRoutes);
app.use("/api/admin", adminRoutes);


const port = process.env.PORT || 4000;
app.listen(port, () =>
  console.log(`✅ Backend running on http://localhost:${port}`)
);

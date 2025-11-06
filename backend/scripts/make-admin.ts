import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  const email = "deepakwork360@gmail.com"; // 👈 change this to your real user's email

  const user = await prisma.user.findUnique({
    where: { email },
  });

  if (!user) {
    console.log(`❌ No user found with email: ${email}`);
    return;
  }

  const updatedUser = await prisma.user.update({
    where: { email },
    data: { role: "admin" }, // ✅ Use lowercase "admin" to match your schema
  });

  console.log("✅ Updated user role to admin:", updatedUser);
}

main()
  .catch((e) => {
    console.error("Error:", e);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
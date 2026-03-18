import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient({
  log: ["query", "info", "warn", "error"],
});

export const connectDB = async () => {
  try {
    await prisma.$connect();
    console.log("✅ SQLite Database connected successfully");
    console.log("📁 Database file: dev.db");

    // Test the connection by counting users
    const userCount = await prisma.user.count();
    console.log(`📊 Existing users: ${userCount}`);
  } catch (error) {
    console.error("❌ Database connection failed:", error);
    process.exit(1);
  }
};

export const disconnectDB = async () => {
  await prisma.$disconnect();
  console.log("📁 Database disconnected");
};

export default prisma;

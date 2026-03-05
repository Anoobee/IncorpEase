import {PrismaPg} from "@prisma/adapter-pg";
import {PrismaClient} from "../generated/prisma/client";
import {config} from "dotenv";

// Load environment variables
config();

const connectionString = process.env.DATABASE_URL!;
const adapter = new PrismaPg({connectionString});
const prisma = new PrismaClient({adapter});

async function main() {
  console.log("Starting database seed...");

  // Create a sample company
  const company = await prisma.company.create({
    data: {
      name: "Sample Tech Solutions",
      numberOfShareholders: 2,
      totalCapital: 250000,
      status: "COMPLETED",
      shareholders: {
        create: [
          {
            firstName: "John",
            lastName: "Doe",
            nationality: "American",
          },
          {
            firstName: "Jane",
            lastName: "Smith",
            nationality: "British",
          },
        ],
      },
    },
    include: {
      shareholders: true,
    },
  });

  console.log("✅ Created sample company:", company);

  // Create a draft company
  const draftCompany = await prisma.company.create({
    data: {
      name: "Draft Company Inc",
      numberOfShareholders: 3,
      totalCapital: 100000,
      status: "DRAFT",
    },
  });

  console.log("✅ Created draft company:", draftCompany);

  console.log("Database seeded successfully!");
}

main()
  .catch((e) => {
    console.error("❌ Error seeding database:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });

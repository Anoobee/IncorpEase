import {PrismaPg} from "@prisma/adapter-pg";
import { PrismaClient } from "@prisma/client";
import {config} from "../config";

const connectionString = config.databaseURL;

const adapter = new PrismaPg({connectionString});
const prisma = new PrismaClient({adapter});

export {prisma};

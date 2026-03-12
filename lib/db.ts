// lib/db.ts (Tu conexión a Prisma)
import { PrismaClient } from '@prisma/client'
const prisma = new PrismaClient()
export default prisma
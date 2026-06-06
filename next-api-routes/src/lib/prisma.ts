import { PrismaClient } from '@prisma/client'
import { PrismaPg } from '@prisma/adapter-pg'

const connectionString = "postgresql://postgres.euzxvornglqznutiihpm:Da74364688%3F@aws-1-us-east-1.pooler.supabase.com:5432/postgres"

const adapter = new PrismaPg({ connectionString })

const globalForPrisma = globalThis as unknown as {
    prisma: PrismaClient | undefined
}

export const prisma = globalForPrisma.prisma ?? new PrismaClient({ adapter })

if (process.env.NODE_ENV !== 'production') globalForPrisma.prisma = prisma
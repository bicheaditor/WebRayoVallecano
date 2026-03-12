
// lib/matches.ts (Lógica de negocio)
import prisma from './db'

export async function getNextMatch() {
  const now = new Date()
  
  // Buscamos partidos cuya fecha sea mayor a "ahora", ordenados por el más cercano
  const match = await prisma.match.findFirst({
    where: {
      date: {
        gte: now, // Greater than or equal to now
      },
    },
    orderBy: {
      date: 'asc',
    },
  })

  return match
}
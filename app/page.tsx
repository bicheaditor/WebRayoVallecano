// app/page.tsx
import NextMatchCard from '@/components/NextMatchCard';
import { getNextMatch } from '@/lib/matches';

export default async function HomePage() {
  // 1. Obtenemos los datos directamente en el servidor
  const nextMatch = await getNextMatch();

  return (
    <main className="min-h-screen p-8 bg-gray-50">
      <h1 className="text-4xl font-bold text-center mb-8">Sitio Oficial del Club</h1>
      
      {/* 2. Renderizamos el componente dinámico */}
      <NextMatchCard match={nextMatch} />
      
      {/* Resto de tu contenido... */}
    </main>
  );
}
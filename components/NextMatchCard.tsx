// components/NextMatchCard.tsx
import { Match } from '@prisma/client';
import { format } from 'date-fns'; // Te recomiendo instalar esta lib para fechas
import { es } from 'date-fns/locale';

interface Props {
  match: Match | null;
}

export default function NextMatchCard({ match }: Props) {
  if (!match) {
    return <div>No hay próximos partidos programados.</div>;
  }

  return (
    <section className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 max-w-2xl mx-auto my-10 border border-gray-200">
      <h2 className="text-sm font-bold text-blue-600 uppercase tracking-wide mb-4">
        Próximo Partido
      </h2>
      
      <div className="flex justify-between items-center mb-6">
        <div className="text-center flex-1">
          <h3 className="text-2xl font-bold text-gray-900 dark:text-white">{match.homeTeam}</h3>
          <span className="text-xs text-gray-500">Local</span>
        </div>
        
        <div className="px-4 text-center">
          <span className="block text-3xl font-black text-gray-400">VS</span>
          <span className="block text-sm text-gray-500 mt-1">
            {format(new Date(match.date), "d MMMM, yyyy", { locale: es })}
          </span>
        </div>

        <div className="text-center flex-1">
          <h3 className="text-2xl font-bold text-gray-900 dark:text-white">{match.awayTeam}</h3>
          <span className="text-xs text-gray-500">Visitante</span>
        </div>
      </div>

      <div className="text-center">
        {match.isSoldOut ? (
          <button disabled className="bg-gray-400 text-white px-6 py-3 rounded-full font-bold cursor-not-allowed">
            Entradas Agotadas
          </button>
        ) : (
          <a 
            href={match.ticketUrl} 
            target="_blank" 
            rel="noopener noreferrer"
            className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-full font-bold transition-colors inline-block"
          >
            Comprar Entradas
          </a>
        )}
      </div>
    </section>
  );
}
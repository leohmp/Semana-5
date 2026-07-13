import { useState } from 'react';
import { Header } from './components/Header';
import { NewServiceForm } from './components/NewServiceForm';
import { ServiceCard } from './components/ServiceCard';
import type { ServiceOrder } from './types';

export function App() {
  const [ordens, setOrdens] = useState<ServiceOrder[]>([]);

  const adicionarOrdem = (novaOrdem: ServiceOrder) => {
    setOrdens([...ordens, novaOrdem]);
  };

  return (
    <div className="min-h-screen bg-gray-100 font-sans">
      <Header />
      
      <main className="max-w-5xl mx-auto p-4 grid grid-cols-1 md:grid-cols-2 gap-8 mt-6">
        {/* Coluna da Esquerda: Formulário */}
        <section>
          <NewServiceForm onAddService={adicionarOrdem} />
        </section>
        
        {/* Coluna da Direita: Lista de Cards */}
        <section>
          <h2 className="font-bold text-2xl mb-4 text-gray-800">Acompanhamento</h2>
          
          {ordens.length === 0 ? (
            <p className="text-gray-500 italic">Nenhuma ordem de serviço cadastrada no momento.</p>
          ) : (
            ordens.map((ordem) => (
              <ServiceCard key={ordem.id} data={ordem} />
            ))
          )}
        </section>
      </main>
    </div>
  );
}
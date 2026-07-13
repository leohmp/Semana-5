import { useState } from 'react';
import type { ServiceOrder } from '../types';

interface FormProps {
  onAddService: (novaOS: ServiceOrder) => void;
}

export function NewServiceForm({ onAddService }: FormProps) {
  const [cliente, setCliente] = useState('');
  const [modelo, setModelo] = useState('');
  const [defeito, setDefeito] = useState('');
  const [status, setStatus] = useState<'Aberto' | 'Finalizado'>('Aberto');

  const handleSalvar = (e: React.FormEvent) => {
    e.preventDefault(); 
    
    const novaOrdem: ServiceOrder = {
      id: Date.now(), 
      cliente,
      modelo,
      defeito,
      status,
    };

    
    onAddService(novaOrdem);
    
    
    setCliente('');
    setModelo('');
    setDefeito('');
    setStatus('Aberto');
  };

  return (
    <form onSubmit={handleSalvar} className="flex flex-col gap-3 bg-white p-6 shadow-md rounded-md border">
      <h2 className="font-bold text-xl mb-2 text-gray-800">Nova Ordem de Serviço</h2>
      
      <input 
        className="border border-gray-300 p-2 rounded focus:outline-none focus:border-blue-500" 
        placeholder="Nome do Cliente" 
        value={cliente} 
        onChange={e => setCliente(e.target.value)} 
        required 
      />
      <input 
        className="border border-gray-300 p-2 rounded focus:outline-none focus:border-blue-500" 
        placeholder="Modelo do Aparelho" 
        value={modelo} 
        onChange={e => setModelo(e.target.value)} 
        required 
      />
      <input 
        className="border border-gray-300 p-2 rounded focus:outline-none focus:border-blue-500" 
        placeholder="Defeito relatado" 
        value={defeito} 
        onChange={e => setDefeito(e.target.value)} 
        required 
      />
      <select 
        className="border border-gray-300 p-2 rounded focus:outline-none focus:border-blue-500"
        value={status} 
        onChange={e => setStatus(e.target.value as 'Aberto' | 'Finalizado')}
      >
        <option value="Aberto">Aberto</option>
        <option value="Finalizado">Finalizado</option>
      </select>
      
      <button type="submit" className="mt- bg-emerald-700 text-white font-bold py-2 rounded hover:bg-blue-700 transition">
        Salvar 
      </button>
    </form>
  );
}
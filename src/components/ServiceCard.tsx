import type { ServiceOrder } from '../types';

interface ServiceCardProps {
  data: ServiceOrder;
}

export function ServiceCard({ data }: ServiceCardProps) {
  const statusClasses = data.status === 'Aberto' 
    ? 'bg-green-100 border-green-500 text-green-900' 
    : 'bg-red-100 border-red-500 text-red-900';

  return (
    <div className={`p-4 rounded-md border-l-4 shadow-sm mb-4 ${statusClasses}`}>
      <h3 className="font-bold text-lg">{data.cliente}</h3>
      <p><strong>Modelo:</strong> {data.modelo}</p>
      <p><strong>Defeito:</strong> {data.defeito}</p>
      <p className="mt-2 font-semibold bg-white inline-block px-2 py-1 rounded">
        Status: {data.status}
      </p>
    </div>
  );
}
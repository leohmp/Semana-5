export interface ServiceOrder {
  id: number;
  cliente: string;
  modelo: string;
  defeito: string;
  status: 'Aberto' | 'Finalizado';
}
export interface Cliente {
  id: number;           // Identificador único
  habitacion: number;
  nombre: string;
  cedula?: string;
  placa?: string;
  valor: number;
  observaciones?: string;
  estado: 'reservado' | 'registrado';
}

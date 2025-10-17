import { Cliente } from './cliente.model';

export interface PlanillaDelDia {
  fecha: string;            // formato ISO 'YYYY-MM-DD'
  vigilante: string;
  base: number;
  clientes: Cliente[];
  total?: number; // 🔹 nuevo campo opcional
  fechaCierre?: string; // <-- ✅ Campo opcional agregado

}

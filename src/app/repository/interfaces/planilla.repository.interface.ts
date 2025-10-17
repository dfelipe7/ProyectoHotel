import { PlanillaDelDia } from '../../models/planilla.model';

export interface IPlanillaRepository {
  obtener(): Promise<PlanillaDelDia | null>;
  guardar(planilla: PlanillaDelDia): Promise<void>;
  limpiar(): Promise<void>;
  guardarEnHistorial(planilla: PlanillaDelDia): Promise<void>;
  obtenerHistorial(): Promise<PlanillaDelDia[]>;
  calcularTotal(planilla: PlanillaDelDia): number;
    // 🔹 Nuevo método para limpiar historial
  limpiarHistorial(): Promise<void>;
}

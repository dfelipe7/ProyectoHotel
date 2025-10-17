import { PlanillaDelDia } from '../models/planilla.model';
import { IPlanillaRepository } from './interfaces/planilla.repository.interface';
export class PlanillaRepository implements IPlanillaRepository {
  private storageKey = 'planilla';
  private historialKey = 'planillasHistorial';

  private storageDisponible(): boolean {
    return typeof window !== 'undefined' && typeof localStorage !== 'undefined';
  }

  async obtener(): Promise<PlanillaDelDia | null> {
    if (!this.storageDisponible()) return null;
    const data = localStorage.getItem(this.storageKey);
    return data ? JSON.parse(data) : null;
  }

  async guardar(planilla: PlanillaDelDia): Promise<void> {
    if (!this.storageDisponible()) return;
    localStorage.setItem(this.storageKey, JSON.stringify(planilla));
  }

  async limpiar(): Promise<void> {
    if (!this.storageDisponible()) return;
    localStorage.removeItem(this.storageKey);
  }

  async guardarEnHistorial(planilla: PlanillaDelDia): Promise<void> {
    if (!this.storageDisponible()) return;
    const historial = await this.obtenerHistorial();
    historial.push(planilla);
    localStorage.setItem(this.historialKey, JSON.stringify(historial));
  }

  async obtenerHistorial(): Promise<PlanillaDelDia[]> {
    if (!this.storageDisponible()) return [];
    const data = localStorage.getItem(this.historialKey);
    return data ? JSON.parse(data) : [];
  }

  calcularTotal(planilla: PlanillaDelDia): number {
    return planilla.clientes
      .filter(c => c.estado === 'registrado')
      .reduce((sum, c) => sum + (c.valor || 0), 0);
  }

  async limpiarHistorial(): Promise<void> {
    if (!this.storageDisponible()) return;
    localStorage.removeItem(this.historialKey);
}

}

import { PlanillaDelDia } from '../models/planilla.model';
import { IPlanillaRepository } from '../repository/interfaces/planilla.repository.interface';
import { PlanillaRepository } from '../repository/planilla.repository';
import { PlanillaFirebaseRepository } from '../repository/planilla.firebase.repository';
import { Cliente } from '../models/cliente.model';
import { Firestore } from '@angular/fire/firestore';

export class PlanillaFacade {
  private repo: IPlanillaRepository;

  constructor(modoProduccion: boolean = true, firestore?: Firestore) {
    if (modoProduccion) {
      if (!firestore) throw new Error('Firestore instance required for production mode');
      this.repo = new PlanillaFirebaseRepository(firestore);
    } else {
      this.repo = new PlanillaRepository();
    }
  }

  async obtenerPlanilla(): Promise<PlanillaDelDia | null> {
    return await this.repo.obtener();
  }

  async guardarPlanilla(planilla: PlanillaDelDia): Promise<void> {
    await this.repo.guardar(planilla);
  }

  async agregarCliente(planilla: PlanillaDelDia, cliente: Cliente): Promise<void> {
    const index = planilla.clientes.findIndex(c => c.id === cliente.id);
    if (index >= 0) {
      planilla.clientes[index] = cliente;
    } else {
      planilla.clientes.push(cliente);
    }
    planilla.total = this.repo.calcularTotal(planilla);
    await this.guardarPlanilla(planilla);
  }

  async eliminarCliente(planilla: PlanillaDelDia, clienteId: number): Promise<void> {
    planilla.clientes = planilla.clientes.filter(c => c.id !== clienteId);
    planilla.total = this.repo.calcularTotal(planilla);
    await this.guardarPlanilla(planilla);
  }

  async cerrarPlanilla(): Promise<void> {
    const planilla = await this.repo.obtener();
    if (planilla) {
      const total = this.repo.calcularTotal(planilla);
      const planillaConCierre: PlanillaDelDia = {
        ...planilla,
        fechaCierre: new Date().toISOString(),
        total
      };
      await this.repo.guardarEnHistorial(planillaConCierre);
      await this.repo.limpiar();
      console.log('✅ Planilla cerrada, archivada y total registrada.');
    } else {
      console.warn('⚠️ No hay planilla activa para cerrar.');
    }
  }

  async obtenerHistorial(): Promise<PlanillaDelDia[]> {
    return await this.repo.obtenerHistorial();
  }

  async limpiarHistorial(): Promise<void> {
    if (this.repo.limpiarHistorial) await this.repo.limpiarHistorial();
  }
}

import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PlanillaFacade } from '../../facade/planilla.facade';
import { PlanillaDelDia } from '../../models/planilla.model';
import { Firestore } from '@angular/fire/firestore';

@Component({
  selector: 'app-historial-planillas',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './historial-planillas.component.html',
  styleUrls: ['./historial-planillas.component.css']
})
export class HistorialPlanillasComponent {

  private planillaFacade: PlanillaFacade;
  historialPlanillas: PlanillaDelDia[] = [];
  planillaSeleccionada: PlanillaDelDia | null = null;

  constructor(private firestore: Firestore) {
    const modoProduccion = true; // false = localStorage, true = Firebase
    this.planillaFacade = new PlanillaFacade(modoProduccion, firestore);
    this.initHistorial();
  }

  private async initHistorial() {
    await this.cargarHistorial();
  }

  // 🔹 Cargar historial completo desde el facade (async)
  async cargarHistorial() {
    this.historialPlanillas = await this.planillaFacade.obtenerHistorial();
  }

  // 🔹 Mostrar detalles de una planilla específica
  verDetalles(planilla: PlanillaDelDia) {
    this.planillaSeleccionada = planilla;
  }

  // 🔹 Volver a la lista del historial
  volverAlHistorial() {
    this.planillaSeleccionada = null;
  }

  // 🔹 (Opcional) Borrar todo el historial
  async limpiarHistorial() {
    if (confirm('¿Seguro que deseas eliminar todo el historial de planillas?')) {
      await this.planillaFacade.limpiarHistorial();
      await this.cargarHistorial();
    }
  }
}

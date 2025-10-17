import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Firestore } from '@angular/fire/firestore';
import { Cliente } from '../../models/cliente.model';
import { PlanillaDelDia } from '../../models/planilla.model';
import { ClienteFacade } from '../../facade/cliente.facade';
import { PlanillaFacade } from '../../facade/planilla.facade';

@Component({
  selector: 'app-planilla-diaria',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './planilla-diaria.component.html',
  styleUrls: ['./planilla-diaria.component.css']
})
export class PlanillaDiariaComponent {

  private clienteFacade: ClienteFacade;
  private planillaFacade: PlanillaFacade;

  habitacionesDisponibles: number[] = [];
  planillaDelDia: PlanillaDelDia = {
    fecha: '',
    vigilante: '',
    base: 0,
    clientes: []
  };

  datosPlanilla = {
    vigilante: '',
    fecha: new Date().toLocaleDateString('sv-SE'),
    base: 0
  };

  planillaCreada = false;
  modoEdicion = false;
  clienteEditandoId: number | null = null;

  nuevoCliente: Omit<Cliente, 'id'> & { id?: number } = {
    habitacion: 0,
    nombre: '',
    cedula: '',
    placa: '',
    valor: 0,
    observaciones: '',
    estado: 'reservado'
  };

  constructor(private firestore: Firestore) {
    const modoProduccion = true; // 🔹 Cambiar a false para pruebas con localStorage
    this.clienteFacade = new ClienteFacade(modoProduccion, firestore);
    this.planillaFacade = new PlanillaFacade(modoProduccion, firestore);

    this.initPlanilla();
  }

  private async initPlanilla() {
    const planillaGuardada = await this.planillaFacade.obtenerPlanilla();
    if (planillaGuardada && planillaGuardada.clientes) {
      this.planillaDelDia = planillaGuardada;
      this.planillaCreada = true;
      this.actualizarHabitacionesDisponibles();
    }
  }

  async crearPlanilla() {
    if (!this.datosPlanilla.vigilante || !this.datosPlanilla.fecha) {
      alert('Debe ingresar el vigilante y la fecha.');
      return;
    }

    this.planillaDelDia = {
      fecha: this.datosPlanilla.fecha,
      vigilante: this.datosPlanilla.vigilante,
      base: this.datosPlanilla.base,
      clientes: []
    };

    await this.planillaFacade.guardarPlanilla(this.planillaDelDia);
    this.planillaCreada = true;
    this.actualizarHabitacionesDisponibles();
  }

  async registrarCliente() {
    if (!this.planillaCreada || !this.planillaDelDia) {
      alert('Debe crear una planilla antes de registrar clientes.');
      return;
    }

    if (!this.nuevoCliente.nombre || !this.nuevoCliente.habitacion) {
      alert('Debe indicar nombre y habitación.');
      return;
    }

    if (this.nuevoCliente.estado === 'registrado' && !this.nuevoCliente.valor) {
      alert('Debe indicar el valor para clientes registrados.');
      return;
    }

    this.nuevoCliente.habitacion = Number(this.nuevoCliente.habitacion);

    let cliente: Cliente;

    if (this.modoEdicion && this.clienteEditandoId !== null) {
      cliente = { id: this.clienteEditandoId, ...this.nuevoCliente };
      await this.clienteFacade.actualizarCliente(cliente);
    } else {
      cliente = await this.clienteFacade.agregarCliente(this.nuevoCliente);
    }

    await this.planillaFacade.agregarCliente(this.planillaDelDia, cliente);
    this.actualizarHabitacionesDisponibles();
    this.ordenarClientes();
    this.resetFormulario();
  }

  editarCliente(cliente: Cliente) {
    this.nuevoCliente = { ...cliente };
    this.modoEdicion = true;
    this.clienteEditandoId = cliente.id;

    if (!this.habitacionesDisponibles.includes(cliente.habitacion)) {
      this.habitacionesDisponibles.push(cliente.habitacion);
      this.habitacionesDisponibles.sort((a, b) => a - b);
    }
  }

  async eliminarCliente(cliente: Cliente) {
    if (confirm(`¿Seguro que desea eliminar el registro de la habitación ${cliente.habitacion}?`)) {
      await this.planillaFacade.eliminarCliente(this.planillaDelDia!, cliente.id);
      await this.clienteFacade.eliminarCliente(cliente.id);
      this.actualizarHabitacionesDisponibles();
    }
  }

  resetFormulario() {
    this.nuevoCliente = {
      habitacion: 0,
      nombre: '',
      cedula: '',
      placa: '',
      valor: 0,
      observaciones: '',
      estado: 'reservado'
    };
    this.modoEdicion = false;
    this.clienteEditandoId = null;
  }

  actualizarHabitacionesDisponibles() {
    if (!this.planillaDelDia) return;
    const ocupadas = this.planillaDelDia.clientes.map(c => Number(c.habitacion));
    this.habitacionesDisponibles = Array.from({ length: 32 }, (_, i) => i + 14)
      .filter(h => !ocupadas.includes(h));
  }

  ordenarClientes() {
    this.planillaDelDia?.clientes.sort((a, b) => a.habitacion - b.habitacion);
  }

  async cerrarPlanilla() {
    if (!this.planillaCreada) {
      alert('No hay planilla activa para cerrar.');
      return;
    }

    const confirmar = confirm('¿Desea cerrar la planilla del día? Ya no podrá modificarla.');
    if (!confirmar) return;

    await this.planillaFacade.cerrarPlanilla();
    this.planillaCreada = false;

    // Reiniciar valores
    this.planillaDelDia = { fecha: '', vigilante: '', base: 0, clientes: [] };
    this.datosPlanilla = {
      vigilante: '',
      fecha: new Date().toISOString().split('T')[0],
      base: 0
    };
    this.habitacionesDisponibles = [];
    this.resetFormulario();

    alert('✅ Planilla cerrada y guardada en el historial.');
  }

  async limpiarHistorial() {
    if (confirm('¿Seguro que deseas eliminar todo el historial de planillas?')) {
      await this.planillaFacade.limpiarHistorial();
      this.planillaDelDia = { fecha: '', vigilante: '', base: 0, clientes: [] };
      this.planillaCreada = false;
      this.habitacionesDisponibles = [];
      this.resetFormulario();
    }
  }
}

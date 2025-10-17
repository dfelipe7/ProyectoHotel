import { Cliente } from '../models/cliente.model';
import { IClienteRepository } from '../repository/interfaces/cliente.repository.interface';
import { ClienteRepositoryImpl } from '../repository/cliente.repository';
import { ClienteFirebaseRepository } from '../repository/cliente.firebase.repository';
import { Firestore } from '@angular/fire/firestore';

export class ClienteFacade {
  private repo: IClienteRepository;

  // 🔹 modoProduccion: false = LocalStorage, true = Firebase
  constructor(modoProduccion: boolean = true, firestore?: Firestore) {
    if (modoProduccion) {
      if (!firestore) throw new Error('Firestore instance required for production mode');
      this.repo = new ClienteFirebaseRepository(firestore);
    } else {
      this.repo = new ClienteRepositoryImpl();
    }
  }

  async obtenerClientes(): Promise<Cliente[]> {
    return await this.repo.obtenerTodos();
  }

  async agregarCliente(cliente: Omit<Cliente, 'id'>): Promise<Cliente> {
    const id = await this.repo.generarId();
    const nuevoCliente: Cliente = { id, ...cliente };
    await this.repo.guardar(nuevoCliente);
    return nuevoCliente;
  }

  async actualizarCliente(cliente: Cliente): Promise<void> {
    await this.repo.guardar(cliente);
  }

  async eliminarCliente(id: number | string): Promise<void> {
    await this.repo.eliminar(id);
  }
}

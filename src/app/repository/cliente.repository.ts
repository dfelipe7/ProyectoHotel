import { Injectable } from '@angular/core';
import { Cliente } from '../models/cliente.model';
import { IClienteRepository } from './interfaces/cliente.repository.interface';

@Injectable({ providedIn: 'root' })
export class ClienteRepositoryImpl implements IClienteRepository {
  private storageKey = 'clientes';

  private storageDisponible(): boolean {
    return typeof window !== 'undefined' && typeof localStorage !== 'undefined';
  }

  async obtenerTodos(): Promise<Cliente[]> {
    if (!this.storageDisponible()) return [];
    const data = localStorage.getItem(this.storageKey);
    return data ? JSON.parse(data) : [];
  }

  async guardar(cliente: Cliente): Promise<void> {
    if (!this.storageDisponible()) return;

    const clientes = await this.obtenerTodos();
    const index = clientes.findIndex(c => c.id === cliente.id);

    if (index >= 0) {
      clientes[index] = cliente;
    } else {
      clientes.push(cliente);
    }

    localStorage.setItem(this.storageKey, JSON.stringify(clientes));
  }

  async eliminar(id: number): Promise<void> {
    if (!this.storageDisponible()) return;

    const clientes = await this.obtenerTodos();
    const nuevos = clientes.filter(c => c.id !== id);
    localStorage.setItem(this.storageKey, JSON.stringify(nuevos));
  }

  async generarId(): Promise<number> {
    const clientes = await this.obtenerTodos();
    return clientes.length > 0 ? Math.max(...clientes.map(c => c.id)) + 1 : 1;
  }
}

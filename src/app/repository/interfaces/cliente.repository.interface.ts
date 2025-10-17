import { Cliente } from '../../models/cliente.model';

export interface IClienteRepository {
  obtenerTodos(): Promise<Cliente[]>;
  guardar(cliente: Cliente): Promise<void>;
  eliminar(id: number | string): Promise<void>;
generarId(): Promise<number>;
}

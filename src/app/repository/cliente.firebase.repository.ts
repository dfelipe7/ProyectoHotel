import { Injectable } from '@angular/core';
import { IClienteRepository } from './interfaces/cliente.repository.interface';
import { Cliente } from '../models/cliente.model'; // sube solo un nivel
import { Firestore, collection, addDoc, doc, getDocs, setDoc, deleteDoc } from '@angular/fire/firestore';

@Injectable({ providedIn: 'root' })
export class ClienteFirebaseRepository implements IClienteRepository {

  private coleccion = 'clientes';

  constructor(private firestore: Firestore) {}

  async obtenerTodos(): Promise<Cliente[]> {
    const querySnapshot = await getDocs(collection(this.firestore, this.coleccion));
    return querySnapshot.docs.map(docSnap => ({ id: Number(docSnap.id), ...docSnap.data() } as Cliente));
  }

  async guardar(cliente: Cliente): Promise<void> {
    const docRef = doc(this.firestore, this.coleccion, cliente.id.toString());
    await setDoc(docRef, { ...cliente });
  }

  async eliminar(id: number | string): Promise<void> {
    await deleteDoc(doc(this.firestore, this.coleccion, id.toString()));
  }

  async generarId(): Promise<number> {
    // Genera un ID incremental basado en los clientes actuales
    const clientes = await this.obtenerTodos();
    return clientes.length > 0 ? Math.max(...clientes.map(c => c.id)) + 1 : 1;
  }
}

import { Injectable } from '@angular/core';
import { IPlanillaRepository } from './interfaces/planilla.repository.interface';
import { PlanillaDelDia } from '../models/planilla.model';
import { Firestore, collection, addDoc, doc, getDocs, setDoc, deleteDoc } from '@angular/fire/firestore';

@Injectable({ providedIn: 'root' })
export class PlanillaFirebaseRepository implements IPlanillaRepository {

  private coleccionPlanilla = 'planillaActual';
  private coleccionHistorial = 'planillasHistorial';

  constructor(private firestore: Firestore) {}

  async obtener(): Promise<PlanillaDelDia | null> {
    const querySnapshot = await getDocs(collection(this.firestore, this.coleccionPlanilla));
    if (querySnapshot.empty) return null;
    const docSnap = querySnapshot.docs[0];
    return docSnap.data() as PlanillaDelDia;
  }

  async guardar(planilla: PlanillaDelDia): Promise<void> {
    const docRef = doc(this.firestore, this.coleccionPlanilla, 'actual');
    await setDoc(docRef, planilla);
  }

  async limpiar(): Promise<void> {
    const docRef = doc(this.firestore, this.coleccionPlanilla, 'actual');
    await deleteDoc(docRef);
  }

  async guardarEnHistorial(planilla: PlanillaDelDia): Promise<void> {
    await addDoc(collection(this.firestore, this.coleccionHistorial), planilla);
  }

  async obtenerHistorial(): Promise<PlanillaDelDia[]> {
    const querySnapshot = await getDocs(collection(this.firestore, this.coleccionHistorial));
    return querySnapshot.docs.map(docSnap => docSnap.data() as PlanillaDelDia);
  }

  calcularTotal(planilla: PlanillaDelDia): number {
    return planilla.clientes
      .filter(c => c.estado === 'registrado')
      .reduce((sum, c) => sum + (c.valor || 0), 0);
  }

  async limpiarHistorial(): Promise<void> {
  // Obtener todos los documentos en la colección de historial
  const querySnapshot = await getDocs(collection(this.firestore, this.coleccionHistorial));
  // Borrar cada documento
  const batchDeletes = querySnapshot.docs.map(docSnap => deleteDoc(doc(this.firestore, this.coleccionHistorial, docSnap.id)));
  await Promise.all(batchDeletes);
}

}

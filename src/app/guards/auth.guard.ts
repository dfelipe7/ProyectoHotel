import { Injectable } from '@angular/core';
import { CanActivate, Router, ActivatedRouteSnapshot } from '@angular/router';
import { Auth, onAuthStateChanged } from '@angular/fire/auth';
import { Firestore, doc, getDoc } from '@angular/fire/firestore';

@Injectable({ providedIn: 'root' })
export class AuthGuard implements CanActivate {
  constructor(private auth: Auth, private firestore: Firestore, private router: Router) {}

  async canActivate(route: ActivatedRouteSnapshot): Promise<boolean> {
    return new Promise((resolve) => {
      onAuthStateChanged(this.auth, async (user) => {
        if (!user) {
          this.router.navigate(['/login']);
          resolve(false);
          return;
        }

        const uid = user.uid;
        const userDoc = await getDoc(doc(this.firestore, 'usuarios', uid));
        const role = userDoc.exists() ? userDoc.data()['rol'] : 'trabajador';

        const rolesPermitidos: string[] = route.data['rol'];

        // Verifica si el rol del usuario está dentro de los roles permitidos
        if (rolesPermitidos && !rolesPermitidos.includes(role)) {
          this.router.navigate(['/login']);
          resolve(false);
        } else {
          resolve(true);
        }
      });
    });
  }
}

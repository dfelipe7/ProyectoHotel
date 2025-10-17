import { Component } from '@angular/core';
import { Auth, signInWithEmailAndPassword } from '@angular/fire/auth';
import { Router } from '@angular/router';
import { Firestore, doc, getDoc } from '@angular/fire/firestore';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common'; // <-- este es clave

@Component({
  selector: 'app-login',
    imports: [FormsModule,CommonModule],
  standalone: true,
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent {
  email = '';
  password = '';
  errorMessage = '';

  constructor(
    private auth: Auth,
    private firestore: Firestore,
    private router: Router
  ) {}

  async login() {
    this.errorMessage = ''; // Resetear mensaje de error
    if (!this.email || !this.password) {
      this.errorMessage = 'Debe ingresar correo y contraseña';
      return;
    }

    try {
      // 🔹 Iniciar sesión con Firebase Auth
      const userCredential = await signInWithEmailAndPassword(this.auth, this.email, this.password);
      const uid = userCredential.user.uid;

      // 🔹 Obtener documento del usuario en Firestore
      const userDoc = await getDoc(doc(this.firestore, 'usuarios', uid));

      if (!userDoc.exists()) {
        this.errorMessage = 'Usuario no encontrado en la base de datos';
        return;
      }

      const role = userDoc.data()['rol'];

      // 🔹 Redirigir según rol
      if (role === 'admin') {
        this.router.navigate(['/dashboard']);
      } else {
        this.router.navigate(['/planilla-diaria']);
      }

    } catch (error: any) {
      // 🔹 Mostrar mensaje de error más amigable
      switch (error.code) {
        case 'auth/user-not-found':
          this.errorMessage = 'Usuario no encontrado';
          break;
        case 'auth/wrong-password':
          this.errorMessage = 'Contraseña incorrecta';
          break;
        default:
          this.errorMessage = error.message;
      }
    }
  }
}

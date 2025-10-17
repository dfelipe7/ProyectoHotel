import { Component, OnInit } from '@angular/core';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';
import { CommonModule } from '@angular/common';
import { Auth, signOut, onAuthStateChanged } from '@angular/fire/auth';
import { Firestore, doc, getDoc } from '@angular/fire/firestore';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [RouterLink, RouterLinkActive, CommonModule],
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.css']
})
export class HeaderComponent implements OnInit {
  isLoggedIn = false;
  isAdmin = false;

  constructor(
    private auth: Auth,
    private firestore: Firestore,
    private router: Router
  ) {}

  ngOnInit() {
    onAuthStateChanged(this.auth, async (user) => {
      if (user) {
        this.isLoggedIn = true;
        const userDoc = await getDoc(doc(this.firestore, 'usuarios', user.uid));
        const role = userDoc.exists() ? userDoc.data()['rol'] : 'trabajador';
        this.isAdmin = role === 'admin';
      } else {
        this.isLoggedIn = false;
        this.isAdmin = false;
      }
    });
  }

  authAction() {
    if (this.isLoggedIn) {
      signOut(this.auth).then(() => this.router.navigate(['/login']));
    } else {
      this.router.navigate(['/login']);
    }
  }
}

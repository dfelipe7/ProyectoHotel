import { Routes } from '@angular/router';
import { DashboardComponent } from './pages/dashboard/dashboard.component';
import { PlanillaDiariaComponent } from './pages/planilla-diaria/planilla-diaria.component';
import { HistorialPlanillasComponent } from './pages/historial-planillas/historial-planillas.component';
import { PagosGastosComponent } from './pages/pagos-gastos/pagos-gastos.component';
import { LoginComponent } from './auth/login/login.component';
import { AuthGuard } from './guards/auth.guard';

export const routes: Routes = [
  // Ruta pública de login
  { path: 'login', component: LoginComponent },

  // Dashboard público para todos
  { path: 'dashboard', component: DashboardComponent },

  // Rutas accesibles solo para usuarios logueados
  { 
    path: 'planilla-diaria', 
    component: PlanillaDiariaComponent, 
    canActivate: [AuthGuard], 
    data: { rol: ['admin','trabajador'] } 
  },

  // Rutas accesibles solo para admin
  { 
    path: 'historial-planillas', 
    component: HistorialPlanillasComponent, 
    canActivate: [AuthGuard], 
    data: { rol: ['admin'] } 
  },
  { 
    path: 'pagos-gastos', 
    component: PagosGastosComponent, 
    canActivate: [AuthGuard], 
    data: { rol: ['admin'] } 
  },

  // Redirecciones
  { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
  { path: '**', redirectTo: 'dashboard' } // fallback si ruta no existe
];

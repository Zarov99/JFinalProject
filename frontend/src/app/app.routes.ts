import { Routes } from '@angular/router';
import { authGuard } from './core/guards/auth.guard';

export const routes: Routes = [
  { path: '', pathMatch: 'full', redirectTo: 'dashboard' },
  {
    path: 'login',
    loadComponent: () => import('./features/auth/login/login').then((m) => m.Login)
  },
  {
    path: 'register',
    loadComponent: () => import('./features/auth/register/register').then((m) => m.Register)
  },
  {
    path: 'dashboard',
    canActivate: [authGuard],
    loadComponent: () => import('./features/dashboard/dashboard').then((m) => m.Dashboard)
  },
  {
    path: 'workout/new',
    canActivate: [authGuard],
    loadComponent: () => import('./features/workout/workout-form/workout-form').then((m) => m.WorkoutForm)
  },
  {
    path: 'workout/:id',
    canActivate: [authGuard],
    loadComponent: () => import('./features/workout/workout-detail/workout-detail').then((m) => m.WorkoutDetail)
  },
  {
    path: 'exercise/new/:workoutId',
    canActivate: [authGuard],
    loadComponent: () => import('./features/exercise/exercise-form/exercise-form').then((m) => m.ExerciseForm)
  },
  { path: '**', redirectTo: 'dashboard' }
];

import { Component, OnInit, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Navbar } from '../../core/components/navbar/navbar';
import { WorkoutService } from '../../core/services/workout.service';
import { Workout } from '../../core/models/workout.model';

@Component({
  selector: 'app-dashboard',
  imports: [RouterLink, Navbar],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css'
})
export class Dashboard implements OnInit {
  readonly workouts = signal<Workout[]>([]);
  readonly loading = signal(true);
  readonly errorMessage = signal<string | null>(null);

  constructor(private workoutService: WorkoutService) {}

  ngOnInit(): void {
    this.loadWorkouts();
  }

  loadWorkouts(): void {
    this.loading.set(true);
    this.workoutService.getAll().subscribe({
      next: (workouts) => {
        this.workouts.set(workouts);
        this.loading.set(false);
      },
      error: () => {
        this.errorMessage.set('Failed to load workouts.');
        this.loading.set(false);
      }
    });
  }

  deleteWorkout(id: number, event: Event): void {
    event.preventDefault();
    event.stopPropagation();
    if (!confirm('Delete this workout and all of its exercises?')) {
      return;
    }
    this.workoutService.delete(id).subscribe({
      next: () => this.workouts.update((list) => list.filter((w) => w.id !== id)),
      error: () => this.errorMessage.set('Failed to delete workout.')
    });
  }
}

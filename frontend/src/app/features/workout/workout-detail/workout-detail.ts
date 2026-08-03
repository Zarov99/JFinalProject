import { Component, inject, OnInit, signal } from '@angular/core';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { Navbar } from '../../../core/components/navbar/navbar';
import { WorkoutService } from '../../../core/services/workout.service';
import { ExerciseService } from '../../../core/services/exercise.service';
import { Workout } from '../../../core/models/workout.model';
import { Exercise } from '../../../core/models/exercise.model';

@Component({
  selector: 'app-workout-detail',
  imports: [ReactiveFormsModule, RouterLink, Navbar],
  templateUrl: './workout-detail.html',
  styleUrl: './workout-detail.css'
})
export class WorkoutDetail implements OnInit {
  private readonly fb = inject(FormBuilder);
  private readonly workoutService = inject(WorkoutService);
  private readonly exerciseService = inject(ExerciseService);
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);

  readonly workout = signal<Workout | null>(null);
  readonly exercises = signal<Exercise[]>([]);
  readonly loading = signal(true);
  readonly errorMessage = signal<string | null>(null);
  readonly editing = signal(false);
  readonly editingExerciseId = signal<number | null>(null);

  private readonly workoutId = Number(this.route.snapshot.paramMap.get('id'));

  readonly editForm = this.fb.group({
    name: ['', Validators.required],
    date: ['', Validators.required],
    notes: ['']
  });

  readonly exerciseEditForm = this.fb.group({
    name: ['', Validators.required],
    sets: [1, [Validators.required, Validators.min(1)]],
    reps: [1, [Validators.required, Validators.min(1)]],
    weightKg: [0, [Validators.required, Validators.min(0)]]
  });

  ngOnInit(): void {
    this.load();
  }

  load(): void {
    this.loading.set(true);
    this.workoutService.getById(this.workoutId).subscribe({
      next: (workout) => {
        this.workout.set(workout);
        this.editForm.setValue({ name: workout.name, date: workout.date, notes: workout.notes ?? '' });
        this.loadExercises();
      },
      error: () => {
        this.errorMessage.set('Workout not found.');
        this.loading.set(false);
      }
    });
  }

  loadExercises(): void {
    this.exerciseService.getAllForWorkout(this.workoutId).subscribe({
      next: (exercises) => {
        this.exercises.set(exercises);
        this.loading.set(false);
      },
      error: () => {
        this.errorMessage.set('Failed to load exercises.');
        this.loading.set(false);
      }
    });
  }

  startEditWorkout(): void {
    this.editing.set(true);
  }

  cancelEditWorkout(): void {
    this.editing.set(false);
    const workout = this.workout();
    if (workout) {
      this.editForm.setValue({ name: workout.name, date: workout.date, notes: workout.notes ?? '' });
    }
  }

  saveWorkout(): void {
    if (this.editForm.invalid) {
      this.editForm.markAllAsTouched();
      return;
    }
    this.workoutService
      .update(this.workoutId, this.editForm.getRawValue() as { name: string; date: string; notes: string })
      .subscribe({
        next: (workout) => {
          this.workout.set(workout);
          this.editing.set(false);
        },
        error: () => this.errorMessage.set('Failed to update workout.')
      });
  }

  deleteWorkout(): void {
    if (!confirm('Delete this workout and all of its exercises?')) {
      return;
    }
    this.workoutService.delete(this.workoutId).subscribe({
      next: () => this.router.navigate(['/dashboard']),
      error: () => this.errorMessage.set('Failed to delete workout.')
    });
  }

  startEditExercise(exercise: Exercise): void {
    this.editingExerciseId.set(exercise.id);
    this.exerciseEditForm.setValue({
      name: exercise.name,
      sets: exercise.sets,
      reps: exercise.reps,
      weightKg: exercise.weightKg
    });
  }

  cancelEditExercise(): void {
    this.editingExerciseId.set(null);
  }

  saveExercise(id: number): void {
    if (this.exerciseEditForm.invalid) {
      this.exerciseEditForm.markAllAsTouched();
      return;
    }
    this.exerciseService
      .update(id, this.exerciseEditForm.getRawValue() as { name: string; sets: number; reps: number; weightKg: number })
      .subscribe({
        next: (updated) => {
          this.exercises.update((list) => list.map((e) => (e.id === id ? updated : e)));
          this.editingExerciseId.set(null);
        },
        error: () => this.errorMessage.set('Failed to update exercise.')
      });
  }

  deleteExercise(id: number): void {
    if (!confirm('Delete this exercise?')) {
      return;
    }
    this.exerciseService.delete(id).subscribe({
      next: () => {
        this.exercises.update((list) => list.filter((e) => e.id !== id));
        this.workout.update((w) => (w ? { ...w, exerciseCount: w.exerciseCount - 1 } : w));
      },
      error: () => this.errorMessage.set('Failed to delete exercise.')
    });
  }
}

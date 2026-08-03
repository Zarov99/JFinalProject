import { Component, inject, signal } from '@angular/core';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { Navbar } from '../../../core/components/navbar/navbar';
import { WorkoutService } from '../../../core/services/workout.service';

@Component({
  selector: 'app-workout-form',
  imports: [ReactiveFormsModule, Navbar],
  templateUrl: './workout-form.html',
  styleUrl: './workout-form.css'
})
export class WorkoutForm {
  private readonly fb = inject(FormBuilder);
  private readonly workoutService = inject(WorkoutService);
  private readonly router = inject(Router);

  readonly errorMessage = signal<string | null>(null);
  readonly submitting = signal(false);

  readonly form = this.fb.group({
    name: ['', Validators.required],
    date: [new Date().toISOString().slice(0, 10), Validators.required],
    notes: ['']
  });

  onSubmit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    this.errorMessage.set(null);
    this.submitting.set(true);

    this.workoutService.create(this.form.getRawValue() as { name: string; date: string; notes: string }).subscribe({
      next: (workout) => {
        this.submitting.set(false);
        this.router.navigate(['/workout', workout.id]);
      },
      error: () => {
        this.submitting.set(false);
        this.errorMessage.set('Failed to create workout.');
      }
    });
  }
}

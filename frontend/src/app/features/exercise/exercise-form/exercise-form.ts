import { Component, inject, signal } from '@angular/core';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { Navbar } from '../../../core/components/navbar/navbar';
import { ExerciseService } from '../../../core/services/exercise.service';

@Component({
  selector: 'app-exercise-form',
  imports: [ReactiveFormsModule, Navbar],
  templateUrl: './exercise-form.html',
  styleUrl: './exercise-form.css'
})
export class ExerciseForm {
  private readonly fb = inject(FormBuilder);
  private readonly exerciseService = inject(ExerciseService);
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);

  readonly errorMessage = signal<string | null>(null);
  readonly submitting = signal(false);
  private readonly workoutId = Number(this.route.snapshot.paramMap.get('workoutId'));

  readonly form = this.fb.group({
    name: ['', Validators.required],
    sets: [3, [Validators.required, Validators.min(1)]],
    reps: [10, [Validators.required, Validators.min(1)]],
    weightKg: [0, [Validators.required, Validators.min(0)]]
  });

  onSubmit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    this.errorMessage.set(null);
    this.submitting.set(true);

    this.exerciseService
      .create(this.workoutId, this.form.getRawValue() as { name: string; sets: number; reps: number; weightKg: number })
      .subscribe({
        next: () => {
          this.submitting.set(false);
          this.router.navigate(['/workout', this.workoutId]);
        },
        error: () => {
          this.submitting.set(false);
          this.errorMessage.set('Failed to add exercise.');
        }
      });
  }
}

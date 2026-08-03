export interface Exercise {
  id: number;
  name: string;
  sets: number;
  reps: number;
  weightKg: number;
  workoutId: number;
}

export interface ExerciseRequest {
  name: string;
  sets: number;
  reps: number;
  weightKg: number;
}

export interface Workout {
  id: number;
  name: string;
  date: string;
  notes: string | null;
  exerciseCount: number;
}

export interface WorkoutRequest {
  name: string;
  date: string;
  notes: string | null;
}

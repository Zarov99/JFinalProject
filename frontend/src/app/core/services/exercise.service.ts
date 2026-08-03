import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Exercise, ExerciseRequest } from '../models/exercise.model';

@Injectable({ providedIn: 'root' })
export class ExerciseService {
  private readonly apiUrl = '/api/v1';

  constructor(private http: HttpClient) {}

  getAllForWorkout(workoutId: number): Observable<Exercise[]> {
    return this.http.get<Exercise[]>(`${this.apiUrl}/workouts/${workoutId}/exercises`);
  }

  create(workoutId: number, request: ExerciseRequest): Observable<Exercise> {
    return this.http.post<Exercise>(`${this.apiUrl}/workouts/${workoutId}/exercises`, request);
  }

  update(id: number, request: ExerciseRequest): Observable<Exercise> {
    return this.http.put<Exercise>(`${this.apiUrl}/exercises/${id}`, request);
  }

  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/exercises/${id}`);
  }
}

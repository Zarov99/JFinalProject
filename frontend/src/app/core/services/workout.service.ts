import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Workout, WorkoutRequest } from '../models/workout.model';

@Injectable({ providedIn: 'root' })
export class WorkoutService {
  private readonly apiUrl = '/api/v1/workouts';

  constructor(private http: HttpClient) {}

  getAll(): Observable<Workout[]> {
    return this.http.get<Workout[]>(this.apiUrl);
  }

  getById(id: number): Observable<Workout> {
    return this.http.get<Workout>(`${this.apiUrl}/${id}`);
  }

  create(request: WorkoutRequest): Observable<Workout> {
    return this.http.post<Workout>(this.apiUrl, request);
  }

  update(id: number, request: WorkoutRequest): Observable<Workout> {
    return this.http.put<Workout>(`${this.apiUrl}/${id}`, request);
  }

  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }
}

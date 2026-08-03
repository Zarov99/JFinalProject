package com.fittrack.workout;

import java.time.LocalDate;

public record WorkoutResponse(
        Long id,
        String name,
        LocalDate date,
        String notes,
        int exerciseCount
) {
    public static WorkoutResponse from(Workout workout) {
        return new WorkoutResponse(
                workout.getId(),
                workout.getName(),
                workout.getDate(),
                workout.getNotes(),
                workout.getExercises().size()
        );
    }
}

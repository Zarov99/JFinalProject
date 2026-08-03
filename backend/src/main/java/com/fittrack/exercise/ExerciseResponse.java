package com.fittrack.exercise;

public record ExerciseResponse(
        Long id,
        String name,
        int sets,
        int reps,
        double weightKg,
        Long workoutId
) {
    public static ExerciseResponse from(Exercise exercise) {
        return new ExerciseResponse(
                exercise.getId(),
                exercise.getName(),
                exercise.getSets(),
                exercise.getReps(),
                exercise.getWeightKg(),
                exercise.getWorkout().getId()
        );
    }
}

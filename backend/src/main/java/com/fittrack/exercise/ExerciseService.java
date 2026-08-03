package com.fittrack.exercise;

import com.fittrack.exception.ResourceNotFoundException;
import com.fittrack.user.User;
import com.fittrack.workout.Workout;
import com.fittrack.workout.WorkoutService;
import lombok.RequiredArgsConstructor;
import org.springframework.security.access.AccessDeniedException;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
@RequiredArgsConstructor
@Transactional
public class ExerciseService {

    private final ExerciseRepository exerciseRepository;
    private final WorkoutService workoutService;

    public List<ExerciseResponse> findAllForWorkout(Long workoutId, User user) {
        Workout workout = workoutService.getOwnedWorkout(workoutId, user);
        return exerciseRepository.findAllByWorkoutId(workout.getId())
                .stream()
                .map(ExerciseResponse::from)
                .toList();
    }

    public ExerciseResponse create(Long workoutId, ExerciseRequest request, User user) {
        Workout workout = workoutService.getOwnedWorkout(workoutId, user);
        Exercise exercise = Exercise.builder()
                .name(request.name())
                .sets(request.sets())
                .reps(request.reps())
                .weightKg(request.weightKg())
                .workout(workout)
                .build();
        return ExerciseResponse.from(exerciseRepository.save(exercise));
    }

    public ExerciseResponse update(Long exerciseId, ExerciseRequest request, User user) {
        Exercise exercise = getOwnedExercise(exerciseId, user);
        exercise.setName(request.name());
        exercise.setSets(request.sets());
        exercise.setReps(request.reps());
        exercise.setWeightKg(request.weightKg());
        return ExerciseResponse.from(exercise);
    }

    public void delete(Long exerciseId, User user) {
        Exercise exercise = getOwnedExercise(exerciseId, user);
        exerciseRepository.delete(exercise);
    }

    private Exercise getOwnedExercise(Long exerciseId, User user) {
        Exercise exercise = exerciseRepository.findById(exerciseId)
                .orElseThrow(() -> new ResourceNotFoundException("Exercise not found: " + exerciseId));
        if (!exercise.getWorkout().getOwner().getId().equals(user.getId())) {
            throw new AccessDeniedException("Not the owner of this exercise");
        }
        return exercise;
    }
}

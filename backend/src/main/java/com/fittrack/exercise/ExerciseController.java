package com.fittrack.exercise;

import com.fittrack.user.User;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/v1")
@RequiredArgsConstructor
public class ExerciseController {

    private final ExerciseService exerciseService;

    @GetMapping("/workouts/{workoutId}/exercises")
    public List<ExerciseResponse> getAllForWorkout(@PathVariable Long workoutId,
                                                     @AuthenticationPrincipal User user) {
        return exerciseService.findAllForWorkout(workoutId, user);
    }

    @PostMapping("/workouts/{workoutId}/exercises")
    public ResponseEntity<ExerciseResponse> create(@PathVariable Long workoutId,
                                                     @Valid @RequestBody ExerciseRequest request,
                                                     @AuthenticationPrincipal User user) {
        return ResponseEntity.ok(exerciseService.create(workoutId, request, user));
    }

    @PutMapping("/exercises/{id}")
    public ExerciseResponse update(@PathVariable Long id, @Valid @RequestBody ExerciseRequest request,
                                    @AuthenticationPrincipal User user) {
        return exerciseService.update(id, request, user);
    }

    @DeleteMapping("/exercises/{id}")
    public ResponseEntity<Void> delete(@PathVariable Long id, @AuthenticationPrincipal User user) {
        exerciseService.delete(id, user);
        return ResponseEntity.noContent().build();
    }
}

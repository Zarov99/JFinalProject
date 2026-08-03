package com.fittrack.workout;

import com.fittrack.user.User;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/v1/workouts")
@RequiredArgsConstructor
public class WorkoutController {

    private final WorkoutService workoutService;

    @GetMapping
    public List<WorkoutResponse> getAll(@AuthenticationPrincipal User user) {
        return workoutService.findAllForUser(user);
    }

    @GetMapping("/{id}")
    public WorkoutResponse getById(@PathVariable Long id, @AuthenticationPrincipal User user) {
        return workoutService.findById(id, user);
    }

    @PostMapping
    public ResponseEntity<WorkoutResponse> create(@Valid @RequestBody WorkoutRequest request,
                                                   @AuthenticationPrincipal User user) {
        return ResponseEntity.ok(workoutService.create(request, user));
    }

    @PutMapping("/{id}")
    public WorkoutResponse update(@PathVariable Long id, @Valid @RequestBody WorkoutRequest request,
                                   @AuthenticationPrincipal User user) {
        return workoutService.update(id, request, user);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable Long id, @AuthenticationPrincipal User user) {
        workoutService.delete(id, user);
        return ResponseEntity.noContent().build();
    }
}

package com.fittrack.workout;

import com.fittrack.exception.ResourceNotFoundException;
import com.fittrack.user.User;
import lombok.RequiredArgsConstructor;
import org.springframework.security.access.AccessDeniedException;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
@RequiredArgsConstructor
@Transactional
public class WorkoutService {

    private final WorkoutRepository workoutRepository;

    public List<WorkoutResponse> findAllForUser(User user) {
        return workoutRepository.findAllByOwnerIdOrderByDateDesc(user.getId())
                .stream()
                .map(WorkoutResponse::from)
                .toList();
    }

    public WorkoutResponse findById(Long id, User user) {
        return WorkoutResponse.from(getOwnedWorkout(id, user));
    }

    public WorkoutResponse create(WorkoutRequest request, User user) {
        Workout workout = Workout.builder()
                .name(request.name())
                .date(request.date())
                .notes(request.notes())
                .owner(user)
                .build();
        return WorkoutResponse.from(workoutRepository.save(workout));
    }

    public WorkoutResponse update(Long id, WorkoutRequest request, User user) {
        Workout workout = getOwnedWorkout(id, user);
        workout.setName(request.name());
        workout.setDate(request.date());
        workout.setNotes(request.notes());
        return WorkoutResponse.from(workout);
    }

    public void delete(Long id, User user) {
        Workout workout = getOwnedWorkout(id, user);
        workoutRepository.delete(workout);
    }

    public Workout getOwnedWorkout(Long id, User user) {
        Workout workout = workoutRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Workout not found: " + id));
        if (!workout.getOwner().getId().equals(user.getId())) {
            throw new AccessDeniedException("Not the owner of this workout");
        }
        return workout;
    }
}

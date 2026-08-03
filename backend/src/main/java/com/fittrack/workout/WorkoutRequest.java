package com.fittrack.workout;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;

import java.time.LocalDate;

public record WorkoutRequest(
        @NotBlank String name,
        @NotNull LocalDate date,
        String notes
) {
}

package org.example.peopleflow.entity;

import jakarta.persistence.*;
import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.LocalDateTime;

import org.example.peopleflow.enums.EvaluationPeriod;

@Entity
@Table(name = "performance_evaluations")
public class PerformanceEvaluation {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false, length = 30)
    private EvaluationPeriod evaluationPeriod;

    @Column(nullable = false)
    private LocalDate evaluationDate;

    @Column(nullable = false)
    private Integer productivityScore;

    @Column(nullable = false)
    private Integer workQualityScore;

    @Column(nullable = false)
    private Integer teamworkScore;

    @Column(nullable = false)
    private Integer communicationScore;

    @Column(nullable = false)
    private Integer responsibilityScore;

    @Column(nullable = false)
    private Integer problemSolvingScore;

    @Column(nullable = false)
    private Integer disciplineScore;

    @Column(nullable = false, precision = 5, scale = 2)
    private BigDecimal averageScore;

    @Column(length = 500)
    private String comment;

    @Column(length = 1000)
    private String strengths;

    @Column(length = 1000)
    private String areasForImprovement;

    @Column(nullable = false)
    private LocalDate periodStartDate;

    @Column(nullable = false)
    private LocalDate periodEndDate;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "employee_id", nullable = false)
    private Employee employee;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "evaluator_id", nullable = false)
    private Employee evaluator;

    @Column(nullable = false, updatable = false)
    private LocalDateTime createdAt;

    private LocalDateTime updatedAt;

    public PerformanceEvaluation() {
    }

    @PrePersist
    protected void onCreate() {
        createdAt = LocalDateTime.now();
    }

    @PreUpdate
    protected void onUpdate() {
        updatedAt = LocalDateTime.now();
    }

    // Getter ve Setter metotları
}
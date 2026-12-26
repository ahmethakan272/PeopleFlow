 package org.example.peopleflow.entity;

import jakarta.persistence.*;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;

import org.example.peopleflow.enums.Gender;
import org.example.peopleflow.enums.EmployeeStatus;

@Entity
@Table(name = "employees")
public class Employee {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, length = 50)
    private String firstName;

    @Column(nullable = false, length = 50)
    private String lastName;

    @Column(nullable = false, unique = true, length = 11)
    private String nationalId;

    @Column(nullable = false, unique = true, length = 20)
    private String employeeNumber;

    @Column(nullable = false, unique = true, length = 100)
    private String email;

    @Column(nullable = false, length = 20)
    private String phoneNumber;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "position_id")
    private Position position;

    @Column(nullable = false)
    private LocalDate hireDate;

    private LocalDate terminationDate;

    @Column(nullable = false, length = 250)
    private String address;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private Gender gender;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private EmployeeStatus status = EmployeeStatus.ACTIVE;

    // Department relationship
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "department_id")
    private Department department;

    // Optional User account
    @OneToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "user_id", unique = true)
    private User user;

    // Department managed by this employee
    @OneToOne(mappedBy = "manager", fetch = FetchType.LAZY)
    private Department managedDepartment;

    // Leave requests
    @OneToMany(mappedBy = "employee")
    private List<LeaveRequest> leaveRequests = new ArrayList<>();

    // Payroll records
    @OneToMany(mappedBy = "employee")
    private List<Payroll> payrolls = new ArrayList<>();

    // Performance evaluations received
    @OneToMany(mappedBy = "employee")
    private List<PerformanceEvaluation> performanceEvaluations = new ArrayList<>();

    // Performance evaluations given
    @OneToMany(mappedBy = "evaluator")
    private List<PerformanceEvaluation> evaluatedPerformanceReviews = new ArrayList<>();

    // Attendance records
    @OneToMany(mappedBy = "employee")
    private List<Attendance> attendances = new ArrayList<>();

    // Assets assigned to this employee
    @OneToMany(mappedBy = "employee")
    private List<Asset> assets = new ArrayList<>();

    // Assets assigned by this employee
    @OneToMany(mappedBy = "assignedBy")
    private List<Asset> assignedAssets = new ArrayList<>();

    // Expense claims submitted by this employee
    @OneToMany(mappedBy = "employee")
    private List<ExpenseClaim> expenseClaims = new ArrayList<>();

    // Expense claims reviewed by this employee
    @OneToMany(mappedBy = "reviewer")
    private List<ExpenseClaim> reviewedExpenseClaims = new ArrayList<>();

    // Onboarding tasks belonging to this employee
    @OneToMany(mappedBy = "employee")
    private List<OnboardingTask> onboardingTasks = new ArrayList<>();

    // Onboarding tasks assigned by this employee
    @OneToMany(mappedBy = "assignedBy")
    private List<OnboardingTask> assignedOnboardingTasks = new ArrayList<>();

    // Recruitments reviewed by this employee
    @OneToMany(mappedBy = "reviewer")
    private List<Recruitment> reviewedRecruitments = new ArrayList<>();

    // Trainings attended by this employee
    @OneToMany(mappedBy = "employee")
    private List<Training> trainings = new ArrayList<>();

    @Column(nullable = false, updatable = false)
    private LocalDateTime createdAt;

    private LocalDateTime updatedAt;

    // No-args constructor
    public Employee() {
    }

    // All-args constructor
    public Employee(Long id, String firstName, String lastName,
                    String nationalId, String employeeNumber,
                    String email, String phoneNumber, Position position,
                    LocalDate hireDate, LocalDate terminationDate,
                    String address, Gender gender, EmployeeStatus status,
                    Department department, User user,
                    List<LeaveRequest> leaveRequests,
                    List<Payroll> payrolls,
                    List<PerformanceEvaluation> performanceEvaluations,
                    LocalDateTime createdAt, LocalDateTime updatedAt) {

        this.id = id;
        this.firstName = firstName;
        this.lastName = lastName;
        this.nationalId = nationalId;
        this.employeeNumber = employeeNumber;
        this.email = email;
        this.phoneNumber = phoneNumber;
        this.position = position;
        this.hireDate = hireDate;
        this.terminationDate = terminationDate;
        this.address = address;
        this.gender = gender;
        this.status = status;
        this.department = department;
        this.user = user;
        this.leaveRequests = leaveRequests;
        this.payrolls = payrolls;
        this.performanceEvaluations = performanceEvaluations;
        this.createdAt = createdAt;
        this.updatedAt = updatedAt;
    }

    @PrePersist
    protected void onCreate() {
        createdAt = LocalDateTime.now();

        if (status == null) {
            status = EmployeeStatus.ACTIVE;
        }
    }

    @PreUpdate
    protected void onUpdate() {
        updatedAt = LocalDateTime.now();
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getFirstName() {
        return firstName;
    }

    public void setFirstName(String firstName) {
        this.firstName = firstName;
    }

    public String getLastName() {
        return lastName;
    }

    public void setLastName(String lastName) {
        this.lastName = lastName;
    }

    public String getNationalId() {
        return nationalId;
    }

    public void setNationalId(String nationalId) {
        this.nationalId = nationalId;
    }

    public String getEmployeeNumber() {
        return employeeNumber;
    }

    public void setEmployeeNumber(String employeeNumber) {
        this.employeeNumber = employeeNumber;
    }

    public String getEmail() {
        return email;
    }

    public void setEmail(String email) {
        this.email = email;
    }

    public String getPhoneNumber() {
        return phoneNumber;
    }

    public void setPhoneNumber(String phoneNumber) {
        this.phoneNumber = phoneNumber;
    }

    public LocalDate getHireDate() {
        return hireDate;
    }

    public void setHireDate(LocalDate hireDate) {
        this.hireDate = hireDate;
    }

    public LocalDate getTerminationDate() {
        return terminationDate;
    }

    public void setTerminationDate(LocalDate terminationDate) {
        this.terminationDate = terminationDate;
    }

    public String getAddress() {
        return address;
    }

    public void setAddress(String address) {
        this.address = address;
    }

    public Gender getGender() {
        return gender;
    }

    public void setGender(Gender gender) {
        this.gender = gender;
    }

    public EmployeeStatus getStatus() {
        return status;
    }

    public void setStatus(EmployeeStatus status) {
        this.status = status;
    }

    public Department getDepartment() {
        return department;
    }

    public void setDepartment(Department department) {
        this.department = department;
    }

    public User getUser() {
        return user;
    }

    public void setUser(User user) {
        this.user = user;
    }

    public Department getManagedDepartment() {
        return managedDepartment;
    }

    public void setManagedDepartment(Department managedDepartment) {
        this.managedDepartment = managedDepartment;
    }

    public List<LeaveRequest> getLeaveRequests() {
        return leaveRequests;
    }

    public void setLeaveRequests(List<LeaveRequest> leaveRequests) {
        this.leaveRequests = leaveRequests;
    }

    public List<Payroll> getPayrolls() {
        return payrolls;
    }

    public void setPayrolls(List<Payroll> payrolls) {
        this.payrolls = payrolls;
    }

    public List<PerformanceEvaluation> getPerformanceEvaluations() {
        return performanceEvaluations;
    }

    public void setPerformanceEvaluations(List<PerformanceEvaluation> performanceEvaluations) {
        this.performanceEvaluations = performanceEvaluations;
    }

    public List<PerformanceEvaluation> getEvaluatedPerformanceReviews() {
        return evaluatedPerformanceReviews;
    }

    public void setEvaluatedPerformanceReviews(List<PerformanceEvaluation> evaluatedPerformanceReviews) {
        this.evaluatedPerformanceReviews = evaluatedPerformanceReviews;
    }

    public List<Attendance> getAttendances() {
        return attendances;
    }

    public void setAttendances(List<Attendance> attendances) {
        this.attendances = attendances;
    }

    public List<Asset> getAssets() {
        return assets;
    }

    public void setAssets(List<Asset> assets) {
        this.assets = assets;
    }

    public List<Asset> getAssignedAssets() {
        return assignedAssets;
    }

    public void setAssignedAssets(List<Asset> assignedAssets) {
        this.assignedAssets = assignedAssets;
    }

    public List<ExpenseClaim> getExpenseClaims() {
        return expenseClaims;
    }

    public void setExpenseClaims(List<ExpenseClaim> expenseClaims) {
        this.expenseClaims = expenseClaims;
    }

    public List<ExpenseClaim> getReviewedExpenseClaims() {
        return reviewedExpenseClaims;
    }

    public void setReviewedExpenseClaims(List<ExpenseClaim> reviewedExpenseClaims) {
        this.reviewedExpenseClaims = reviewedExpenseClaims;
    }

    public List<OnboardingTask> getOnboardingTasks() {
        return onboardingTasks;
    }

    public void setOnboardingTasks(List<OnboardingTask> onboardingTasks) {
        this.onboardingTasks = onboardingTasks;
    }

    public List<OnboardingTask> getAssignedOnboardingTasks() {
        return assignedOnboardingTasks;
    }

    public void setAssignedOnboardingTasks(List<OnboardingTask> assignedOnboardingTasks) {
        this.assignedOnboardingTasks = assignedOnboardingTasks;
    }

    public List<Recruitment> getReviewedRecruitments() {
        return reviewedRecruitments;
    }

    public void setReviewedRecruitments(List<Recruitment> reviewedRecruitments) {
        this.reviewedRecruitments = reviewedRecruitments;
    }

    public List<Training> getTrainings() {
        return trainings;
    }

    public void setTrainings(List<Training> trainings) {
        this.trainings = trainings;
    }

    public LocalDateTime getCreatedAt() {
        return createdAt;
    }

    public void setCreatedAt(LocalDateTime createdAt) {
        this.createdAt = createdAt;
    }

    public LocalDateTime getUpdatedAt() {
        return updatedAt;
    }

    public void setUpdatedAt(LocalDateTime updatedAt) {
        this.updatedAt = updatedAt;
    }

    public Position getPosition() {
        return position;
    }

    public void setPosition(Position position) {
        this.position = position;
    }
}

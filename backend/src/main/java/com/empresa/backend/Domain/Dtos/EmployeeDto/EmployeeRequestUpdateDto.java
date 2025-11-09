package com.empresa.backend.Domain.Dtos.EmployeeDto;

import com.empresa.backend.Domain.Employee;
import java.time.LocalDate;

public class EmployeeRequestUpdateDto {
    private Long id;
    private String name;
    private String cpf;
    private String role;
    private LocalDate admissionDate;
    private Double remuneration;

    // Getters e Setters
    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getName() {
        return name;
    }

    public void setName(String name) {
        this.name = name;
    }

    public String getCpf() {
        return cpf;
    }

    public void setCpf(String cpf) {
        this.cpf = cpf;
    }

    public String getRole() {
        return role;
    }

    public void setRole(String role) {
        this.role = role;
    }

    public LocalDate getAdmissionDate() {
        return admissionDate;
    }

    public void setAdmissionDate(LocalDate admissionDate) {
        this.admissionDate = admissionDate;
    }

    public Double getRemuneration() {
        return remuneration;
    }

    public void setRemuneration(Double remuneration) {
        this.remuneration = remuneration;
    }

    // Método para converter DTO em Entidade
    public Employee toEntity() {
        Employee employee = new Employee();
        employee.setId(this.id);
        employee.setName(this.name);
        employee.setCpf(this.cpf);
        employee.setRole(this.role);
        employee.setAdmissionDate(this.admissionDate);
        employee.setRemuneration(this.remuneration);
        return employee;
    }

    // Método para atualizar uma entidade existente
    public void updateEntity(Employee employee) {
        if (this.name != null) employee.setName(this.name);
        if (this.cpf != null) employee.setCpf(this.cpf);
        if (this.role != null) employee.setRole(this.role);
        if (this.admissionDate != null) employee.setAdmissionDate(this.admissionDate);
        if (this.remuneration != null) employee.setRemuneration(this.remuneration);
    }
}

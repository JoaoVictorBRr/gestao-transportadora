package com.empresa.backend.Domain.Dtos.EmployeeDto;

import com.empresa.backend.Domain.Employee;
import java.time.LocalDate;

public class EmployeeRequestCreateDto {
    private String name;
    private String cpf;
    private String role;
    private LocalDate admissionDate;
    private Double remuneration;

    // Getters e Setters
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
        employee.setName(this.name);
        employee.setCpf(this.cpf);
        employee.setRole(this.role);
        employee.setAdmissionDate(this.admissionDate);
        employee.setRemuneration(this.remuneration);
        return employee;
    }
}

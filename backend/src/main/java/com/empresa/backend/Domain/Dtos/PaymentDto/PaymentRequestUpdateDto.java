package com.empresa.backend.Domain.Dtos.PaymentDto;

import com.empresa.backend.Domain.Payment;
import com.empresa.backend.Domain.Employee;
import com.empresa.backend.Domain.Enum.PaymentType;
import java.time.LocalDateTime;

public class PaymentRequestUpdateDto {
    private Long id;
    private Double amount;
    private LocalDateTime paymentDate;
    private PaymentType paymentType;
    private Long employeeId;

    // Getters e Setters
    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public Double getAmount() {
        return amount;
    }

    public void setAmount(Double amount) {
        this.amount = amount;
    }

    public LocalDateTime getPaymentDate() {
        return paymentDate;
    }

    public void setPaymentDate(LocalDateTime paymentDate) {
        this.paymentDate = paymentDate;
    }

    public PaymentType getPaymentType() {
        return paymentType;
    }

    public void setPaymentType(PaymentType paymentType) {
        this.paymentType = paymentType;
    }

    public Long getEmployeeId() {
        return employeeId;
    }

    public void setEmployeeId(Long employeeId) {
        this.employeeId = employeeId;
    }

    // Método para converter DTO em Entidade
    public Payment toEntity() {
        Payment payment = new Payment();
        payment.setId(this.id);
        payment.setAmount(this.amount);
        payment.setPaymentDate(this.paymentDate);
        payment.setPaymentType(this.paymentType);
        
        if (this.employeeId != null) {
            Employee employee = new Employee();
            employee.setId(this.employeeId);
            payment.setEmployee(employee);
        }
        
        return payment;
    }

    // Método para atualizar uma entidade existente
    public void updateEntity(Payment payment) {
        if (this.amount != null) payment.setAmount(this.amount);
        if (this.paymentDate != null) payment.setPaymentDate(this.paymentDate);
        if (this.paymentType != null) payment.setPaymentType(this.paymentType);
        
        if (this.employeeId != null) {
            Employee employee = new Employee();
            employee.setId(this.employeeId);
            payment.setEmployee(employee);
        }
    }
}

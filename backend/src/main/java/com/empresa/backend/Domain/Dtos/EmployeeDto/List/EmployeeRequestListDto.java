package com.empresa.backend.Domain.Dtos.EmployeeDto.List;

import com.empresa.backend.Domain.Dtos.BaseDto.List.BaseRequestListDto;

public class EmployeeRequestListDto extends BaseRequestListDto{
       private String name;
    private String cpf;

    // Getters e Setters
    public String getName() { return name; }
    public void setName(String name) { this.name = name; }

    public String getCpf() { return cpf; }
    public void setCpf(String cpf) { this.cpf = cpf; }
}

package com.empresa.backend.Domain.Dtos.UserDto.List;

import com.empresa.backend.Domain.Dtos.BaseDto.List.BaseRequestListDto;

public class UserRequestListDto extends BaseRequestListDto{
    private String name;
    private String email;

    // Getters e Setters
    public String getName() { return name; }
    public void setName(String name) { this.name = name; }

    public String getEmail() { return email; }
    public void setEmail(String cpf) { this.email = email; }
}

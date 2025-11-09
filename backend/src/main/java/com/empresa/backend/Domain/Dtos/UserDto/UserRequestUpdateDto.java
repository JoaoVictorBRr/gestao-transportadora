package com.empresa.backend.Domain.Dtos.UserDto;

import com.empresa.backend.Domain.User;

public class UserRequestUpdateDto {
    private Long id;
    private String name;
    private String email;
    private String password;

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

    public String getEmail() {
        return email;
    }

    public void setEmail(String email) {
        this.email = email;
    }

    public String getPassword() {
        return password;
    }

    public void setPassword(String password) {
        this.password = password;
    }

    // Método para converter DTO em Entidade
    public User toEntity() {
        User user = new User();
        user.setId(this.id);
        user.setName(this.name);
        user.setEmail(this.email);
        if (this.password != null && !this.password.isEmpty()) {
            user.setPassword(this.password);
        }
        return user;
    }

    // Método para atualizar uma entidade existente
    public void updateEntity(User user) {
        if (this.name != null) user.setName(this.name);
        if (this.email != null) user.setEmail(this.email);
        // Só atualiza a senha se foi fornecida
        if (this.password != null && !this.password.isEmpty()) {
            user.setPassword(this.password);
        }
    }
}

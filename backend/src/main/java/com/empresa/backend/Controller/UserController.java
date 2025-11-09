package com.empresa.backend.Controller;

import com.empresa.backend.Domain.Dtos.UserDto.UserRequestCreateDto;
import com.empresa.backend.Domain.Dtos.UserDto.UserRequestUpdateDto;
import com.empresa.backend.Domain.Dtos.UserDto.List.UserRequestListDto;
import com.empresa.backend.Domain.Dtos.UserDto.List.UserResponseListDto;
import com.empresa.backend.Domain.User;
import com.empresa.backend.Domain.Interface.Service.IUserService;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/users")
@CrossOrigin(origins = "*")
public class UserController {

    private final IUserService _userService;

    public UserController(IUserService userService) {
        this._userService = userService;
    }

    // GET /api/users → retorna lista dentro do UserResponseListDto
    @GetMapping
    public UserResponseListDto getAll(UserRequestListDto request) {
        return _userService.getAllObjectsbyFilter(request);
    }

    // GET /api/users/{id} → busca usuário pelo id
    @GetMapping("/{id}")
    public User getById(@PathVariable Long id) {
        return _userService.getObjectById(id);
    }

    // POST /api/users → cria novo usuário
    @PostMapping
    public User create(@RequestBody UserRequestCreateDto request) {
        User user = request.toEntity();
        return _userService.addObject(user);
    }

    // POST /api/users/first → cria o primeiro usuário sem autenticação (apenas se não houver usuários)
    @PostMapping("/first")
    public User createFirst(@RequestBody UserRequestCreateDto request) {
        System.out.println("=== CRIANDO PRIMEIRO USUÁRIO ===");
        System.out.println("Nome: " + request.getName());
        System.out.println("Email: " + request.getEmail());
        System.out.println("Senha recebida (length): " + (request.getPassword() != null ? request.getPassword().length() : "null"));
        
        // Verifica se já existe algum usuário
        List<User> allUsers = _userService.getAllObjects();
        System.out.println("Total de usuários no banco: " + allUsers.size());
        
        if (!allUsers.isEmpty()) {
            System.out.println("❌ JÁ EXISTEM USUÁRIOS!");
            throw new RuntimeException("Já existem usuários cadastrados. Use o endpoint normal para criar novos usuários.");
        }
        
        User user = request.toEntity();
        System.out.println("Convertido para entidade - Email: " + user.getEmail());
        
        User savedUser = _userService.addObject(user);
        System.out.println("✅ Usuário criado com ID: " + savedUser.getId());
        System.out.println("Senha criptografada (primeiros 20 chars): " + savedUser.getPassword().substring(0, Math.min(20, savedUser.getPassword().length())));
        
        return savedUser;
    }

    // PUT /api/users/{id} → atualiza usuário
    @PutMapping("/{id}")
    public User update(@PathVariable Long id, @RequestBody UserRequestUpdateDto request) {
        request.setId(id);
        User user = request.toEntity();
        return _userService.updateObject(user);
    }

    // DELETE /api/users/{id} → remove usuário
    @DeleteMapping("/{id}")
    public void delete(@PathVariable Long id) {
        _userService.deleteObjectById(id);
    }
}
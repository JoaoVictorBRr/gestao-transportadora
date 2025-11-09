package com.empresa.backend.Services;

import com.empresa.backend.Domain.Dtos.UserDto.List.UserRequestListDto;
import com.empresa.backend.Domain.Dtos.UserDto.List.UserResponseListDto;
import com.empresa.backend.Domain.Interface.Repository.IUserRepository;
import com.empresa.backend.Domain.Interface.Service.IUserService;
import com.empresa.backend.Domain.User;
import org.springframework.data.domain.Example;
import org.springframework.data.domain.ExampleMatcher;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Sort;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.List;

@Service
public class UserService implements IUserService {

    private final IUserRepository _userRepository;
    private final PasswordEncoder passwordEncoder;

    public UserService(IUserRepository userRepository, PasswordEncoder passwordEncoder) {
        _userRepository = userRepository;
        this.passwordEncoder = passwordEncoder;
    }

    @Override
    public User addObject(User entity) {
        System.out.println("=== UserService.addObject ===");
        System.out.println("Recebido - Nome: " + entity.getName());
        System.out.println("Recebido - Email: " + entity.getEmail());
        System.out.println("Recebido - Senha (length): " + (entity.getPassword() != null ? entity.getPassword().length() : "null"));
        
        List<String> errors = validate(entity);
        if (!errors.isEmpty()) {
            System.out.println("❌ ERROS DE VALIDAÇÃO: " + String.join(", ", errors));
            throw new RuntimeException(String.join(", ", errors));
        }
        
        // Criptografa a senha antes de salvar
        if (entity.getPassword() != null && !entity.getPassword().isEmpty()) {
            String senhaOriginal = entity.getPassword();
            entity.setPassword(passwordEncoder.encode(entity.getPassword()));
            System.out.println("✅ Senha criptografada!");
            System.out.println("Antes: " + senhaOriginal);
            System.out.println("Depois (primeiros 30 chars): " + entity.getPassword().substring(0, Math.min(30, entity.getPassword().length())));
        }
        
        User saved = _userRepository.save(entity);
        System.out.println("✅ Usuário salvo no banco com ID: " + saved.getId());
        return saved;
    }

    @Override
    public User updateObject(User entity) {
        List<String> errors = validate(entity);
        if (!errors.isEmpty()) {
            throw new RuntimeException(String.join(", ", errors));
        }
        
        // Se a senha foi fornecida e não está vazia, criptografa
        // Se não foi fornecida, mantém a senha existente
        if (entity.getPassword() != null && !entity.getPassword().isEmpty()) {
            entity.setPassword(passwordEncoder.encode(entity.getPassword()));
        } else {
            // Busca a senha existente
            User existing = _userRepository.findById(entity.getId()).orElse(null);
            if (existing != null) {
                entity.setPassword(existing.getPassword());
            }
        }
        
        return _userRepository.save(entity);
    }

    @Override
    public List<User> getAllObjects() {
        return _userRepository.findAll();
    }

    @Override
    public User getObjectById(long id) {
        return _userRepository.findById(id).orElse(null);
    }

    @Override
    public void deleteObjectById(long id) {
        _userRepository.deleteById(id);
    }

    @Override
    public UserResponseListDto getAllObjectsbyFilter(UserRequestListDto request) {
        UserResponseListDto response = new UserResponseListDto();
        User probe = new User();

        if (request.getName() != null) probe.setName(request.getName());
        if (request.getEmail() != null) probe.setEmail(request.getEmail());

        ExampleMatcher matcher = ExampleMatcher.matching()
                .withIgnoreCase()
                .withStringMatcher(ExampleMatcher.StringMatcher.CONTAINING);

        Example<User> example = Example.of(probe, matcher);

        Sort sort = Sort.unsorted();
        if (request.getSortBy() != null && !request.getSortBy().isEmpty()) {
            sort = "desc".equalsIgnoreCase(request.getSortDirection())
                    ? Sort.by(request.getSortBy()).descending()
                    : Sort.by(request.getSortBy()).ascending();
        }

        int length = request.getLength() > 0 ? request.getLength() : 10;
        int start = request.getStart() >= 0 ? request.getStart() : 0;

        PageRequest pageable = PageRequest.of(start / length, length, sort);
        var page = _userRepository.findAll(example, pageable);

        response.setData(page.getContent());
        response.setRecordsTotal((int) _userRepository.count());
        response.setRecordsFiltered((int) page.getTotalElements());
        response.setDraw(request.getDraw());

        return response;
    }

    private List<String> validate(User entity) {
        if (entity == null) throw new IllegalArgumentException("User cannot be null");

        List<String> errors = new ArrayList<>();

        if (entity.getName() == null || entity.getName().trim().isEmpty()) {
            errors.add("Nome é obrigatório.");
        }

        if (entity.getEmail() == null || entity.getEmail().trim().isEmpty()) {
            errors.add("Email é obrigatório.");
        }

        var existing = _userRepository.findAllByEmail(entity.getEmail());
        if (existing.stream().anyMatch(t -> !Long.valueOf(t.getId()).equals(entity.getId()))) {
            errors.add("Email já cadastrado para outro usuário.");
        }

        return errors;
    }

    @Override
    public List<User> findAllByEmail(String email) {
        return _userRepository.findAllByEmail(email);
    }

    @Override
    public User findByEmail(String email) {
        return _userRepository.findByEmail(email);   
    }
}
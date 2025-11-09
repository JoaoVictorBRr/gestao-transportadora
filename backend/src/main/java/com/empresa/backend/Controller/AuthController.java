package com.empresa.backend.Controller;

import com.empresa.backend.Domain.Interface.Repository.IUserRepository;
import com.empresa.backend.Domain.User;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.Map;

@RestController
@RequestMapping("/api/auth")
@CrossOrigin(origins = "http://localhost:5173", allowCredentials = "true")
public class AuthController {

    private final IUserRepository userRepository;
    private final PasswordEncoder passwordEncoder;

    public AuthController(IUserRepository userRepository, PasswordEncoder passwordEncoder) {
        this.userRepository = userRepository;
        this.passwordEncoder = passwordEncoder;
    }

    @GetMapping("/check")
    public Map<String, Object> checkAuth() {
        Map<String, Object> response = new HashMap<>();
        Authentication auth = SecurityContextHolder.getContext().getAuthentication();
        
        if (auth != null && auth.isAuthenticated() && !auth.getName().equals("anonymousUser")) {
            response.put("authenticated", true);
            response.put("username", auth.getName());
            
            // Busca o usuário do banco para retornar informações completas
            User user = userRepository.findByEmail(auth.getName());
            if (user != null) {
                response.put("name", user.getName());
                response.put("email", user.getEmail());
                response.put("id", user.getId());
            }
        } else {
            response.put("authenticated", false);
        }
        
        return response;
    }

    // Endpoint de debug para verificar usuários e testar senha
    @GetMapping("/debug/users")
    public Map<String, Object> debugUsers() {
        Map<String, Object> response = new HashMap<>();
        var users = userRepository.findAll();
        response.put("total", users.size());
        response.put("users", users.stream().map(u -> {
            Map<String, Object> userInfo = new HashMap<>();
            userInfo.put("id", u.getId());
            userInfo.put("name", u.getName());
            userInfo.put("email", u.getEmail());
            userInfo.put("passwordStartsWith", u.getPassword().substring(0, Math.min(10, u.getPassword().length())));
            userInfo.put("isBCrypt", u.getPassword().startsWith("$2a$") || u.getPassword().startsWith("$2b$"));
            return userInfo;
        }).toList());
        return response;
    }

    // Endpoint de debug para testar senha
    @PostMapping("/debug/test-password")
    public Map<String, Object> testPassword(@RequestBody Map<String, String> request) {
        String email = request.get("email");
        String password = request.get("password");
        
        Map<String, Object> response = new HashMap<>();
        User user = userRepository.findByEmail(email);
        
        if (user == null) {
            response.put("found", false);
            response.put("message", "Usuário não encontrado");
        } else {
            response.put("found", true);
            response.put("email", user.getEmail());
            response.put("passwordMatch", passwordEncoder.matches(password, user.getPassword()));
            response.put("storedPasswordStart", user.getPassword().substring(0, Math.min(15, user.getPassword().length())));
            response.put("isBCryptFormat", user.getPassword().startsWith("$2a$") || user.getPassword().startsWith("$2b$"));
        }
        
        return response;
    }
}

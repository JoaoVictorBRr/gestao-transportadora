package com.empresa.backend.Services;

import com.empresa.backend.Domain.User;
import com.empresa.backend.Domain.Interface.Repository.IUserRepository;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.stereotype.Service;

import java.util.ArrayList;

@Service
public class CustomUserDetailsService implements UserDetailsService {

    private final IUserRepository userRepository;

    public CustomUserDetailsService(IUserRepository userRepository) {
        this.userRepository = userRepository;
    }

    @Override
    public UserDetails loadUserByUsername(String username) throws UsernameNotFoundException {
        System.out.println("=== TENTANDO LOGIN ===");
        System.out.println("Username/Email recebido: [" + username + "]");
        
        // O username na verdade é o email do usuário
        User user = userRepository.findByEmail(username);
        
        if (user == null) {
            System.out.println("❌ USUÁRIO NÃO ENCONTRADO COM EMAIL: [" + username + "]");
            throw new UsernameNotFoundException("Usuário não encontrado com email: " + username);
        }

        System.out.println("✅ Usuário encontrado: " + user.getName());
        System.out.println("Email do usuário: " + user.getEmail());
        System.out.println("Senha no banco (primeiros 20 caracteres): " + user.getPassword().substring(0, Math.min(20, user.getPassword().length())));
        System.out.println("Senha começa com $2a$ ou $2b$? " + (user.getPassword().startsWith("$2a$") || user.getPassword().startsWith("$2b$")));

        return org.springframework.security.core.userdetails.User.builder()
                .username(user.getEmail())
                .password(user.getPassword())
                .roles("USER")
                .build();
    }
}

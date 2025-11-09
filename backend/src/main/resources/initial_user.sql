-- Script para criar usuário inicial no banco de dados
-- Email: admin@sistema.com
-- Senha: admin123 (será criptografada quando cadastrada pelo sistema)

-- Nota: Este script é apenas um exemplo.
-- Para criar o primeiro usuário, você pode:
-- 1. Usar a tela de cadastro de usuários (sem autenticação inicial)
-- 2. Ou inserir diretamente no banco com senha criptografada

-- Exemplo de insert com senha já criptografada (BCrypt de "admin123"):
-- INSERT INTO user (name, email, password) VALUES 
-- ('Administrador', 'admin@sistema.com', '$2a$10$dXJ3SW6G7P50lGmMkkmwe.20cQQubK3.HZWzG3YB1tlRy.fqvM/BG');

-- Para criar o primeiro usuário através da aplicação:
-- 1. Desabilite temporariamente a autenticação no endpoint POST /api/users
-- 2. Crie o usuário via tela ou Postman
-- 3. Reabilite a autenticação

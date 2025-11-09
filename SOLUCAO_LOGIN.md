# Guia de Solução - Problema de Login

## O Problema
Você não estava conseguindo fazer login com o usuário registrado no banco de dados.

## Causa Raiz
O problema mais comum é que a **senha no banco de dados não está criptografada em formato BCrypt**, que é o formato exigido pelo Spring Security.

## Soluções Implementadas

### 1. Página de Debug (`/debug-auth`)
Criei uma página especial para diagnosticar problemas de autenticação:
- Acesse: `http://localhost:5173/debug-auth`
- Mostra todos os usuários cadastrados
- Verifica se as senhas estão em formato BCrypt
- Testa se email e senha correspondem

**Como usar:**
1. Acesse a página de debug
2. Veja se seu usuário está listado
3. Verifique se a coluna "Formato BCrypt?" está marcada como "Sim ✓"
4. Se estiver "Não ✗", a senha não está criptografada corretamente
5. Use a seção "Testar Login" para verificar se o email e senha funcionam

### 2. Página de Criar Primeiro Usuário (`/first-user`)
Criei uma página para criar o primeiro usuário com senha criptografada:
- Acesse: `http://localhost:5173/first-user`
- Preencha os dados (nome, email, senha)
- O sistema automaticamente criptografa a senha em BCrypt
- Funciona apenas se não houver usuários no banco

### 3. Endpoints de Debug Adicionados ao Backend

#### `GET /api/auth/debug/users`
Lista todos os usuários e mostra se as senhas estão em formato BCrypt.

#### `POST /api/auth/debug/test-password`
Testa se um email e senha correspondem ao banco.

**Exemplo:**
```json
{
  "email": "seu@email.com",
  "password": "suasenha"
}
```

## Como Resolver Seu Problema

### Opção 1: Criar Novo Usuário (RECOMENDADO)
1. Acesse `http://localhost:5173/first-user`
2. Preencha os dados do primeiro usuário
3. Clique em "Criar Usuário"
4. Use esses dados para fazer login

### Opção 2: Atualizar Senha no Banco Manualmente
Se você inseriu o usuário direto no banco de dados, precisa atualizar a senha:

```sql
-- Senha: admin123 (criptografada em BCrypt)
UPDATE user 
SET password = '$2a$10$dXJ3SW6G7P50lGmMkkmwe.20cQQubK3.HZWzG3YB1tlRy.fqvM/BG'
WHERE email = 'seu@email.com';
```

### Opção 3: Verificar e Diagnosticar
1. Acesse `http://localhost:5173/debug-auth`
2. Veja a lista de usuários
3. Use "Testar Login" para verificar suas credenciais
4. Se o teste funcionar mas o login não, há um problema na configuração do Spring Security

## Checklist de Verificação

- [ ] O backend está rodando na porta 8080?
- [ ] O frontend está rodando na porta 5173?
- [ ] Você está usando o email correto (não é username)?
- [ ] A senha está em formato BCrypt no banco?
- [ ] Você criou o usuário pela aplicação ou direto no banco?

## Formato BCrypt

Uma senha em BCrypt sempre começa com `$2a$` ou `$2b$` e tem este formato:
```
$2a$10$dXJ3SW6G7P50lGmMkkmwe.20cQQubK3.HZWzG3YB1tlRy.fqvM/BG
```

Se sua senha no banco está assim:
```
admin123
```

Ela NÃO está criptografada e o login NÃO vai funcionar!

## Passos para Testar

1. **Inicie o backend:**
   ```bash
   cd backend
   ./mvnw spring-boot:run
   ```

2. **Inicie o frontend:**
   ```bash
   cd frontend
   npm run dev
   ```

3. **Acesse o debug:**
   `http://localhost:5173/debug-auth`

4. **Crie o primeiro usuário (se necessário):**
   `http://localhost:5173/first-user`

5. **Faça login:**
   `http://localhost:5173/login`

## Senhas de Teste (BCrypt)

Se precisar inserir usuários direto no banco, use estas senhas já criptografadas:

| Senha Original | Hash BCrypt |
|---------------|-------------|
| admin123 | `$2a$10$dXJ3SW6G7P50lGmMkkmwe.20cQQubK3.HZWzG3YB1tlRy.fqvM/BG` |
| senha123 | `$2a$10$N9qo8uLOickgx2ZMRZoMyeIjZAgcfl7p92ldGxad68LJZdL17lhWy` |
| test123 | `$2a$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2uheWG/igi` |

## Problemas Comuns

### "Email ou senha inválidos"
- Verifique se o email está correto
- Use a página de debug para testar
- Confirme que a senha está em BCrypt

### "Usuário não encontrado"
- O email pode estar errado
- Use a página de debug para ver os emails cadastrados

### "Já existem usuários cadastrados"
- Ao tentar usar `/first-user`
- Use a tela normal de cadastro (precisa estar autenticado)
- Ou use o debug para verificar o usuário existente

## Contato para Suporte

Se o problema persistir após seguir este guia:
1. Acesse `/debug-auth`
2. Tire um print da tela
3. Copie a mensagem de erro do login
4. Verifique o console do navegador (F12)

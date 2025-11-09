# Sistema de Gestão de Caminhões - Autenticação

## Credenciais de Acesso

O sistema utiliza Spring Security com autenticação baseada em sessão.

### Usuários Disponíveis

#### Administrador

- **Usuário:** `admin`
- **Senha:** `admin123`
- **Roles:** USER, ADMIN

#### Usuário Comum

- **Usuário:** `user`
- **Senha:** `user123`
- **Roles:** USER

## Como Funciona

### Backend (Spring Security)

- Autenticação baseada em sessão (JSESSIONID cookie)
- Endpoints de autenticação em `/api/auth/`
  - `POST /api/auth/login` - Fazer login
  - `POST /api/auth/logout` - Fazer logout
  - `GET /api/auth/check` - Verificar autenticação
- Todos os outros endpoints requerem autenticação
- CORS configurado para aceitar credenciais do frontend (localhost:5173)

### Frontend (React)

- Login com formulário que envia credenciais via POST
- Cookies de sessão são mantidos automaticamente pelo navegador
- Axios configurado com `withCredentials: true` para enviar cookies em todas as requisições
- Interceptor que redireciona para login em caso de erro 401

## Configuração

### Backend

A configuração está em `SecurityConfig.java`:

- Password encoder: BCrypt
- Sessão com limite de 1 sessão por usuário
- CORS habilitado para localhost:5173

### Frontend

Configuração do axios em `axiosConfig.js`:

- `withCredentials: true` habilitado globalmente
- Interceptor para tratamento de erros 401

## Executar o Sistema

### Backend

```bash
cd backend
mvn spring-boot:run
```

### Frontend

```bash
cd frontend
npm run dev
```

Acesse: http://localhost:5173

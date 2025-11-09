import React, { useState, useEffect } from 'react';
import axios from '../services/axiosConfig';
import 'bootstrap/dist/css/bootstrap.min.css';

const DebugAuth = () => {
  const [users, setUsers] = useState([]);
  const [testEmail, setTestEmail] = useState('');
  const [testPassword, setTestPassword] = useState('');
  const [testResult, setTestResult] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    loadUsers();
  }, []);

  const loadUsers = async () => {
    try {
      const response = await axios.get('http://localhost:8080/api/auth/debug/users');
      setUsers(response.data.users || []);
    } catch (error) {
      console.error('Erro ao carregar usuários:', error);
    }
  };

  const testPasswordMatch = async () => {
    setLoading(true);
    setTestResult(null);
    try {
      const response = await axios.post('http://localhost:8080/api/auth/debug/test-password', {
        email: testEmail,
        password: testPassword
      });
      setTestResult(response.data);
    } catch (error) {
      console.error('Erro ao testar senha:', error);
      setTestResult({ error: 'Erro ao testar senha' });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container mt-5">
      <h2 className="mb-4">Debug - Autenticação</h2>
      
      <div className="card mb-4">
        <div className="card-header bg-primary text-white">
          <h5 className="mb-0">Usuários Cadastrados</h5>
        </div>
        <div className="card-body">
          <div className="table-responsive">
            <table className="table table-striped">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Nome</th>
                  <th>Email</th>
                  <th>Senha (início)</th>
                  <th>Formato BCrypt?</th>
                </tr>
              </thead>
              <tbody>
                {users.map(user => (
                  <tr key={user.id}>
                    <td>{user.id}</td>
                    <td>{user.name}</td>
                    <td>{user.email}</td>
                    <td><code>{user.passwordStartsWith}...</code></td>
                    <td>
                      {user.isBCrypt ? (
                        <span className="badge bg-success">Sim ✓</span>
                      ) : (
                        <span className="badge bg-danger">Não ✗</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            {users.length === 0 && (
              <p className="text-center text-muted">Nenhum usuário cadastrado</p>
            )}
          </div>
        </div>
      </div>

      <div className="card">
        <div className="card-header bg-success text-white">
          <h5 className="mb-0">Testar Login</h5>
        </div>
        <div className="card-body">
          <div className="mb-3">
            <label className="form-label">Email</label>
            <input
              type="email"
              className="form-control"
              value={testEmail}
              onChange={(e) => setTestEmail(e.target.value)}
              placeholder="Digite o email"
            />
          </div>
          <div className="mb-3">
            <label className="form-label">Senha</label>
            <input
              type="password"
              className="form-control"
              value={testPassword}
              onChange={(e) => setTestPassword(e.target.value)}
              placeholder="Digite a senha"
            />
          </div>
          <button 
            className="btn btn-success"
            onClick={testPasswordMatch}
            disabled={loading || !testEmail || !testPassword}
          >
            {loading ? 'Testando...' : 'Testar Senha'}
          </button>

          {testResult && (
            <div className={`alert mt-3 ${testResult.error ? 'alert-danger' : testResult.found ? 'alert-info' : 'alert-warning'}`}>
              {testResult.error ? (
                <p>{testResult.error}</p>
              ) : testResult.found ? (
                <>
                  <p><strong>Usuário encontrado:</strong> {testResult.email}</p>
                  <p><strong>Senha armazenada (início):</strong> <code>{testResult.storedPasswordStart}...</code></p>
                  <p><strong>Formato BCrypt:</strong> {testResult.isBCryptFormat ? '✓ Sim' : '✗ Não'}</p>
                  <p className="mb-0">
                    <strong>Senha corresponde:</strong>{' '}
                    {testResult.passwordMatch ? (
                      <span className="badge bg-success">✓ SIM - Login deveria funcionar!</span>
                    ) : (
                      <span className="badge bg-danger">✗ NÃO - Senha incorreta ou não criptografada corretamente</span>
                    )}
                  </p>
                </>
              ) : (
                <p>{testResult.message}</p>
              )}
            </div>
          )}
        </div>
      </div>

      <div className="alert alert-warning mt-4">
        <h6>⚠️ Importante:</h6>
        <ul className="mb-0">
          <li>Se a senha não está em formato BCrypt, o usuário foi inserido direto no banco sem criptografia</li>
          <li>Use a tela de cadastro ou o endpoint <code>POST /api/users/first</code> para criar usuários com senha criptografada</li>
          <li>Se precisar inserir direto no banco, use: <code>$2a$10$dXJ3SW6G7P50lGmMkkmwe.20cQQubK3.HZWzG3YB1tlRy.fqvM/BG</code> (senha: admin123)</li>
        </ul>
      </div>
    </div>
  );
};

export default DebugAuth;

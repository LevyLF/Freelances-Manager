const jwt = require('jsonwebtoken');
const authConfig = require('../config/auth'); // <--- Importa a mesma config

module.exports = (req, res, next) => {
  const authHeader = req.headers.authorization;

  // LOG 1: Verificar se o header chegou
  if (!authHeader) {
    console.log("⛔ Bloqueado: Sem header de autorização");
    return res.status(401).json({ error: 'Token não fornecido' });
  }

  // O formato deve ser "Bearer <token>"
  const parts = authHeader.split(' ');
  
  if (parts.length !== 2) {
    console.log("⛔ Bloqueado: Erro no formato do Token");
    return res.status(401).json({ error: 'Erro no Token' });
  }

  const [scheme, token] = parts;

  if (!/^Bearer$/i.test(scheme)) {
    console.log("⛔ Bloqueado: Token mal formatado (Falta Bearer)");
    return res.status(401).json({ error: 'Token mal formatado' });
  }

  try {
    const decoded = jwt.verify(token, authConfig.secret);
    
    // LOG 2: Sucesso!
    console.log(`✅ Acesso liberado para usuário ID: ${decoded.id}`);
    
    req.userId = decoded.id;
    return next();
  } catch (err) {
    // LOG 3: Erro na validação
    console.log("⛔ Bloqueado: Token inválido ou expirado. Erro:", err.message);
    return res.status(401).json({ error: 'Token inválido' });
  }
};
const User = require('../models/User');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const authConfig = require('../config/auth'); // <--- Importa a config

module.exports = {
  async register(req, res) {
    try {
      const { email, password } = req.body;
      if (await User.findOne({ where: { email } })) {
        return res.status(400).json({ error: 'E-mail já cadastrado.' });
      }
      const hashedPassword = await bcrypt.hash(password, 10);
      const user = await User.create({ email, password: hashedPassword });
      return res.json({ id: user.id, email: user.email });
    } catch (error) {
      return res.status(500).json({ error: 'Erro ao registrar.' });
    }
  },

  async login(req, res) {
    try {
      const { email, password } = req.body;
      const user = await User.findOne({ where: { email } });
      
      if (!user || !await bcrypt.compare(password, user.password)) {
        return res.status(400).json({ error: 'Usuário ou senha incorretos.' });
      }

      // Gera o token usando a chave centralizada
      const token = jwt.sign({ id: user.id }, authConfig.secret, { 
        expiresIn: authConfig.expiresIn 
      });

      return res.json({ token, email: user.email });
    } catch (error) {
      return res.status(500).json({ error: 'Erro no login.' });
    }
  }
};
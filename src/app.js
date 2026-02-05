const express = require('express');
const cors = require('cors');
const database = require('./config/database');
const routes = require('./routes'); // Importa o arquivo de rotas

const app = express();

app.use(cors()); 
app.use(express.json()); 

app.use(express.static('public'));

app.use(routes);

const PORT = process.env.PORT || 3000;

database.sync({ force: false }) // force: false garante que não apague os dados ao reiniciar
  .then(() => {
    console.log('📦 Banco de dados conectado e sincronizado!');
    app.listen(PORT, () => {
      console.log(`🔥 Servidor rodando na porta ${PORT}`);
      console.log(`🌐 Acesse o App em: http://localhost:${PORT}`);
    });
  })
  .catch((error) => {
    console.error('Erro ao conectar no banco:', error);
  });
const express = require('express');
const ProjectController = require('./controllers/ProjectController');
const AuthController = require('./controllers/AuthController');
const authMiddleware = require('./middlewares/auth'); // O nosso segurança

const routes = express.Router();

// ROTAS PÚBLICAS 
routes.post('/register', AuthController.register); // Criar conta
routes.post('/login', AuthController.login);       // Entrar

//  ROTAS PROTEGIDAS 
// Tudo que estiver abaixo dessa linha passa pelo "segurança"
routes.use(authMiddleware);

routes.post('/projects', ProjectController.store);
routes.get('/projects', ProjectController.index);
routes.put('/projects/:id', ProjectController.update);
routes.delete('/projects/:id', ProjectController.delete);

module.exports = routes;
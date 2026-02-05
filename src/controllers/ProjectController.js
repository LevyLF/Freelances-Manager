const Project = require('../models/Project');

module.exports = {
  async store(req, res) {
    try {
      const { clientName, title, value, dueDate } = req.body;
      const userId = req.userId; //  Pegamos o ID do token de login

      if (!clientName || !title || !value) {
        return res.status(400).json({ error: 'Preencha os campos obrigatórios.' });
      }

      const project = await Project.create({ 
        userId, 
        clientName, 
        title, 
        value, 
        dueDate 
      });

      return res.status(201).json(project);
    } catch (error) {
      console.error(error);
      return res.status(500).json({ error: 'Erro interno.' });
    }
  },

  // Listar APENAS os projetos do usuário logado
  async index(req, res) {
    try {
      const projects = await Project.findAll({
        where: { userId: req.userId }, 
        order: [['createdAt', 'DESC']]
      });
      return res.json(projects);
    } catch (error) {
      return res.status(500).json({ error: 'Erro ao buscar projetos.' });
    }
  },

  // Atualizar (Só se o projeto for do usuário)
  async update(req, res) {
    try {
      const { id } = req.params;
      const { clientName, title, value, status, dueDate } = req.body;

      // Busca projeto pelo ID E pelo Dono
      const project = await Project.findOne({ 
        where: { id, userId: req.userId } 
      });

      if (!project) {
        return res.status(404).json({ error: 'Projeto não encontrado ou acesso negado.' });
      }

      project.clientName = clientName || project.clientName;
      project.title = title || project.title;
      project.value = value || project.value;
      project.status = status || project.status;
      project.dueDate = dueDate || project.dueDate;

      await project.save();

      return res.json(project);
    } catch (error) {
      return res.status(500).json({ error: 'Erro ao atualizar.' });
    }
  },

  // Deletar 
  async delete(req, res) {
    try {
      const { id } = req.params;

      // Garante que só deleta se for dono
      const rowsDeleted = await Project.destroy({ 
        where: { id, userId: req.userId } 
      });

      if (rowsDeleted === 0) {
        return res.status(404).json({ error: 'Projeto não encontrado ou acesso negado.' });
      }

      return res.status(204).send();
    } catch (error) {
      return res.status(500).json({ error: 'Erro ao deletar.' });
    }
  }
};
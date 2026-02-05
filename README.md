# 🚀 Top Frelas

> Um sistema SaaS completo para gestão de projetos, pagamentos e prazos para freelancers.

![Node.js](https://img.shields.io/badge/Backend-Node.js-green)
![Frontend](https://img.shields.io/badge/Frontend-HTML%2FCSS%2FJS-blue)

---

## 💻 Sobre o Projeto

O **Top Frelas** é uma aplicação Fullstack desenvolvida para ajudar profissionais autônomos a organizarem suas demandas financeiras. O sistema permite o cadastro de usuários, gestão segura de projetos com isolamento de dados e visualização financeira em tempo real.

O projeto foi construído utilizando **Node.js** no backend com arquitetura MVC e **Vanilla JavaScript** no frontend, focando em performance e conceitos sólidos de desenvolvimento web.

---

### 🌐 **Acesse o Projeto Online: **
### 👉 [https://top-frelas.onrender.com/](https://top-frelas.onrender.com/)

---

## ✨ Funcionalidades

### 🔐 Autenticação & Segurança
- **Login e Cadastro** de usuários com criptografia de senha (Bcrypt).
- **Autenticação via JWT** (JSON Web Token).
- **Isolamento de Dados:** Cada usuário vê apenas os seus próprios projetos.
- Proteção de rotas no Backend via Middleware.

### 📊 Gestão de Projetos
- **CRUD Completo:** Criar, Listar, Atualizar (Status) e Deletar projetos.
- **Dashboard Financeiro:** Cálculo automático de valores "Recebidos" vs "Pendentes".
- **Gestão de Prazos:** Badges visuais que alertam sobre projetos atrasados, que vencem hoje ou no futuro.

### 🎨 Interface & UX
- **Modo Escuro (Dark Mode)** com persistência de preferência do usuário.
- **Design Responsivo** (Mobile First) com estilo Soft UI.
- **Filtros Dinâmicos:** Busca por texto e filtros rápidos (Todos/Pendentes/Pagos).
- **Botão WhatsApp:** Gera link automático para cobrança do cliente.

### 📂 Extras
- **Exportação Excel:** Relatório completo dos projetos em `.xlsx`.

---

## 🛠️ Tecnologias Utilizadas

### Backend
- **Node.js** & **Express**
- **Sequelize** (ORM)
- **SQLite** (Banco de dados SQL)
- **JSON Web Token (JWT)**
- **BcryptJS**

### Frontend
- **HTML5 & CSS3** (CSS Variables, Flexbox, Grid)
- **JavaScript (ES6+)** (Fetch API, DOM Manipulation)
- **SheetJS** (Biblioteca para Excel)
- **Phosphor Icons** (Ícones)

---

## 🚀 Como rodar o projeto localmente

### Pré-requisitos
Certifique-se de ter o **Node.js** e o **Git** instalados em sua máquina.

### Passo a Passo

1. **Clone o repositório**
   ```bash
   git clone https://github.com/LevyLF/Freelances-Manager.git
   cd freelancer-manager-api
   npm start

# Restaurante Trem Bão

## Sobre o projeto

Sistema web de gerenciamento de reservas para o
Restaurante Trem Bão, desenvolvido como projeto
acadêmico da disciplina de Front-end.

O objetivo é facilitar o processo de reservas de mesas,
permitindo que os clientes realizem solicitações online
e que os administradores gerenciem os recursos do restaurante.

## Funcionalidades

### Cliente

- Cadastro e autenticação.
- Consulta de ambientes e mesas.
- Filtro de mesas disponíveis.
- Realização de reservas.
- Consulta e cancelamento das próprias reservas.
- Avaliação de experiências concluídas.

### Administrador

- Gerenciamento de ambientes.
- Gerenciamento de mesas.
- Consulta de todas as reservas.
- Confirmação, cancelamento e conclusão de reservas.
- Visualização das avaliações dos clientes.

## Tecnologias utilizadas

### Front-end

- HTML5
- CSS3
- JavaScript
- React
- Vite
- React Router DOM
- TanStack Query

### Backend

- Node.js
- Express
- JSON Web Token (JWT)
- Bcrypt.js
- MySQL2
- Dotenv
- CORS

### Banco de dados

- MySQL

### Versionamento

- Git
- GitHub

## Arquitetura

O projeto utiliza uma arquitetura cliente-servidor.

O Front-end é responsável pela interface e interação
com o usuário. O Backend disponibiliza uma API REST,
realiza validações, controla permissões e acessa
o banco de dados MySQL.

## Entidades do banco de dados

- Perfis
- Usuários
- Ambientes
- Mesas
- Reservas
- Avaliações

## Segurança

- Autenticação utilizando JWT.
- Senhas protegidas com hash Bcrypt.
- Rotas protegidas.
- Controle de acesso por perfil.
- Consultas SQL parametrizadas.
- Variáveis de ambiente para credenciais.
- Restrição contra reservas duplicadas.

## Como executar o projeto

### Pré-requisitos

- Node.js
- NPM
- MySQL
- Git

### Banco de dados

Execute o arquivo backend/database/schema.sql
no MySQL para criar a estrutura inicial.

Em um banco novo, execute também
backend/database/reservas.sql uma única vez
para adicionar a restrição contra reservas duplicadas.

### Backend

Entre na pasta backend:

```bash
cd backend
npm install
```

Crie um arquivo .env utilizando o .env.example
como referência.

Configure as credenciais do MySQL e o JWT_SECRET.

Execute:

```bash
npm run dev
```

O Backend estará disponível em:

http://localhost:3000

### Front-end

Em outro terminal, entre na pasta frontend:

```bash
cd frontend
npm install
npm run dev
```

O Front-end estará disponível normalmente em:

http://localhost:5173

## Estrutura do projeto

```text
sistema-reservas/
├── backend/
│   ├── database/
│   └── src/
│       ├── config/
│       ├── controllers/
│       ├── middlewares/
│       ├── routes/
│       └── server.js
├── frontend/
│   └── src/
│       ├── components/
│       ├── contexts/
│       ├── pages/
│       ├── routes/
│       ├── services/
│       ├── App.jsx
│       └── main.jsx
├── .gitignore
└── README.md
```

## Conceitos aplicados

- Componentização
- Props
- State
- Hooks
- Eventos
- Formulários controlados
- Renderização condicional
- Renderização de listas
- Navegação entre páginas
- Consumo de API REST
- CRUD
- Autenticação e autorização
- Persistência de dados
- Gerenciamento de cache
- Responsividade

## Autor

Mateus Moreira Lopes

Projeto acadêmico da disciplina de Front-end.

## Aplicação publicada

O sistema está disponível online e pode ser acessado pelos seguintes links:

- [Acessar o Restaurante Trem Bão](https://restaurante-trem-bao-frontend.vercel.app)
- [Acessar a API do sistema](https://sistema-reservas-production-44040725.up.railway.app)
- [Repositório no GitHub](https://github.com/mateusm2103-code/sistema-reservas)

### Hospedagem

- **Frontend:** Vercel
- **Backend:** Railway
- **Banco de dados MySQL:** Railway

A aplicação utiliza um banco de dados persistente na nuvem, permitindo seu funcionamento sem a necessidade de executar os servidores localmente.

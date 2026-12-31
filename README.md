# Rota Otimizada API

API REST desenvolvida em **TypeScript** e **Node.js** para cadastro de pontos de entrega e cálculo de rotas otimizadas utilizando a heurística do **Vizinho Mais Próximo (Nearest Neighbor)**, com persistência em **MongoDB** e ambiente containerizado com **Docker**.

## Funcionalidades

- Cadastro, consulta e atualização de conjuntos de pontos de entrega (`x`, `y`).
- Cálculo automático da rota otimizada e da distância euclidiana total.
- Histórico de rotas calculadas e exclusão de rotas salvas.
- Coleção de documentação de rotas para importação no Postman (`Documentação-Postman`).

## Tecnologias

- **Node.js** & **TypeScript**
- **Express 5**
- **MongoDB** & **Mongoose**
- **Docker** & **Docker Compose**
- **dotenv**

## Pré-requisitos

- [Node.js](https://nodejs.org/) (v18+)
- [Docker](https://www.docker.com/) e Docker Compose (ou uma instância local do MongoDB)

## Como executar

1. Clone o repositório e instale as dependências:
   ```bash
   git clone https://github.com/MathPil/Desafio2-rota-otimizada-api.git
   cd Desafio2-rota-otimizada-api
   npm install
   ```

2. Suba o banco de dados MongoDB com Docker:
   ```bash
   docker-compose up -d
   ```

3. Configure as variáveis de ambiente em um arquivo `.env` na raiz do projeto:
   ```env
   PORT=3000
   MONGODB_URI=mongodb://user1:123456789@localhost:27017/db-desafio2?authSource=admin
   ```

4. Inicie o servidor em modo de desenvolvimento:
   ```bash
   npm run dev
   ```
   A API estará disponível em `http://localhost:3000`.

## Endpoints principais

| Método | Rota | Descrição |
| :--- | :--- | :--- |
| `GET` | `/` | Health check da API |
| `POST` | `/api/points` | Cria um conjunto de pontos de entrega |
| `GET` | `/api/points/:id` | Consulta um conjunto de pontos pelo ID |
| `PATCH` | `/api/points/:id` | Atualiza um conjunto de pontos |
| `GET` | `/api/route/:id` | Calcula a rota otimizada para o conjunto informado |
| `DELETE` | `/api/route/:id` | Remove uma rota salva |
| `GET` | `/api/routes/history` | Lista o histórico de rotas calculadas |

## Estrutura do projeto

```text
src/
├── controllers/   # Controladores das requisições HTTP
├── models/        # Schemas Mongoose (pontos de entrega e rotas salvas)
├── routes/        # Definição das rotas da API
├── services/      # Regras de negócio
├── utils/         # Algoritmo Nearest Neighbor (otimização de rota)
├── db.ts          # Conexão com o MongoDB
└── index.ts       # Ponto de entrada da aplicação
```

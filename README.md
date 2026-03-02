# 🏋️ Fitness SaaS

![Node.js](https://img.shields.io/badge/Node.js-18+-339933?logo=node.js&logoColor=white)
![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=black)
![TypeScript](https://img.shields.io/badge/TypeScript-5+-3178C6?logo=typescript&logoColor=white)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-15+-4169E1?logo=postgresql&logoColor=white)
![TailwindCSS](https://img.shields.io/badge/TailwindCSS-4-38B2AC?logo=tailwind-css&logoColor=white)
![License](https://img.shields.io/badge/license-MIT-green)

Aplicação **fullstack SaaS fitness** para gerenciamento de treinos, com autenticação JWT, dashboard de métricas e histórico de conclusões.

Projeto desenvolvido com foco em:

- 🧠 Arquitetura limpa
- 🔐 Autenticação segura
- 📦 Separação de responsabilidades
- 🎨 UI moderna e responsiva
- 🧩 Base escalável para evolução futura

---

# 🚀 Executando Localmente

## Backend

```bash
npm install
npm run dev
```

Servidor padrão:

```
http://localhost:3000
```

---

## Frontend

```bash
npm install
npm run dev
```

Aplicação padrão:

```
http://localhost:5173
```

---

# 🧠 Arquitetura

## 🔧 Backend

**Stack:**

- Node.js
- Express
- PostgreSQL
- JWT
- TypeScript

### Estrutura em camadas

```
controllers → services → database
```

**Controllers**

- Recebem requisições HTTP
- Chamam services
- Retornam respostas

**Services**

- Regras de negócio
- Validações
- Tratamento de erros

**Database Layer**

- Queries SQL
- Comunicação direta com PostgreSQL

---

## 💻 Frontend

**Stack:**

- React 19
- Vite
- TypeScript
- TailwindCSS v4
- React Router v7

### Estrutura

```
src/
  api/
  auth/
  components/
  pages/
  utils/
```

Separação clara entre:

- Camada de API
- Contexto global de autenticação
- Layout (AppShell)
- Pages
- Utilitários

---

# 🔐 Autenticação

Sistema baseado em JWT.

### Funcionalidades

- Registro de usuário
- Login
- Middleware de proteção
- Rota protegida `/app/*`
- Token salvo no localStorage

Header utilizado:

```
Authorization: Bearer <token>
```

---

# 🏋️ Funcionalidades

## Workouts

- Criar treino
- Listar treinos do usuário
- Buscar treino por ID
- Deletar treino

Relacionamento:

```
User 1 → N Workouts
```

---

## Completions

- Marcar treino como concluído
- Histórico ordenado por data
- JOIN com workouts

Relacionamento:

```
Workout 1 → N Completions
```

---

## Dashboard

Endpoint agregador retorna:

- Total de treinos
- Total de conclusões
- Conclusões na semana
- Última conclusão

Frontend exibe métricas em cards responsivos.

---

# 📱 Responsividade

- Sidebar fixa no desktop
- Menu hambúrguer + drawer no mobile
- Grid adaptativo
- Layout consistente

---

# 🛡️ Tratamento de Erros

Projeto configurado com:

- `no-explicit-any`
- `verbatimModuleSyntax`
- Imports type-only

Todos os erros tratados com:

```ts
catch (e: unknown)
```

Helper global:

```ts
getErrorMessage(err: unknown, fallback: string)
```

---

# 🎨 UI / UX

- Dark theme
- Glass effect
- Skeleton loading
- Empty states
- Feedback visual de ações
- Componentização consistente

---

# 🗄️ Banco de Dados

Tabelas principais:

- users
- workouts
- workout_completions

Relacionamento:

```
users → workouts → completions
```

---

# 🔮 Próximas Evoluções

- Editar treino
- Streak de dias consecutivos
- Últimos 5 treinos no dashboard
- Toast global
- Modal customizado
- Mini gráfico semanal
- Componentes reutilizáveis (Button, Card, Input)

---

# 🎯 Objetivo do Projeto

Construir a base sólida de um SaaS fitness realista aplicando:

- Boas práticas de arquitetura
- Separação de responsabilidades
- Tipagem forte
- UI moderna
- Estrutura escalável

---

# 🧑‍💻 Autor

**Lucas M. Silva**
GitHub: [https://github.com/Lussca000](https://github.com/Lussca000)
LinkedIn: [https://www.linkedin.com/in/lucasmdrsilva/](https://www.linkedin.com/in/lucasmdrsilva/)

---

> Projeto desenvolvido para portfólio com foco em evolução contínua e boas práticas de desenvolvimento.

# 📚 Plataforma de Atividades Escolares

Projeto desenvolvido como teste técnico para a vaga de Programador Pleno na Coordenadoria de Educação a Distância (CED).

A aplicação consiste em uma plataforma web onde:

* **Professores** podem criar atividades, visualizar respostas e corrigir alunos.
* **Alunos** podem visualizar atividades, enviar respostas e acompanhar correções.

## 🎬 Demonstração

![Demonstração da aplicação](docs/demo.gif)

---

## 🛠️ Tecnologias Utilizadas

**Backend**

* Python
* Django
* Django REST Framework
* SimpleJWT (autenticação)

**Frontend**

* React
* Vite
* TypeScript
* TailwindCSS

**Infraestrutura**

* Docker
* Docker Compose

**Banco de Dados**

* SQLite (padrão do Django)

---

## Executando o Projeto

### Pré-requisitos

* Docker instalado

### Passos

1. Clone o repositório:

```bash
git clone https://github.com/bennynobre/teste-tecnico-ced.git
cd plataforma-escolar
```

2. Execute os containers:

```bash
docker-compose up --build
```

3. Acesse a aplicação:

* Frontend: http://localhost:5173
* Backend: http://localhost:8000
* Admin Django: http://localhost:8000/admin

---

### ⚠️ Observação Importante

Ao rodar o projeto pela primeira vez:

* Acesse o **Django Admin**
* Crie pelo menos uma **Turma**
* Associe o aluno a uma turma

Isso é necessário para respeitar as regras de negócio da aplicação.

---

## 🔐 Autenticação

* Login via **e-mail e senha**
* Retorno de **JWT Token**
* Perfis disponíveis:

  * PROFESSOR
  * ALUNO

---

## 👨‍🏫 Funcionalidades

### Professor

* Criar atividades
* Listar atividades criadas
* Visualizar respostas dos alunos
* Atribuir nota (0 a 10)
* Adicionar feedback
* Editar nota e feedback

### Aluno

* Listar atividades da sua turma
* Enviar resposta
* Editar resposta (antes do prazo e da nota final)
* Visualizar nota e feedback

---

## 📌 Regras de Negócio Implementadas

* Aluno deve estar vinculado a uma turma
* Aluno não pode enviar mais de uma resposta por atividade
* Aluno não pode acessar atividades de outras turmas
* Aluno pode editar resposta antes da data limite
* Professor só pode corrigir atividades que criou
* Nota obrigatória entre 0 e 10
* Feedback opcional

---

## 🔗 Endpoints da API

* `POST /auth/login`
* `GET /me/atividades`
* `POST /atividades` (PROFESSOR)
* `POST /respostas` (ALUNO)
* `GET /me/respostas` (ALUNO)
* `GET /atividades/{id}/respostas/` (PROFESSOR)
* `PATCH /respostas/{id}/`

  * ALUNO: editar resposta
  * PROFESSOR: corrigir (nota + feedback)

---

## 🧠 Decisões Técnicas

### Arquitetura

* Separação entre **Backend (API REST)** e **Frontend (SPA)**
* Permite escalabilidade e reaproveitamento da API

### Autenticação

* JWT stateless com SimpleJWT
* Segurança desacoplada do frontend

### Modelo de Usuário

* Customização do Django para login com **e-mail ao invés de username**

### Regras de Negócio

* Todas implementadas no backend (serializers/services)
* Garante integridade independente do frontend

### Dockerização

* Containers separados para frontend e backend
* Orquestração via docker-compose
* Execução com um único comando

---

## 💡 Possíveis Melhorias

* Implementação de paginação nas listagens
* Notificações em tempo real

---

## 📧 Entrega

Repositório desenvolvido conforme solicitado no teste técnico.

---

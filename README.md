

# **QA Monitor – Testes Automatizados**

Este repositório contém conjunto de testes automatizados em Cypress tem como objetivo validar o funcionamento do fluxo de login da aplicação QA Monitor, garantindo que:

🔐 Usuários com credenciais válidas conseguem aceder ao dashboard normalmente (cenário positivo).

❌ Erros de autenticação, validações de campos e mensagens de feedback são exibidos corretamente quando o utilizador tenta realizar login com dados inválidos, incompletos ou em formatos incorretos (cenários negativos).

Os testes abrangem:

Login com sucesso

Formato de email inválido

Senha curta

Campos vazios

Dados incorretos

Email inexistente

Campos com espaços em branco

O objetivo é assegurar a qualidade, segurança e consistência da experiência de autenticação dentro da aplicação.


## 🚀 **Pré-requisitos**

Certifique-se de que tem instalado:

* **Node.js** (versão 16+ recomendada)
  👉 Já inclui o **npm**, então não é necessário instalar separadamente.

---

## 📦 **1. Instalar dependências do projeto**

Dentro do diretório do projeto, execute:

```bash
npm install
```

---

## 🧪 **2. Instalar o Cypress**

Para adicionar o Cypress ao projeto:

```bash
npm install cypress --save-dev
```

---

## ▶️ **3. Abrir o Cypress**

Depois da instalação, abra a interface do Cypress:

```bash
npx cypress open
```

---

## 🏃 **4. Rodar os testes pelo terminal (headless)**

```bash
npx cypress run
```

---

## 📁 **Estrutura recomendada do projeto**

Ao abrir o Cypress pela primeira vez, ele irá criar:

```
cypress/
  ├─ e2e/
  ├─ fixtures/
  ├─ support/
cypress.config.js
```

---


## 🤝 **Contribuição**

Sinta-se à vontade para clonar, testar e adicionar novos cenários de automação.

---

👩🏽‍💻 Autora

Djanélia Gonçalves
Analista de QA | testes manuais e automatizados 
📍 Angola

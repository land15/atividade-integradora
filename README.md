# Atividade Integradora - Desenvolvimento de Software

Aplicacao web que integra com a API do Google Gemini. O usuario digita uma pergunta, o servidor consulta a IA e exibe a resposta na tela.

## Tecnologias

- Node.js
- Express
- dotenv
- Jest
- GitHub Actions

## Pre-requisitos

- [Node.js](https://nodejs.org) instalado (versao 18 ou superior)
- [Git](https://git-scm.com) instalado
- Chave de API do Google Gemini (gratuita em https://aistudio.google.com/apikey)

## Como rodar localmente

**1. Clone o repositorio**
```bash
git clone https://github.com/land15/Atividade-Integradora-DS.git
cd Atividade-Integradora-DS
```

**2. Instale as dependencias**
```bash
npm install
```

**3. Configure a chave de API**

Crie um arquivo `.env` na raiz do projeto com o seguinte conteudo:
```
GEMINI_API_KEY=sua_chave_aqui
```

**4. Inicie o servidor**
```bash
npm start
```

**5. Acesse no navegador**

Abra: http://localhost:3000

Para encerrar o servidor pressione `Ctrl + C` no terminal.

## Como rodar os testes

```bash
npm test
```

## Estrutura do projeto

```
.
├── public/
│   ├── index.html
│   ├── style.css
│   └── script.js
├── src/
│   ├── promptService.js
│   ├── geminiClient.js
│   └── responseParser.js
├── __tests__/
│   └── chat.test.js
├── .github/workflows/
│   └── main.yaml
└── server.js
```

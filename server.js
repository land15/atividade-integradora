const path = require('path');
const express = require('express');
require('dotenv').config();

const { GeminiClient } = require('./src/geminiClient');
const { PromptValidationError } = require('./src/promptService');

const app = express();
const PORT = process.env.PORT || 3000;

const geminiClient = new GeminiClient({
  apiKey: process.env.GEMINI_API_KEY,
  model: process.env.GEMINI_MODEL,
});

app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

app.post('/api/chat', async (req, res) => {
  try {
    const resposta = await geminiClient.sendPrompt(req.body.prompt);
    res.json({ resposta });
  } catch (erro) {
    if (erro instanceof PromptValidationError) {
      return res.status(400).json({ erro: erro.message });
    }
    console.error('Falha ao consultar a API Gemini:', erro.message);
    res.status(500).json({ erro: 'Erro ao se comunicar com a API Gemini.' });
  }
});

app.listen(PORT, () => {
  console.log(`Servidor rodando em http://localhost:${PORT}`);
});

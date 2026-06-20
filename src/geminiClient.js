const { validatePrompt } = require('./promptService');
const { extractAnswer } = require('./responseParser');

const DEFAULT_MODEL = 'gemini-2.5-flash';
const BASE_URL = 'https://generativelanguage.googleapis.com/v1beta/models';

class GeminiClient {
  constructor({ apiKey, model = DEFAULT_MODEL, fetchFn = fetch } = {}) {
    if (!apiKey) {
      throw new Error('A chave de API (apiKey) e obrigatoria.');
    }
    this.apiKey = apiKey;
    this.model = model;
    this.fetchFn = fetchFn;
  }

  async sendPrompt(prompt) {
    const promptValido = validatePrompt(prompt);
    const url = `${BASE_URL}/${this.model}:generateContent?key=${this.apiKey}`;

    const resposta = await this.fetchFn(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        contents: [{ parts: [{ text: promptValido }] }],
      }),
    });

    if (!resposta.ok) {
      throw new Error(`Erro na API Gemini (HTTP ${resposta.status}).`);
    }

    const dados = await resposta.json();
    return extractAnswer(dados);
  }
}

module.exports = { GeminiClient };

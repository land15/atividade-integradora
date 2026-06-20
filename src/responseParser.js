function extractAnswer(apiResponse) {
  const texto = apiResponse?.candidates?.[0]?.content?.parts?.[0]?.text;

  if (!texto) {
    throw new Error('A resposta da API nao contem um texto valido.');
  }

  return texto.trim();
}

module.exports = { extractAnswer };

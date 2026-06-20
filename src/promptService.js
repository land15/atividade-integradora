class PromptValidationError extends Error {
  constructor(message) {
    super(message);
    this.name = 'PromptValidationError';
  }
}

function validatePrompt(prompt) {
  if (typeof prompt !== 'string' || prompt.trim().length === 0) {
    throw new PromptValidationError('O prompt nao pode ser vazio.');
  }
  return prompt.trim();
}

module.exports = { validatePrompt, PromptValidationError };

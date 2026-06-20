const { GeminiClient } = require("../src/geminiClient");
const { validatePrompt, PromptValidationError } = require("../src/promptService");

describe("Validacao de ENVIO do prompt", () => {
  test("deve lancar excecao quando o prompt esta vazio", () => {
    expect(() => validatePrompt("")).toThrow(PromptValidationError);
    expect(() => validatePrompt("   ")).toThrow(PromptValidationError);
  });

  test("nao deve chamar a API quando o prompt e vazio", async () => {
    const fetchSimulado = jest.fn();
    const client = new GeminiClient({ apiKey: "chave-falsa", fetchFn: fetchSimulado });

    await expect(client.sendPrompt("")).rejects.toThrow(PromptValidationError);
    expect(fetchSimulado).not.toHaveBeenCalled();
  });
});

describe("Validacao do RECEBIMENTO da resposta", () => {
  test('deve extrair o texto da resposta da API (resposta contem "Brasilia")', async () => {
    const respostaSimulada = {
      ok: true,
      json: async () => ({
        candidates: [
          { content: { parts: [{ text: "A capital do Brasil e Brasilia." }] } },
        ],
      }),
    };

    const fetchSimulado = jest.fn().mockResolvedValue(respostaSimulada);
    const client = new GeminiClient({ apiKey: "chave-falsa", fetchFn: fetchSimulado });

    const resposta = await client.sendPrompt("Qual e a capital do Brasil?");

    expect(fetchSimulado).toHaveBeenCalledTimes(1);
    expect(resposta).toContain("Brasilia");
  });
});

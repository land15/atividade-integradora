const campoPrompt = document.getElementById("prompt");
const botaoEnviar = document.getElementById("enviar");
const areaResposta = document.getElementById("resposta");

function exibirResposta(texto, ehErro = false) {
  areaResposta.textContent = texto;
  areaResposta.classList.add("visivel");
  areaResposta.classList.toggle("erro", ehErro);
}

async function enviarPrompt() {
  const prompt = campoPrompt.value.trim();

  if (prompt.length === 0) {
    exibirResposta("Por favor, digite uma pergunta antes de enviar.", true);
    return;
  }

  botaoEnviar.disabled = true;
  exibirResposta("Consultando a IA...");

  try {
    const resposta = await fetch("/api/chat", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ prompt }),
    });

    const dados = await resposta.json();

    if (!resposta.ok) {
      throw new Error(dados.erro || "Erro inesperado.");
    }

    exibirResposta(dados.resposta);
  } catch (erro) {
    exibirResposta(erro.message, true);
  } finally {
    botaoEnviar.disabled = false;
  }
}

botaoEnviar.addEventListener("click", enviarPrompt);

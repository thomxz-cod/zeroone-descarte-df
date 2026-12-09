const pointForm = document.getElementById("pointForm");
const formMessage = document.getElementById("formMessage");
const submitButton = document.getElementById("submitButton");
const formTitle = document.getElementById("formTitle");
const pointId = new URLSearchParams(window.location.search).get("id");

function escapeHTML(value) {
  return String(value ?? "").replace(/[&<>"']/g, char => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#039;"}[char]));
}

async function carregarRegioesFormulario() {
  try {
    const response = await fetch(`${API_URL}/rotas/listar_regioes`);
    if (!response.ok) throw new Error("Não foi possível carregar as regiões.");
    const regioes = await response.json();
    const select = document.getElementById("regiao_id");
    regioes.forEach(regiao => {
      const option = document.createElement("option");
      option.value = regiao.id;
      option.textContent = regiao.nome;
      select.appendChild(option);
    });
  } catch (error) {
    mostrarMensagem(`${error.message} Confira a rota /rotas/listar_regioes.`, "error");
  }
}

async function carregarPontoParaEdicao() {
  if (!pointId) return;
  formTitle.innerHTML = `Editar <span>ponto de coleta.</span>`;
  submitButton.innerHTML = `SALVAR ALTERAÇÕES <span>→</span>`;
  try {
    const response = await fetch(`${API_URL}/rotas/${pointId}`);
    const ponto = await response.json();
    if (!response.ok) throw new Error(ponto.detail || "Ponto não encontrado.");

    document.getElementById("nome").value = ponto.nome || "";
    document.getElementById("endereco").value = ponto.endereco || "";
    document.getElementById("regiao_id").value = ponto.regiao_id || "";
    document.getElementById("horario").value = ponto.horario || "";
    document.getElementById("contato").value = ponto.contato || "";

    const aceitos = Array.isArray(ponto.tipos_aceitos) ? ponto.tipos_aceitos : [];
    document.querySelectorAll('#materialsOptions input[type="checkbox"]').forEach(input => {
      input.checked = aceitos.some(tipo => tipo.toLowerCase() === input.value.toLowerCase());
    });
  } catch (error) {
    mostrarMensagem(error.message, "error");
  }
}

function mostrarMensagem(mensagem, tipo) {
  formMessage.textContent = mensagem;
  formMessage.className = `form-message ${tipo}`;
}

pointForm.addEventListener("submit", async event => {
  event.preventDefault();
  const tipos = [...document.querySelectorAll('#materialsOptions input:checked')].map(input => input.value);
  if (!tipos.length) {
    mostrarMensagem("Selecione pelo menos um material aceito.", "error");
    return;
  }

  const dados = {
    nome: document.getElementById("nome").value.trim(),
    endereco: document.getElementById("endereco").value.trim(),
    regiao_id: Number(document.getElementById("regiao_id").value),
    tipos_aceitos: tipos,
    horario: document.getElementById("horario").value.trim(),
    contato: document.getElementById("contato").value.trim()
  };

  if (!dados.regiao_id) {
    mostrarMensagem("Selecione uma região administrativa.", "error");
    return;
  }

  const metodo = pointId ? "PUT" : "POST";
  const endpoint = pointId ? `${API_URL}/rotas/${pointId}` : `${API_URL}/rotas/`;
  submitButton.disabled = true;
  submitButton.textContent = "SALVANDO...";

  try {
    const response = await fetch(endpoint, {
      method: metodo,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(dados)
    });
    const resultado = await response.json().catch(() => ({}));
    if (!response.ok) throw new Error(resultado.detail || "Não foi possível salvar o ponto.");
    mostrarMensagem(pointId ? "Ponto atualizado com sucesso!" : "Ponto cadastrado com sucesso!", "success");
    setTimeout(() => window.location.href = "pontos.html", 900);
  } catch (error) {
    mostrarMensagem(error.message, "error");
    submitButton.disabled = false;
    submitButton.innerHTML = pointId ? "SALVAR ALTERAÇÕES →" : "SALVAR PONTO →";
  }
});

(async function iniciarFormulario() {
  await carregarRegioesFormulario();
  await carregarPontoParaEdicao();
})();
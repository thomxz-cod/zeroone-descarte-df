const pointsList = document.getElementById("pointsList");
const regionFilter = document.getElementById("regionFilter");
const materialFilter = document.getElementById("materialFilter");
const resultCount = document.getElementById("resultCount");
const apiFeedback = document.getElementById("apiFeedback");
const emptyState = document.getElementById("emptyState");

function escapeHTML(value) {
  return String(value ?? "").replace(/[&<>"']/g, char => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#039;"}[char]));
}

async function carregarRegioes() {
  try {
    const response = await fetch(`${API_URL}/rotas/listar_regioes`);
    if (!response.ok) throw new Error("Falha ao carregar regiões.");
    const regioes = await response.json();
    regioes.forEach(regiao => {
      const option = document.createElement("option");
      option.value = regiao.nome;
      option.textContent = regiao.nome;
      regionFilter.appendChild(option);
    });
  } catch (error) {
    apiFeedback.textContent = `${error.message} Verifique se a rota /rotas/listar_regioes foi adicionada à API.`;
  }
}

async function carregarPontos() {
  pointsList.innerHTML = `<div class="loading-card"><span class="loading-pixel"></span> Buscando pontos na API...</div>`;
  emptyState.classList.add("hidden");
  apiFeedback.textContent = "";

  const params = new URLSearchParams();
  if (regionFilter.value) params.set("regiao", regionFilter.value);
  if (materialFilter.value.trim()) params.set("material", materialFilter.value.trim());

  try {
    const response = await fetch(`${API_URL}/rotas/listar_pontos?${params.toString()}`);
    if (!response.ok) throw new Error("A API retornou um erro ao buscar os pontos.");
    const pontos = await response.json();
    resultCount.textContent = `${pontos.length} ${pontos.length === 1 ? "ponto encontrado" : "pontos encontrados"}`;

    if (!pontos.length) {
      pointsList.innerHTML = "";
      emptyState.classList.remove("hidden");
      return;
    }
    pointsList.innerHTML = pontos.map(criarCardPonto).join("");
    configurarAcoes();
  } catch (error) {
    pointsList.innerHTML = `<div class="loading-card">Não foi possível carregar os pontos. Confira se a API está em execução.</div>`;
    resultCount.textContent = "Erro ao carregar resultados";
    apiFeedback.textContent = error.message;
  }
}

function criarCardPonto(ponto) {
  const materiais = Array.isArray(ponto.tipos_aceitos) ? ponto.tipos_aceitos : [];
  const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(ponto.endereco)}`;
  return `
    <article class="point-directory-card" data-id="${ponto.id}">
      <h2>${escapeHTML(ponto.nome)}</h2>
      <p class="point-meta"><b>⌖</b> ${escapeHTML(ponto.endereco)}</p>
      <p class="point-meta"><b>◷</b> ${escapeHTML(ponto.horario)}</p>
      <p class="point-meta"><b>☎</b> ${escapeHTML(ponto.contato)}</p>
      <div class="material-tags">${materiais.map(tipo => `<span class="material-tag">${escapeHTML(tipo)}</span>`).join(", ")}</div>
      <div class="point-actions">
        <a href="${mapsUrl}" target="_blank" rel="noopener noreferrer">COMO CHEGAR ↗</a>
        <div class="admin-actions">
          <button class="small-action edit-action" data-id="${ponto.id}" type="button">EDITAR</button>
          <button class="small-action delete delete-action" data-id="${ponto.id}" data-name="${escapeHTML(ponto.nome)}" type="button">EXCLUIR</button>
        </div>
      </div>
    </article>`;
}

function configurarAcoes() {
  document.querySelectorAll(".edit-action").forEach(button => {
    button.addEventListener("click", () => {
      window.location.href = `cadastrar_ponto.html?id=${button.dataset.id}`;
    });
  });
  document.querySelectorAll(".delete-action").forEach(button => {
    button.addEventListener("click", async () => {
      if (!confirm(`Deseja realmente excluir o ponto "${button.dataset.name}"?`)) return;
      try {
        const response = await fetch(`${API_URL}/rotas/${button.dataset.id}`, { method: "DELETE" });
        const data = await response.json().catch(() => ({}));
        if (!response.ok) throw new Error(data.detail || "Não foi possível excluir o ponto.");
        await carregarPontos();
      } catch (error) {
        apiFeedback.textContent = error.message;
      }
    });
  });
}

document.getElementById("filterButton").addEventListener("click", carregarPontos);
document.getElementById("resetButton").addEventListener("click", limparFiltros);
document.getElementById("emptyReset").addEventListener("click", limparFiltros);
materialFilter.addEventListener("keydown", event => { if (event.key === "Enter") carregarPontos(); });

function limparFiltros() {
  regionFilter.value = "";
  materialFilter.value = "";
  carregarPontos();
}

const query = new URLSearchParams(window.location.search);
if (query.has("material")) materialFilter.value = query.get("material");

(async function iniciar() {
  await carregarRegioes();
  await carregarPontos();
})();
const homePointsContainer = document.getElementById("homePoints");
const homeFeedback = document.getElementById("homeFeedback");

async function carregarResumo() {
  try {
    const [pontosResponse, regioesResponse] = await Promise.all([
      fetch(`${API_URL}/rotas/listar_pontos`),
      fetch(`${API_URL}/rotas/listar_regioes`)
    ]);
    if (!pontosResponse.ok) throw new Error("Não foi possível carregar os pontos.");
    if (!regioesResponse.ok) throw new Error("Não foi possível carregar as regiões.");

    const pontos = await pontosResponse.json();
    const regioes = await regioesResponse.json();
    const materiais = new Set(pontos.flatMap(p => Array.isArray(p.tipos_aceitos) ? p.tipos_aceitos : []));

    document.getElementById("statPoints").textContent = pontos.length;
    document.getElementById("statRegions").textContent = regioes.length;
    document.getElementById("statMaterials").textContent = materiais.size;

    renderizarDestaques(pontos.slice(0, 3));
  } catch (error) {
    homePointsContainer.innerHTML = `<div class="loading-card">Não foi possível conectar à API. Confira se o servidor está ativo.</div>`;
    homeFeedback.textContent = error.message;
    ["statPoints", "statRegions", "statMaterials"].forEach(id => document.getElementById(id).textContent = "—");
  }
}

function renderizarDestaques(pontos) {
  if (!pontos.length) {
    homePointsContainer.innerHTML = `<div class="loading-card">Ainda não há pontos cadastrados.</div>`;
    return;
  }
  homePointsContainer.innerHTML = pontos.map(ponto => `
    <article class="point-card">
      <div class="point-card-top"><h3>${escapeHTML(ponto.nome)}</h3><span class="region-tag">DF</span></div>
      <p class="point-address">⌖ ${escapeHTML(ponto.endereco)}</p>
      <div class="material-tags">${(ponto.tipos_aceitos || []).slice(0, 4).map(tipo => `<span class="material-tag">${escapeHTML(tipo)}</span>`).join("")}</div>
      <a class="card-link" href="pontos.html">VER PONTOS E DETALHES →</a>
    </article>`).join("");
}

function escapeHTML(value) {
  return String(value ?? "").replace(/[&<>"']/g, char => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#039;"}[char]));
}

document.getElementById("heroSearch").addEventListener("submit", event => {
  event.preventDefault();
  const material = document.getElementById("heroMaterial").value.trim();
  window.location.href = material ? `pontos.html?material=${encodeURIComponent(material)}` : "pontos.html";
});

carregarResumo();
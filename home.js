// HOME - Menu usuário
const toggle = document.querySelector(".menu-config i");
const dropdown = document.getElementById("userDropdown");

toggle.addEventListener("click", (e) => {
  e.stopPropagation(); // evita fechar ao clicar no ícone
  dropdown.classList.toggle("show");
});

// fechar ao clicar fora
document.addEventListener("click", (e) => {
  if (!e.target.closest(".menu-config")) {
    dropdown.classList.remove("show");
  }
});



/* ================================
   CARDS DE INSTITUIÇÕES
   (estrutura pronta, sem dados)
================================ */

// container onde os cards entrarão
const container = document.getElementById("cards-container");

// por enquanto NÃO EXISTE nenhuma instituição
const instituicoes = [];

/**
 * Cria um card de instituição
 * (será usado quando houver dados reais)
 */
function criarCard(instituicao) {
  const card = document.createElement("div");
  card.classList.add("institution-card");

  const porcentagem = Math.round(
    (instituicao.arrecadado / instituicao.meta) * 100
  );

  card.innerHTML = `
    <img src="${instituicao.imagem}" alt="${instituicao.nome}">

    <div class="institution-content">
      <h3>${instituicao.nome}</h3>
      <span class="institution-address">${instituicao.endereco}</span>
      <p class="institution-description">${instituicao.descricao}</p>

      <div class="donation-info">
        <div class="donation-meta">
          <span>Meta</span>
          <strong>R$ ${instituicao.meta.toLocaleString("pt-BR")}</strong>
        </div>

        <div class="progress-bar">
          <div class="progress" style="width: ${porcentagem}%"></div>
        </div>

        <a href="#" class="btn-donate">
          <i class="fi fi-tc-heart"></i>
          Doar agora
        </a>
      </div>
    </div>
  `;

  return card;
}

/* ================================
   RENDERIZAÇÃO
================================ */

if (container) {
  if (instituicoes.length === 0) {
    container.innerHTML = `
      <p style="color:#64748b; text-align:center; padding:40px;">
        Nenhuma instituição cadastrada no momento.
      </p>
    `;
  } else {
    instituicoes.forEach((instituicao) => {
      const card = criarCard(instituicao);
      container.appendChild(card);
    });
  }
}
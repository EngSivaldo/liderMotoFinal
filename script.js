// Arquivo: script.js
// Lógica que integra o config.js com o HTML.

document.addEventListener("DOMContentLoaded", function () {
  // --- 1. Acessa as configurações ---
  const { company, products } = window.config || {};

  if (!company) {
    console.error("Erro: config.js não foi carregado corretamente.");
    // Não prossegue se os dados essenciais não existirem
    return;
  }

  // --- 2. Injeção de Dados e Atualização de Ano ---

  function injectData() {
    // Atualização do Ano no Footer
    const yearSpan = document.getElementById("current-year");
    if (yearSpan) {
      yearSpan.textContent = new Date().getFullYear();
    }

    // Preencher os elementos de Contato (IDs)
    const addressEl = document.getElementById("contact-address");
    const phoneEl = document.getElementById("contact-phone");
    const hoursEl = document.getElementById("contact-hours");

    if (addressEl) addressEl.textContent = company.address;
    if (phoneEl) phoneEl.textContent = company.whatsappNumber;
    if (hoursEl) hoursEl.textContent = company.hours;

    // Atualizar a variável CSS de cor primária (para que o CSS use a cor customizada)
    document.documentElement.style.setProperty(
      "--color-primary",
      company.primaryColor
    );

    // Renderizar o Catálogo de Produtos
    renderCatalog(products);
  }

  // --- 3. Renderização Dinâmica do Catálogo ---

  function renderCatalog(productList) {
    const catalogGrid = document.getElementById("catalog-grid");
    if (!catalogGrid) return;

    catalogGrid.innerHTML = "";

    productList.forEach((product) => {
      const card = document.createElement("article");
      card.className = "product-card";
      card.setAttribute("role", "group");
      card.setAttribute("aria-label", `Produto ${product.name}`);

      card.innerHTML = `
              <img src="${product.imageSrc}" alt="${product.altText}" width="400" height="300" loading="lazy">
              <h4>${product.name}</h4>
              <p>${product.description}</p>
              <p class="price">${product.price}</p>
              <a href="#" class="btn btn-sm" 
                 onclick="window.openWhatsApp('${company.whatsappNumber}', 'Olá! Quero consultar disponibilidade do ${product.name} (código: ${product.code})'); return false;">
                 Consultar via WhatsApp
              </a>
          `;

      catalogGrid.appendChild(card);
    });
  }

  // --- 4. Lógica de Navegação (Menu Hamburger Sólido) ---

  const hamburger = document.getElementById("hamburger");
  const navMobile = document.getElementById("nav-mobile");

  if (hamburger && navMobile) {
    hamburger.addEventListener("click", () => {
      const isExpanded = hamburger.getAttribute("aria-expanded") === "true";

      // Alterna o estado ARIA e a classe para animação
      hamburger.setAttribute("aria-expanded", !isExpanded);
      hamburger.classList.toggle("is-active", !isExpanded);

      // Controla a visibilidade no DOM
      navMobile.setAttribute("aria-hidden", isExpanded);
      navMobile.style.display = isExpanded ? "none" : "block";
    });

    // Fechar menu ao clicar em um link
    navMobile.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        hamburger.setAttribute("aria-expanded", "false");
        hamburger.classList.remove("is-active");
        navMobile.setAttribute("aria-hidden", "true");
        navMobile.style.display = "none";
      });
    });
  }

  // --- 5. Funções Globais e Smooth Scroll ---

  // Função openWhatsApp (Global)
  window.openWhatsApp = function (number, message) {
    const encodedMessage = encodeURIComponent(message);
    const waUrl = `https://wa.me/${number}?text=${encodedMessage}`;
    window.open(waUrl, "_blank");
  };

  // Smooth Scroll para links internos
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", function (e) {
      if (this.getAttribute("href").length > 1) {
        e.preventDefault();
        document
          .querySelector(this.getAttribute("href"))
          .scrollIntoView({ behavior: "smooth" });
      }
    });
  });

  // --- Executa as funções principais ---
  injectData();
});

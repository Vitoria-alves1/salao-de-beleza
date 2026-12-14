// NÚMERO DO WHATSAPP DO SALÃO
const WHATSAPP_SALAO = "5511988887777";

// 1. MENU MOBILE
const mobileToggle = documento.getElementById("mobile-toggle");
const menuMenu de navegação = documento.getElementById("nav-menu");

mobileToggle.addEventListener("click", () => {
  navMenu.classList.toggle("ativo");
});

documento.querySelectorAll(".menu a").forEach(link => {
  link.addEventListener("click", () => navMenu.classList.remove("ativo"));
});

// 2. FILTRO DE CATEGORIAS DE SERVIÇOS
const filterButtons = documento.querySelectorAll(".filter-btn");
const serviceCards = documento.querySelectorAll(".service-card");

filterButtons.forEach(BTN => {
  btn.addEventListener("click", () => {
    filterButtons.forEach(b => b.classList.remove("ativo"));
    btn.classList.add("ativo");

    const category = btn.getAttribute("data-category");

serviceCards.forEach(cartão => {
      se (categoria === "todos" || card.getAttribute("data-category") === categoria) {
 card.style.display = "flex";
      } else {
        card.style.display = "nenhum";
      }
    });
  });
});

// 3. MONTADOR DE COMBO COM DESCONTO AUTOMÁTICO DE 10%
Voo selectedServices = [];
const comboBar = documento.getElementById("Combo-Bar");
const comboCount = documento.getElementById("contagem de combo");
const comboResumoTexto = documento.getElementById("combo-summary-text");
const comboDiscountBadge = documento.getElementById("combo-discount-badge");
const comboTotalPrice = documento.getElementById("preço total-combinado");
const InputServiços do Cliente = documento.getElementById("serviços ao cliente");

serviceCards.forEach(cartão => {
  const selectBtn = card.querySelector(".btn-select-service");
  const name = card.getAttribute("data-name");
  const Preço = parseFloat(card.getAttribute("data-price"));

selectBtn.addEventListener("click", () => {
    const index = selectedServices.findIndex(item => item.name === nome); se (índice === -1) {
 selectedServices.push({ nome, preço });
 card.classList.add("selected");
      selectBtn.textContent = "✔ Selecionado";
    } else {
      selectedServices.splice(index, 1);
      card.classList.remove("selected");
      selectBtn.textContent = "+ Adicionar";
 }

atualizarResumoCombo();
 });
}); function atualizarResumoCombo() {
  se (selectedServices.length === 0) {
    comboBar.classList.add("escondido");
    clientServicesInput.value = "Corte Feminino + Finalização";
    retorno;
 }

comboBar.classList.remove("escondido");
  comboCount.textContent = `${selectedServices.length} serviço(s) selecionado(s)`;

  const nomes = selectedServices.map(s => s.name).join(" + ");
  comboSummaryText.textContent = nomes;

  Voo subtotal = selectedServices.reduce((acc, item) => acc + item.price, 0);

  se (selectedServices.length >= 2) {
    const totalComDesconto = subtotal * 0.90; // 10% de desconto
    comboDiscountBadge.classList.remove("escondido");
    comboTotalPrice.textContent = 'R$ ${totalComDesconto.toFixed(2).replace(".", ",")}';
    clientServicesInput.value = `${nomes} (Combo 10% OFF - Est. R$ ${totalComDesconto.toFixed(2)})`;
  } else {
    comboDiscountBadge.classList.add("escondido");
    comboTotalPrice.textContent = 'R$ ${subtotal.toFixed(2).replace(".", ",")}';
    clientServicesInput.value = '${names} (R$ Est. ${subtotal.toFixed(2)})';
  }
}

// 4. MODAL DE AGENDAMENTO E ESCOLHA DE PROFISSIONAL
const Capital = documento.getElementById("booking-modal");
const closeModalBtn = documento.getElementById("Close-modal");
const clientProSelect = documento.getElementById("cliente-pro");
const Formulário de reservas = documento.getElementById("formulário de reserva");

documento.querySelectorAll(".open-booking-btn").forEach(BTN => {
  btn.addEventListener("click", () => {
    modal.classList.remove("escondido");
  });
});

// Botões "Agendar com [Profissional]"
documento.querySelectorAll(".book-pro-btn").forEach(BTN => {
  btn.addEventListener("click", () => {
    const proName = btn.getAttribute("data-pro");
    para (Voo opção de clientProSelect.options) {
      se (option.value.includes(proName)) {
        clientProSelect.value = option.value;
        Pausa;
      }
    }
    modal.classList.remove("escondido");
  });
});

closeModalBtn.addEventListener("click", () => modal.classList.add("escondido"));
modal.addEventListener("click", (e) => {
  se (e.target === modal) modal.classList.add("escondido");
});

// 5. ENVIAR PARA O WHATSAPP
bookingForm.addEventListener("submit", (e) => {
  e.preventDefault();

  const Nome = documento.getElementById("nome-cliente").valor.trim(); const servicos = clientServicesInput.value;
  const profissional = clienteProSelect.value; const dia = documento.getElementById("cliente-day").valor; const Turno = documento.getElementById("cliente-time").valor; const mensagem = `Olá! Gostaria de agendar um horário no *Lumière Studio* ✨\n\n` +
                   '*Cliente:* ${nome}\n' +
                   `*Serviço(s):* ${servicos}\n` +
                   `*Profissional:* ${profissional}\n` +
                   `*Preferência:* ${dia} - ${turno}`;

  const URL = 'https://wa.me/${WHATSAPP_SALAO}?text=${encodeURIComponent(mensagem)}';
  janela.open(url, "_blank");
  modal.classList.add("escondido");
});
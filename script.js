// Captura todas as postagens da página
const posts = document.querySelectorAll(".card");
const switchModoEtico = document.getElementById("modo-etico");

// --- FUNÇÃO PARA GERENCIAR CADA POST INDEPENDENTE ---
posts.forEach(card => {
    const postId = card.getAttribute("data-post-id");
    const botao = card.querySelector(".btn-curtir");
    const contador = card.querySelector(".contador");

    // 1. Carrega os dados salvos no navegador (se existirem)
    const estadoSalvo = localStorage.getItem(`curtiu_${postId}`);
    const totalSalvo = localStorage.getItem(`total_${postId}`);

    // Se tiver total salvo, atualiza a tela, senão usa o padrão do HTML
    if (totalSalvo !== null) {
        contador.textContent = totalSalvo;
    }

    // Se o usuário já tinha curtido antes de recarregar a página
    let curtiu = estadoSalvo === "true"; 
    if (curtiu) {
        botao.classList.add("curtido");
    }

    // 2. Evento de clique individual
    botao.addEventListener("click", () => {
        if (curtiu === false) {
            contador.textContent++;
            curtiu = true;
            botao.classList.add("curtido");
        } else {
            contador.textContent--;
            curtiu = false;
            botao.classList.remove("curtido");
        }

        // 3. Salva o novo estado no LocalStorage para não perder ao atualizar
        localStorage.setItem(`curtiu_${postId}`, curtiu);
        localStorage.setItem(`total_${postId}`, contador.textContent);
    });
});

// --- LÓGICA DO MODO ÉTICO (BEM-ESTAR) ---
// Carrega a preferência do usuário sobre esconder ou não os números
if (localStorage.getItem("modoEticoAtivo") === "true") {
    switchModoEtico.checked = true;
    document.body.classList.add("esconder-numero");
}

switchModoEtico.addEventListener("change", () => {
    if (switchModoEtico.checked) {
        document.body.classList.add("esconder-numero");
        localStorage.setItem("modoEticoAtivo", "true");
    } else {
        document.body.classList.add("esconder-numero"); // Remove o efeito
        document.body.classList.remove("esconder-numero");
        localStorage.setItem("modoEticoAtivo", "false");
    }
});

